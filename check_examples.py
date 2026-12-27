"""Run with python3 check_examples.py. These are small executable checks, not performance tests."""
from collections import OrderedDict, Counter, deque
from itertools import product, combinations, accumulate
from bisect import bisect_left
from math import prod, hypot
import json
import asyncio

def check(number, actual, expected):
    if actual != expected:
        raise AssertionError((number, actual, expected))
    checked.add(number)

checked = set()

# 366: incomplete JSON lines, including a '}' in a string.
buf = ''
records = []
for part in ['{"a":"}', '"}\n{}\n{"x"', ':1}\n']:
    *lines, buf = (buf+part).split('\n')
    records.extend(map(json.loads, lines))
check(366, records, [{'a': '}'}, {}, {'x': 1}])

# 478, 880: explicit clock, access order and expiry.
cache = OrderedDict(a=3, b=5)
cache.move_to_end('a')
cache['c'] = 6
check(478, cache.popitem(last=False), ('b', 5))
now = 3
check(880, [k for k, deadline in cache.items() if deadline > now], ['c'])

def palindrome(s):
    best = ''
    for i in range(len(s)):
        for j in (i, i+1):
            l, r = i, j
            while l >= 0 and r < len(s) and s[l] == s[r]:
                if r-l+1 > len(best):
                    best = s[l:r+1]
                l, r = l-1, r+1
    return best

def window(a, k):
    q, out = deque(), []
    for i, x in enumerate(a):
        while q and q[0] <= i-k:
            q.popleft()
        while q and a[q[-1]] <= x:
            q.pop()
        q.append(i)
        if i >= k-1:
            out.append(a[q[0]])
    return out

def prefix(a, k):
    freq = Counter({0: 1})
    n = 0
    for s in accumulate(a):
        n += freq[s-k]
        freq[s] += 1
    return n

def lis(a):
    ends, indices, prev = [], [], []
    for i, x in enumerate(a):
        p = bisect_left(ends, x)
        prev.append(indices[p-1] if p else -1)
        ends[p:p+1] = [x]
        indices[p:p+1] = [i]
    out = []
    i = indices[-1] if indices else -1
    while i >= 0:
        out.append(a[i])
        i = prev[i]
    return out[::-1]

def maxproduct(a):
    hi = lo = best = a[0]
    for x in a[1:]:
        choices = x, x*hi, x*lo
        hi, lo = max(choices), min(choices)
        best = max(best, hi)
    return best

def triples(a):
    a = sorted(a)
    out = []
    for i, x in enumerate(a):
        if i and x == a[i-1]:
            continue
        l, r = i+1, len(a)-1
        while l < r:
            total = x+a[l]+a[r]
            if not total:
                out.append((x,a[l],a[r]))
                y,z = a[l],a[r]
                while l < r and a[l] == y:
                    l += 1
                while l < r and a[r] == z:
                    r -= 1
            elif total < 0:
                l += 1
            else:
                r -= 1
    return out

