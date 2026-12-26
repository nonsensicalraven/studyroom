const curves = [
  [543, 46, 598, 35, 624, 86], [663, 161, 554, 181, 564, 247],
  [567, 274, 651, 282, 650, 357], [649, 419, 586, 432, 591, 485],
  [600, 553, 633, 599, 559, 614], [503, 628, 479, 571, 416, 572],
  [354, 569, 335, 632, 264, 620], [206, 610, 202, 566, 154, 568],
  [113, 570, 107, 620, 64, 588], [16, 553, 58, 489, 92, 447],
  [125, 405, 123, 372, 85, 350], [28, 319, 19, 285, 43, 247],
  [59, 220, 104, 208, 98, 171], [94, 140, 40, 143, 55, 100],
  [67, 64, 120, 44, 164, 53], [213, 62, 225, 93, 274, 83],
  [335, 66, 356, 32, 393, 38], [409, 41, 407, 69, 428, 67],
];

const samples = [{ x: 465, y: 59, length: 0 }];
for (const [ax, ay, bx, by, x, y] of curves) {
  const start = samples[samples.length - 1];
  for (let i = 1; i <= 32; i += 1) {
    const t = i / 32;
    const s = 1 - t;
    const px = s ** 3 * start.x + 3 * s * s * t * ax + 3 * s * t * t * bx + t ** 3 * x;
    const py = s ** 3 * start.y + 3 * s * s * t * ay + 3 * s * t * t * by + t ** 3 * y;
    const prev = samples[samples.length - 1];
    samples.push({ x: px, y: py, length: prev.length + Math.hypot(px - prev.x, py - prev.y) });
  }
}
const total = samples[samples.length - 1].length;

function spine(distance) {
  const length = Math.min(total, Math.max(0, distance));
  const index = Math.max(1, samples.findIndex((point) => point.length >= length));
  const a = samples[index - 1];
  const b = samples[index];
  const t = (length - a.length) / (b.length - a.length);
  const angle = Math.atan2(b.y - a.y, b.x - a.x);
  const progress = length / total;
  const radius = progress < .13 ? 14 + (progress / .13) * 7 : 21 - 19.5 * ((progress - .13) / .87) ** 2.7;
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    angle,
    radius: radius * (1 + .08 * Math.sin(distance / 84)),
  };
}

function trace(row) {
  return Array.from({ length: 330 }, (_, i) => {
    const { x, y, angle, radius } = spine(total * i / 329);
    return { x: x - Math.sin(angle) * radius * row, y: y + Math.cos(angle) * radius * row };
  });
}

const pathPoints = (points) => points.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const silhouette = `M${pathPoints(trace(-1))} L${pathPoints(trace(1).reverse())}Z`;
const highlight = `M${pathPoints(trace(-.69))}`;
const underside = `M${pathPoints(trace(.72))}`;
const scales = Array.from({ length: 5 }, (_, row) =>
  Array.from({ length: Math.floor(total / 11) - 1 }, (_, column) => {
    const distance = (column + .5 * (row % 2)) * 11 + 6;
    const { x, y, angle, radius } = spine(distance);
    const offset = (row - 2) * radius * .37;
    return {
      x: x - Math.sin(angle) * offset,
      y: y + Math.cos(angle) * offset,
      angle: angle * 180 / Math.PI,
      width: radius / 19,
      marking: Math.sin(column * .41 + row * .83) + .55 * Math.cos(column * .97 - row * .7),
    };
  }),
);

export default function Ouroboros() {
  const colors = { glint: '#d8e0aa', skin: '#728764', shadow: '#233d34', mark: '#2a4637', eye: '#ecc676' };

  return (
    <>
      <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 680 650" preserveAspectRatio="none" role="img" aria-label="A scaled ouroboros coiling around the card and biting its own tail">
        <defs>
          <linearGradient id="coil-skin" x1="0" x2="1" y2="1">
            <stop stopColor={colors.glint} />
            <stop offset=".38" stopColor={colors.skin} />
            <stop offset="1" stopColor={colors.shadow} />
          </linearGradient>
          <clipPath id="coil-skin-edge"><path d={silhouette} /></clipPath>
          <clipPath id="coil-front">
            {/* Keep the full top bend and lower-left crossing in front of the card. */}
            <path d="M0 0H680V79H525V115H478V81H344Q323 81 310 100H135V106H75V158H0Z M0 213H90V306H0Z M579 272H680V424H572V371H579Z M0 541H210Q238 541 258 585L285 650H0Z M486 585H544V564H680V650H486Z" />
          </clipPath>
          <g id="coil-art" fill="none">
            <path d={silhouette} fill="url(#coil-skin)" stroke="#141526" strokeWidth="3" />
            <g clipPath="url(#coil-skin-edge)">
              <path d={underside} stroke={colors.shadow} strokeWidth="12" opacity=".8" />
              <path d={highlight} stroke={colors.glint} strokeWidth="5" opacity=".53" />
              {scales.map((row, i) => (
                <g key={i} stroke={colors.shadow} strokeWidth=".9">
                  {row.map(({ x, y, angle, width, marking }, j) => (
                    <path
                      key={j}
                      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(1 ${width.toFixed(2)})`}
                      d="M-5-4Q0-5 6 0Q0 5-5 4Q-2 0-5-4Z"
                      fill={marking > .61 ? colors.mark : colors.glint}
                      fillOpacity={marking > .61 ? '.68' : i === 0 ? '.55' : '.25'}
                    />
                  ))}
                </g>
              ))}
              <path d={highlight} stroke={colors.glint} strokeWidth="1.15" opacity=".62" />
            </g>
            <g transform="translate(465 59)">
              <path d="M7-12C-5-16-13-22-26-19C-37-18-46-14-50-6L-52 3Q-44 8-38 4L-27 1Q-35 9-47 12Q-47 17-36 17L-22 12Q-10 13 7 12Q13-1 7-12Z" fill="url(#coil-skin)" stroke={colors.shadow} strokeWidth="2" />
              <path d="M-48 2Q-40 4-32-1L-23 0M-47 12Q-36 13-25 6M-36-16l5 6-6 5-9-3M-20-18l-5 7 4 5 8-3 3-7M-20-5l5 8 9-3 2-8M-13 6l8 4 8-5-4-8" stroke={colors.shadow} strokeWidth="1.15" />
              <path d="M-38-5q4-6 11-3l-3 6q-6 2-8-3Z" fill={colors.eye} stroke="#0e0a07" strokeWidth="1.35" />
              <path d="m-32-8-1 5m-12-4 2-.5" stroke="#0e0a07" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M-45 4l2 5 2-6" fill="#f0eff4" />
              <path d="M-49-6q4-5 14-8" stroke={colors.glint} strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </g>
        </defs>
        <use href="#coil-art" />
      </svg>
      <svg className="pointer-events-none absolute inset-0 z-20 hidden size-full sm:block" viewBox="0 0 680 650" preserveAspectRatio="none" aria-hidden="true">
        <use href="#coil-art" clipPath="url(#coil-front)" />
      </svg>
    </>
  );
}