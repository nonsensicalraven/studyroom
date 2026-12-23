import { Link } from 'react-router-dom';

const actions = [
  { label: 'Login', to: '/login', color: 'bg-ink text-paper hover:bg-soot' },
  { label: 'Sign up', to: '/register', color: 'bg-spark text-soot hover:bg-[#ff774a]' },
];

function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cradle() {
  return (
    <figure className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,#2f306115_1px,transparent_1px),linear-gradient(to_bottom,#2f306115_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_52%_42%,black,transparent_80%)]" />
      <svg
        className="relative h-auto max-h-[440px] w-full md:max-h-[max(400px,calc(100svh-7rem))]"
        viewBox="0 0 620 548"
        preserveAspectRatio="xMidYMin meet"
        role="img"
        aria-label="Newton’s cradle with five orange spheres swinging in rhythm"
      >
        <g fill="none" stroke="#2f3061" strokeWidth="1" opacity=".23">
          <circle cx="310" cy="306" r="192" strokeDasharray="3 7" />
          <circle cx="310" cy="306" r="147" />
          <path d="M65 306h30m-15-15v30m445-15h30m-15-15v30M310 506v24m-12-12h24" />
          <path d="M310 91v18m0 18v18m0 18v18m0 18v18m0 18v18m0 18v18" />
        </g>
        {[166, 238, 310, 382, 454].map((x, i) => (
          <g
            key={x}
            className={i === 0 ? 'motion-safe:animate-cradle-left' : i === 4 ? 'motion-safe:animate-cradle-right' : undefined}
            style={{ transformOrigin: `${x}px 0px` }}
          >
            <path d={`M${x} 0v400`} stroke="#0e0a07" strokeWidth={i === 0 || i === 4 ? 1.7 : 1.15} />
            <circle cx={x} cy="400" r="36" fill="#fe5d26" />
          </g>
        ))}
      </svg>
    </figure>
  );
}

export default function Landing() {
  return (
    <div className="mx-auto flex min-h-svh max-w-[1920px] flex-col bg-paper font-inter text-soot">
      <main className="grid grow md:min-h-[570px] md:grid-cols-[53%_47%]">
        <section aria-labelledby="site-title" className="relative flex min-w-0 flex-col px-6 sm:px-10 lg:px-[5.4vw]">
          <div className="flex grow flex-col justify-center pt-14 pb-6 sm:pt-20 md:py-20">
            <h1 id="site-title" className="font-stencil text-[clamp(2.75rem,12vw,6.5rem)] leading-[.95] font-bold tracking-[-.065em] text-ink md:text-[clamp(3.5rem,8.3vw,9.5rem)]">
              StudyRoom
            </h1>
            <div className="mt-5 flex items-center gap-4 sm:mt-7">
              <span aria-hidden="true" className="h-px w-7 bg-leaf sm:w-11" />
              <p className="font-doto text-[clamp(1.6rem,3.2vw,3rem)] leading-none font-black tracking-[-.04em] text-leaf">lock in?</p>
            </div>
            <div className="mt-7 max-w-[28rem] sm:mt-9">
              <p className="text-lg leading-snug font-semibold text-ink sm:text-xl">A shared space for people who want to focus.</p>
              <p className="mt-2 text-sm leading-relaxed text-soot sm:text-base">Join a room, sync your sessions, and hold each other accountable.</p>
            </div>
          </div>
        </section>
        <div className="min-w-0 border-ink/15 pb-6 md:border-l">
          <Cradle />
          <nav aria-label="Account" className="mx-auto grid w-full max-w-[24rem] grid-cols-2 gap-3 px-6">
            {actions.map(({ label, to, color }) => (
              <Link
                key={label}
                to={to}
                className={`flex min-h-[52px] items-center justify-between gap-4 rounded-[3px] px-4 text-[15px] font-semibold transition-colors ${color}`}
              >
                {label}<Arrow />
              </Link>
            ))}
          </nav>
        </div>
      </main>
    </div>
  );
}