def quick(a):
    if len(a) < 2:
        return a
    p = a[len(a)//2]
    return quick([x for x in a if x<p])+[x for x in a if x==p]+quick([x for x in a if x>p])

def bubble(a):
    a = list(a)
    for i in reversed(range(len(a))):
        for j in range(i):
            if a[j] > a[j+1]:
                a[j],a[j+1] = a[j+1],a[j]
    return a

def adjacent(a):
    l = best = 0
    last = {}
    for i,x in enumerate(a):
        l = max(l,last.get(x,-1)+1)
        last[x] = i
        best = max(best,i-l+1)
    return best

for n in range(7):
    for a in product((-1,0,1), repeat=n):
        segments = [a[i:j] for i in range(n) for j in range(i+1,n+1)]
        check(479, len(palindrome(a)), max((len(s) for s in segments if s==s[::-1]),default=0))
        check(482, triples(a), sorted(set(t for t in combinations(sorted(a),3) if sum(t)==0)))
        check(485, prefix(a,0), sum(sum(s)==0 for s in segments))
        check(488, quick(list(a)), sorted(a))
        check(866, bubble(a), sorted(a))
        check(642, adjacent(a), max((len(s) for s in segments if len(set(s))==len(s)),default=0))
        inc = [s for k in range(n+1) for s in combinations(a,k) if list(s)==sorted(set(s))]
        check(495, len(lis(a)), max(map(len,inc)))
        check(496, tuple(lis(a)) in inc, True)
        if n:
            check(812, maxproduct(a), max(map(prod,segments)))
        for k in range(1,n+1):
            check(484, window(a,k), [max(a[i:i+k]) for i in range(n-k+1)])
check(578, window([5,5,2],2), [5,5])
check(486, (sorted([4,4,1])[-2],sorted({4,4,1})[-2]), (4,1))
def version(v):
    a = list(map(int,v.split('.')))
    while a and not a[-1]:
        a.pop()
    return a
check(487, version('01.002.0'), version('1.2'))
a = list(range(5))
k = 7%len(a)
a.reverse()
a[:k],a[k:] = a[:k][::-1],a[k:][::-1]
check(483, a, [3,4,0,1,2])
prices = [1,4,2,5,0,4]
check(490, sum(max(0,y-x) for x,y in zip(prices,prices[1:])),10)
cash,hold = [0]*3,[-float('inf')]*3
for p in prices:
    cash,hold = ([0]+[max(cash[i],hold[i]+p) for i in (1,2)],
                 [-float('inf')]+[max(hold[i],cash[i-1]-p) for i in (1,2)])
check(491,cash[2],8)

# Missing children matter for width but are not printed as nodes.
tree = {1:(2,3), 2:(4,None), 3:(None,5), 4:(None,None), 5:(None,None)}
q = deque([(1,0)])
levels, widths = [], []
while q:
    widths.append(q[-1][1]-q[0][1]+1)
    level = []
    base = q[0][1]
    for _ in range(len(q)):
        node,i = q.popleft()
        level.append(node)
        q.extend((c,2*(i-base)+j) for j,c in enumerate(tree[node]) if c)
    levels.append(level)
check(480,levels,[[1],[2,3],[4,5]])
check(499,widths,[1,2,4])
def lca(x,a,b):
    if not x or x in (a,b):
        return x
    l,r = [lca(c,a,b) for c in tree[x]]
    return x if l and r else l or r
check(481,(lca(1,4,5),lca(1,2,4)),(1,2))
stack,order,x = [],[],1
while x or stack:
    while x:
        stack.append(x)
        x = tree[x][0]
    x = stack.pop()
    order.append(x)
    x = tree[x][1]
check(652,order,[4,2,1,3,5])
parent = [(2,1),(1,None),(3,None)]
nodes = {x:[] for x,_ in parent}
for x,p in parent:
    if p is not None:
        nodes[p].append(x)
check(500,nodes,{1:[2],2:[],3:[]})

# List order oracles for pointer implementations. They do not test memory usage.
a = [1,2,3,4,5]
check(489,a[1:],[2,3,4,5])
check(492,[a[i] for i in (0,-1,1,-2,2)],[1,5,2,4,3])
check(585,a[:1]+a[1:4][::-1]+a[4:],[1,4,3,2,5])
def reverse_groups(a,k):
    out = []
    for i in range(0,len(a),k):
        group = a[i:i+k]
        out.extend(group[::-1] if len(group)==k else group)
    return out
check(839,reverse_groups(a,3),[3,2,1,4,5])
chunks = [a[:2],a[2:4],a[4:]]
check(840,[x for chunk in reversed(chunks) for x in reversed(chunk)],a[::-1])
nxt = {1:2,2:3,3:2}
slow = fast = 1
for _ in range(3):
    slow,fast = nxt[slow],nxt[nxt[fast]]
    if slow==fast:
        break
check(838,slow,fast)
def valid(s):
    balances = list(accumulate(1 if c=='(' else -1 for c in s))
    return not s or min(balances)>=0 and balances[-1]==0
check(493,sum(valid(s) for s in product('()',repeat=6)),5)
def longest(s):
    stack,best = [-1],0
    for i,c in enumerate(s):
        if c=='(':
            stack.append(i)
        else:
            stack.pop()
            if stack:
                best = max(best,i-stack[-1])
            else:
                stack.append(i)
    return best
check(764,longest(')()())'),4)
check(706,len(list(product('abc','def'))),9)
def stairs(n):
    free,owed = [0]*(n+8),[0]*(n+8)
    free[0] = 1
    for i in range(n):
        free[i+3] += free[i]+owed[i]
        free[i+5] += free[i]
        owed[i+7] += free[i]
    return free[n],free[n]+owed[n]
check(516,(stairs(7),stairs(10)),((0,1),(2,3)))
def distance(a,b,lcs):
    row = [0]*(len(b)+1) if lcs else list(range(len(b)+1))
    for i,x in enumerate(a,1):
        r = [0 if lcs else i]
        for j,y in enumerate(b,1):
            if lcs:
                r.append(row[j-1]+1 if x==y else max(row[j],r[-1]))
            else:
                r.append(min(row[j-1]+(x!=y),row[j]+1,r[-1]+1))
        row = r
    return row[-1]
check(570,distance('abcde','ace',True),3)
check(659,distance('kitten','sitting',False),3)
def islands(rows):
    land = {(i,j) for i,row in enumerate(rows) for j,x in enumerate(row) if x}
    count = 0
    while land:
        count += 1
        stack = [land.pop()]
        while stack:
            i,j = stack.pop()
            for p in ((i+1,j),(i-1,j),(i,j+1),(i,j-1)):
                if p in land:
                    land.remove(p)
                    stack.append(p)
    return count
check(663,islands([[1,0],[0,1]]),2)
check(765,islands([[1]*10000]),1)
check(843,min(map(sum,combinations([-1,2,1,-4],3)),key=lambda s:abs(s-1)),2)
check(865,Counter(x%10+1 for x in range(49) if x<40),Counter({x:4 for x in range(1,11)}))
# Ordered integer partitions correspond one-to-one to sorted internal cuts.
def shares(total, cuts, limit):
    points = [0, *sorted(cuts), total]
    parts = tuple(b-a for a,b in zip(points,points[1:]))
    return parts if max(parts)<=limit else None

check(929, shares(10000,range(1,10),9000), None)
check(929, shares(10000,range(1000,10000,1000),9000), (1000,)*10)
small = Counter(shares(10, cuts, 6) for cuts in combinations(range(1,10),2))
small.pop(None)
check(929, small, Counter(p for p in product(range(1,7),repeat=3) if sum(p)==10))

async def concurrent():
    slots = asyncio.Semaphore(2)
    locks = {k:asyncio.Lock() for k in 'ab'}
    active,peak,done = set(),[],[]
    async def work(k,i):
        async with locks[k],slots:
            if k in active:
                raise AssertionError(k)
            active.add(k)
            peak.append(len(active))
            await asyncio.sleep(0)
            active.remove(k)
            done.append((k,i))
    await asyncio.gather(*(work(k,i) for i in range(4) for k in 'ab'))
    check(497,max(peak),2)
    check(787,[i for k,i in done if k=='a'],[0,1,2,3])
asyncio.run(concurrent())
# Iterative traversal bypasses recursive calls, not JSON parser limits.
root = {}
for _ in range(10001):
    root = {'child':root}
depth = 0
while 'child' in root:
    root = root['child']
    depth += 1
check(494,depth,10001)
from codecs import getincrementaldecoder
decoder = getincrementaldecoder('utf8')()
s = '甲\n乙丙\n'.encode()
check(498,''.join(decoder.decode(bytes([c])) for c in s).splitlines().index('乙丙')+1,2)
scores = Counter()
for ranking in (['a','a','b'],['b','a']):
    seen = set()
    for i,key in enumerate(ranking,1):
        if key not in seen:
            scores[key] += 1/(60+i)
            seen.add(key)
check(611,dict(scores),{'a':1/61+1/62, 'b':1/63+1/61})
merged = []
for l,r in sorted([(2,6),(1,3),(6,8)]):
    if merged and merged[-1][1]>=l:
        merged[-1][1] = max(r,merged[-1][1])
    else:
        merged.append([l,r])
check(613,merged,[[1,8]])
a,b = [1,4,0,0],[2,3]
i,j = 1,1
while j>=0:
    if i>=0 and a[i]>b[j]:
        a[i+j+1] = a[i]
        i -= 1
    else:
        a[i+j+1] = b[j]
        j -= 1
check(633,a,[1,2,3,4])
logs = [('a',False),('b',True),('a',True)]
check(793,Counter(k for k,success in logs if not success).most_common(1),[('a',1)])
check(831,[sum(i*j for i,j in zip(x,y))/(hypot(*x)*hypot(*y)) for x,y in [((1,0),(0,1)),((0,1),(0,1))]],[0.,1.])
print(f'{len(checked)} examples passed:',*sorted(checked))
