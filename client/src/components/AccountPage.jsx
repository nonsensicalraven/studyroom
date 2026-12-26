import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Ouroboros from './Ouroboros';

const fields = [
  { id: 'username', label: 'Username', placeholder: 'Choose your study name', type: 'text', autoComplete: 'username' },
  { id: 'email', label: 'Email Address', placeholder: 'you@example.com', type: 'email', autoComplete: 'email' },
  { id: 'password', label: 'Password', placeholder: '••••••••', type: 'password', autoComplete: 'current-password' },
];

export default function AccountPage({ mode, values, onChange, onSubmit, busy, message, messageType }) {
  const isSignup = mode === 'signup';
  const title = isSignup ? 'Create Your Account' : 'Welcome Back';

  useEffect(() => {
    document.title = `${title} | StudyRoom`;
  }, [title]);

  return (
    <main className="min-h-svh bg-ink font-inter text-paper">
      <header className="relative z-10 mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-x-5 border-b border-current/25 px-5 py-1.5 sm:px-10">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper hover:text-paper hover:underline">
          <span aria-hidden="true">←</span> Back to StudyRoom
        </Link>
        <span className="font-doto text-sm font-black tracking-[.16em] uppercase">StudyRoom</span>
      </header>
      <div className="px-2 py-2 sm:px-8 sm:py-5">
        <div className="relative isolate mx-auto max-w-[41rem] py-14 sm:py-[4.5rem]">
          <Ouroboros />
          <section aria-labelledby="account-title" className="relative z-10 mx-auto w-[88%] max-w-[29rem] rounded-[6px] border border-[#e0e5d8] bg-[#f2f4ee] px-5 py-7 text-ink shadow-[0_14px_34px_#0e0a0766] sm:w-[74%] sm:px-9 sm:py-8">
          <span aria-hidden="true" className="absolute top-0 left-1/2 h-[3px] w-12 -translate-x-1/2 bg-leaf" />
          <h1 id="account-title" className="text-center font-stencil text-[clamp(2rem,6vw,2.75rem)] leading-[1.05] font-bold tracking-[-.045em] text-ink">{title}</h1>
          <p className="mt-2 text-center text-sm leading-relaxed text-ink">{isSignup ? 'Join StudyRoom and start competitive studying' : 'Sign in to your StudyRoom account'}</p>
          <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
            {fields.filter((field) => isSignup || field.id !== 'username').map(({ id, label, type, placeholder, autoComplete }) => (
              <div key={id} className="grid gap-1.5">
                <label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label>
                <input
                  id={id}
                  type={type}
                  placeholder={placeholder}
                  autoComplete={id === 'password' && isSignup ? 'new-password' : autoComplete}
                  required
                  value={values[id]}
                  onChange={(e) => onChange(id, e.target.value)}
                  className="min-h-11 w-full rounded-[3px] border border-[#817e97] bg-white px-3 text-base text-soot placeholder:text-[#57546c] sm:text-sm"
                />
              </div>
            ))}
            <button type="submit" disabled={busy} className="mt-1 min-h-12 cursor-pointer rounded-[3px] bg-[#355643] px-4 text-sm font-bold text-paper hover:bg-soot focus-visible:outline-ink disabled:cursor-wait disabled:opacity-70">
              {isSignup ? 'Create Account' : 'Sign In'}
            </button>
            {message && <p role="status" className={`border-l-2 pl-3 text-sm leading-relaxed text-ink ${messageType === 'error' ? 'border-spark' : 'border-leaf'}`}>{message}</p>}
          </form>
          <p className="mt-3 text-center text-sm leading-relaxed text-ink">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <Link to={isSignup ? '/login' : '/register'} className="inline-flex min-h-11 items-center font-bold text-ink underline decoration-leaf underline-offset-4 hover:decoration-2">
              {isSignup ? 'Sign in here' : 'Create one here'}
            </Link>
          </p>
          </section>
        </div>
      </div>
    </main>
  );
}