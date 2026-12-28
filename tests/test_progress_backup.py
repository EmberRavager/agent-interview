"""Run with: python3 -m pip install playwright; python3 -m playwright install chromium;
python3 -m unittest discover -s tests -v (a system chromium is supported too).
"""
import functools
import http.server
import json
import pathlib
import os
import threading
import unittest
from playwright.sync_api import sync_playwright, expect

ROOT = pathlib.Path(__file__).resolve().parents[1]
PROGRESS = 'atlas:cn:1'
ROUND = 'atlas:round:1'
FORMAT = 'agent-atlas-progress'


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class ProgressBackupTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=ROOT))
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.playwright = sync_playwright().start()
        chromium = os.environ.get('ATLAS_CHROMIUM_EXECUTABLE')
        cls.browser = cls.playwright.chromium.launch(**({'executable_path': chromium} if chromium else {}))
        cls.url = f'http://127.0.0.1:{cls.server.server_port}/guide/'

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()

    def setUp(self):
        self.context = self.browser.new_context(accept_downloads=True, viewport={'width': 1280, 'height': 900})
        self.page = self.context.new_page()
        self.page.goto(self.url)
        self.errors = []
        self.page.on('pageerror', lambda error: self.errors.append(str(error)))

    def tearDown(self):
        self.context.close()
        self.assertEqual(self.errors, [])

    def seed(self, progress, round_record=None):
        self.page.evaluate('([p,r]) => {localStorage.setItem("atlas:cn:1",JSON.stringify(p)); if (r) localStorage.setItem("atlas:round:1",JSON.stringify(r));}', [progress, round_record])
        self.page.reload()

    def stored(self, key=PROGRESS):
        return self.page.evaluate('(key) => JSON.parse(localStorage.getItem(key))', key)

    def open_backup(self):
        self.page.locator('#backup').click(timeout=2500)
        expect(self.page.locator('#backupDialog')).to_be_visible()

    def upload(self, content):
        if isinstance(content, dict):
            content = json.dumps(content)
        self.page.locator('#backupFile').set_input_files({'name': 'atlas.json', 'mimeType': 'application/json', 'buffer': content.encode()})

    def test_preview_merges_without_overwriting_local_or_active_round(self):
        local = {'1': {'state': 3, 'star': True}, '2': {'state': 2}}
        round_record = {'ids': [1, 4], 'label': '随机练习', 'marks': [{'id': 1, 'state': 3, 'before': 0}]}
        self.seed(local, round_record)
        self.open_backup()
        self.upload({'format': FORMAT, 'version': 1, 'records': {'1': {'state': 2}, '2': {'star': True}, '3': {'state': 3, 'star': True}}})
        preview = self.page.locator('#backupPreview')
        expect(preview).to_contain_text('新增学习状态 1')
        expect(preview).to_contain_text('新增收藏 2')
        expect(preview).to_contain_text('状态冲突 1')
        self.assertEqual(self.stored(), local, 'preview must never modify storage')
        self.page.locator('#backupApply').click()
        expect(self.page.locator('#backupDialog')).not_to_be_visible()
        expected = {'1': {'state': 3, 'star': True}, '2': {'state': 2, 'star': True}, '3': {'state': 3, 'star': True}}
        self.assertEqual(self.stored(), expected)
        self.assertEqual(self.stored(ROUND), round_record)
        self.page.reload()
        expect(self.page.locator('#stats')).to_have_text('已掌握 2 / 1000 题')
        expect(self.page.locator('#resume')).to_contain_text('第 2 / 2 题')
        self.page.locator('[data-resume]').click()
        expect(self.page.locator('#dialog')).to_be_visible()

    def test_invalid_or_unknown_records_cannot_commit_and_clear_old_preview(self):
        local = {'1': {'state': 2, 'star': True}}
        self.seed(local)
        self.open_backup()
        self.upload({'format': FORMAT, 'version': 1, 'records': {'2': {'state': 3}}})
        expect(self.page.locator('#backupApply')).to_be_enabled()
        invalid = [
            '{ broken',
            {'format': FORMAT, 'version': 2, 'records': {}},
            {'format': FORMAT, 'version': 1, 'records': {'999999': {'state': 3}}},
            {'format': FORMAT, 'version': 1, 'records': {'2': {'state': '3'}}},
            {'format': FORMAT, 'version': 1, 'records': {'2': {'star': 1}}},
            {'format': FORMAT, 'version': 1, 'records': {'__proto__': {'state': 3}}},
            {'format': FORMAT, 'version': 1, 'records': []},
        ]
        for item in invalid:
            with self.subTest(item=item):
                self.upload(item)
                expect(self.page.locator('#backupPreview')).to_contain_text('无法导入')
                expect(self.page.locator('#backupApply')).to_be_disabled()
                self.assertEqual(self.stored(), local)

    def test_mobile_export_and_import_in_fresh_browser(self):
        self.seed({'1': {'state': 3, 'star': True}, '2': {'state': 0, 'star': False}, '5': {'state': 2}})
        self.page.set_viewport_size({'width': 390, 'height': 844})
        self.page.locator('#menu').click()
        self.open_backup()
        with self.page.expect_download() as info:
            self.page.locator('#backupExport').click()
        download = info.value
        payload = json.loads(pathlib.Path(download.path()).read_bytes())
        self.assertEqual(payload['format'], FORMAT)
        self.assertEqual(payload['version'], 1)
        self.assertEqual(payload['records'], {'1': {'state': 3, 'star': True}, '5': {'state': 2}})
        self.assertNotIn('round', payload)
        other = self.context.browser.new_context(viewport={'width': 390, 'height': 844})
        try:
            self.page = other.new_page()
            self.page.on("pageerror", lambda error: self.errors.append(str(error)))
            self.page.goto(self.url)
            self.page.locator('#menu').click()
            self.open_backup()
            self.upload(payload)
            expect(self.page.locator('#backupApply')).to_be_enabled()
            self.page.locator('#backupApply').click()
            self.page.reload()
            self.assertEqual(self.stored(), payload['records'])
            expect(self.page.locator('#stats')).to_have_text('已掌握 1 / 1000 题')
        finally:
            other.close()

    def test_another_tab_changed_progress_after_preview(self):
        local = {'1': {'state': 2}}
        self.seed(local)
        self.open_backup()
        self.upload({'format': FORMAT, 'version': 1, 'records': {'2': {'state': 3}}})
        expect(self.page.locator('#backupApply')).to_be_enabled()
        newer = {'1': {'state': 3}}
        self.page.evaluate('(data) => localStorage.setItem("atlas:cn:1",JSON.stringify(data))', newer)
        self.page.locator('#backupApply').click()
        expect(self.page.locator('#backupPreview')).to_contain_text('本机进度已有变化')
        expect(self.page.locator('#backupApply')).to_be_disabled()
        self.assertEqual(self.stored(), newer)

    def test_export_keeps_pending_preview_visible(self):
        self.open_backup()
        self.upload({'format': FORMAT, 'version': 1, 'records': {'2': {'state': 3}}})
        expect(self.page.locator('#backupApply')).to_be_enabled()
        with self.page.expect_download():
            self.page.locator('#backupExport').click()
        expect(self.page.locator('#backupPreview')).to_contain_text('新增学习状态 1')
        expect(self.page.locator('#backupApply')).to_be_enabled()

    def test_failed_local_write_keeps_current_progress(self):
        local = {'1': {'state': 2}}
        self.seed(local)
        self.open_backup()
        self.upload({'format': FORMAT, 'version': 1, 'records': {'2': {'state': 3}}})
        expect(self.page.locator('#backupApply')).to_be_enabled()
        self.page.evaluate('Storage.prototype.setItem = function() {throw Error("storage unavailable")};')
        self.page.locator('#backupApply').click()
        expect(self.page.locator('#backupPreview')).to_contain_text('保存失败')
        expect(self.page.locator('#backupDialog')).to_be_visible()
        self.assertEqual(self.stored(), local)
        expect(self.page.locator('#stats')).to_have_text('已掌握 0 / 1000 题')


if __name__ == '__main__':
    unittest.main()
