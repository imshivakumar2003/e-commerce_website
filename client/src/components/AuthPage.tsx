import { FormEvent, useState } from 'react';
import { ArrowLeft, LockKeyhole, Mail, ShieldCheck, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { RegistrationForm } from './RegistrationForm';

type AuthMode = 'login' | 'register';

type AuthPageProps = {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onBackToStore: () => void;
};

export function AuthPage({ mode, onModeChange, onBackToStore }: AuthPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();
  const isRegister = mode === 'register';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage('');
    const user = login({ email, password });
    showToast(`Signed in as ${user.email}`);
    onBackToStore();
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <div className="hidden overflow-hidden rounded-[2rem] bg-slate-900 p-8 text-white shadow-soft lg:block">
          <button className="mb-10 inline-flex items-center gap-2 text-sm font-black text-slate-300 transition hover:text-white" onClick={onBackToStore}>
            <ArrowLeft size={17} />
            Back to store
          </button>
          <div className="flex items-center gap-2 text-2xl font-black">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600">
              <Zap size={24} />
            </span>
            GadgetStore
          </div>
          <h1 className="mt-12 max-w-lg text-5xl font-black leading-tight tracking-tight">
            {isRegister ? 'Create your account for faster tech checkout.' : 'Welcome back to your gadget hub.'}
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
            Save your cart, track orders, and get personalized electronics deals with a clean Blocksy-inspired shopping experience.
          </p>
          <div className="mt-10 grid gap-4">
            {['Secure mock session', 'Instant cart access', 'Exclusive weekly deals'].map((item) => (
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4" key={item}>
                <ShieldCheck className="text-blue-300" size={20} />
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl">
          <button className="mb-6 inline-flex items-center gap-2 text-sm font-black text-slate-500 transition hover:text-blue-600 lg:hidden" onClick={onBackToStore}>
            <ArrowLeft size={17} />
            Back to store
          </button>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
            <div className="mb-8">
              <p className="text-sm font-black uppercase tracking-wide text-blue-600">{isRegister ? 'Create account' : 'Customer login'}</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                {isRegister ? 'Join GadgetStore' : 'Sign in to GadgetStore'}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {isRegister ? 'Set up a mock account to unlock the storefront experience.' : 'Use any email and password to create a mock session.'}
              </p>
            </div>

            <div className="mb-6 grid grid-cols-2 rounded-full bg-slate-100 p-1">
              <button
                className={`rounded-full px-4 py-3 text-sm font-black transition ${!isRegister ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                onClick={() => onModeChange('login')}
              >
                Login
              </button>
              <button
                className={`rounded-full px-4 py-3 text-sm font-black transition ${isRegister ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                onClick={() => onModeChange('register')}
              >
                Register
              </button>
            </div>

            {isRegister ? (
              <RegistrationForm onSuccess={onBackToStore} />
            ) : (
              <form className="grid gap-4" onSubmit={handleSubmit}>
                <label className="grid gap-2 text-sm font-bold text-slate-700">
                  Email address
                  <span className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input className="w-full pl-11" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
                  </span>
                </label>

                <label className="grid gap-2 text-sm font-bold text-slate-700">
                  Password
                  <span className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input className="w-full pl-11" required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimum 6 characters" />
                  </span>
                </label>

                <div className="flex items-center justify-between text-sm font-bold">
                  <label className="flex items-center gap-2 text-slate-500">
                    <input className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                    Remember me
                  </label>
                  <button className="text-blue-600 hover:text-blue-700" type="button" onClick={() => showToast('Password reset link mocked')}>
                    Forgot password?
                  </button>
                </div>

                {formMessage && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">{formMessage}</p>}

                <Button className="mt-2 h-13 w-full text-base" type="submit">
                  Sign In
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
