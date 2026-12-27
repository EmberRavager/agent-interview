// Each collection pairs a single spot of colour with a repeated geometric form.
// Use a second composition on phones so the focal point survives the narrow crop.
function atlasPrint(collection, compact) {
  const many = (count, draw) => Array.from({length:count}, (_,i) => draw(i, i/(count-1))).join('');
  const ink = 'var(--print-ink, #151514)';
  const circle = (cx,cy,r,color) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
  const plate = {
    all() {
      const count = compact ? 47 : 82;
      const rings = many(count, i =>
        `<ellipse rx="181" ry="65" transform="rotate(${i*180/count})"/>`);
      const form = compact ? 'translate(155 136) rotate(-52) scale(.97 .56)' :
        'translate(305 130) rotate(-24) scale(1.55 .8)';
      const spot = compact ? circle(148,73,93,'#ff4c1d') : circle(457,84,160,'#ff4c1d');
      return `${spot}<g class="form"><g transform="${form}" fill="none" stroke="${ink}" stroke-width="${compact ? 2 : 1.35}">${rings}</g></g>
        ${compact ? circle(38,52,11,ink) : circle(59,84,17,ink)}`;
    },
    pick() {
      const pages = many(compact ? 22 : 40, (i,t) => {
        const x = compact ? 124+117*t : 195+343*t;
        const y = compact ? 195-149*t : 160-72*t;
        return `<rect width="158" height="298" x="-79" y="-149" transform="translate(${x} ${y}) rotate(${-59+135*t}) scale(${compact ? .68 : 1})"/>`;
      });
      return `${compact ? circle(99,91,62,'#ff6038') : circle(189,102,88,'#ff6038')}
        <g class="form" fill="none" stroke="var(--print-blue, #2548ed)" stroke-width="2.8">${pages}</g>`;
    },
    quick() {
      const lines = many(compact ? 12 : 20,(i,t) =>
        `<path d="M${12+(compact ? 16 : 24)*i} 252l${compact ? 88 : 144} -272" stroke-width="${3+(compact ? 11 : 20)*t}"/>`);
      return `${compact ? circle(122,111,91,'#ffb800') : circle(241,132,115,'#ffb800')}
        <g class="form" stroke="${ink}">${lines}</g>`;
    },
    new() {
      const dots = many(11,(j,y) => many(compact ? 10 : 25,(i,x) => {
        const r = 11.5*(1-Math.cos(x*8-y*3)*.74)*Math.min(1,x*2);
        return circle(i*25+6,j*25-1,r.toFixed(2),ink);
      }));
      return `${compact ? circle(160,84,94,'#ff82ae') : circle(410,74,165,'#ff82ae')}
        <g class="form">${dots}</g>`;
    }
  };
  return `<svg viewBox="0 0 ${compact ? 200 : 600} 240" preserveAspectRatio="xMinYMid slice" width="100%" height="100%" aria-hidden="true">${plate[collection]()}</svg>`;
}
