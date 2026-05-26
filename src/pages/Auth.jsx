import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../contexts/AppState.jsx';

export default function Auth() {
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({ email: '', password: '', confirm: '', name: '', terms: false });
  const [errors, setErrors] = useState({});
  const { signIn } = useAppState();
  const navigate = useNavigate();

  const isSignup = mode === 'signup';

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Wpisz prawidłowy adres e-mail.';
    if (form.password.length < 6) errs.password = 'Hasło musi mieć co najmniej 6 znaków.';
    if (isSignup) {
      if (!form.name.trim()) errs.name = 'Wpisz imię.';
      if (form.password !== form.confirm) errs.confirm = 'Hasła muszą być identyczne.';
      if (!form.terms) errs.terms = 'Wymagana zgoda na regulamin.';
    }
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      signIn(form.email);
      navigate('/historia');
    }
  };

  return (
    <div className="grid lg:grid-cols-2 min-h-[80vh]">
      {/* Editorial side */}
      <aside className="relative bg-on-surface text-on-primary p-16 flex flex-col justify-end overflow-hidden order-last lg:order-first">
        <img
          src="/produkty/_editorial.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="relative">
          <p className="font-serif italic text-headline-sm leading-relaxed max-w-md">
            „Rzemiosło nie jest etapem produkcji — jest stanem umysłu."
          </p>
          <p className="label-overline mt-4 text-on-primary/70">Kolekcja XII — Archiwum</p>
        </div>
      </aside>

      {/* Form side */}
      <div className="flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md">
          <p className="label-overline mb-3">{isSignup ? 'Rejestracja' : 'Logowanie'}</p>
          <h1 className="font-serif text-display-sm mb-3">
            {isSignup ? 'Stwórz konto' : 'Witaj ponownie'}
          </h1>
          <p className="text-body-md text-on-surface-variant mb-10">
            {isSignup
              ? 'Załóż konto, aby zapisywać produkty i śledzić zamówienia.'
              : 'Wpisz dane, aby uzyskać dostęp do kuratorskiej garderoby.'}
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {isSignup && (
              <Field
                label="Imię"
                error={errors.name}
                input={
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    autoComplete="given-name"
                    aria-required="true"
                    className="input-underline"
                  />
                }
              />
            )}
            <Field
              label="Adres e-mail"
              error={errors.email}
              input={
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  autoComplete="email"
                  aria-required="true"
                  placeholder="np. julian@atelier.com"
                  className="input-underline"
                />
              }
            />
            <Field
              label="Hasło"
              error={errors.password}
              suffix={
                !isSignup && (
                  <a href="#" className="label-overline hover:underline underline-offset-4">
                    Zapomniałeś?
                  </a>
                )
              }
              input={
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  aria-required="true"
                  className="input-underline"
                />
              }
            />
            {isSignup && (
              <>
                <Field
                  label="Potwierdź hasło"
                  error={errors.confirm}
                  input={
                    <input
                      type="password"
                      value={form.confirm}
                      onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                      autoComplete="new-password"
                      aria-required="true"
                      className="input-underline"
                    />
                  }
                />
                <div>
                  <label className="flex gap-3 items-start text-body-sm">
                    <input
                      type="checkbox"
                      checked={form.terms}
                      onChange={(e) => setForm({ ...form, terms: e.target.checked })}
                      className="mt-1 text-primary focus:ring-primary"
                    />
                    <span>
                      Akceptuję regulamin i politykę prywatności ATELIER.
                    </span>
                  </label>
                  {errors.terms && (
                    <p role="alert" className="mt-1 text-body-sm text-error">{errors.terms}</p>
                  )}
                </div>
              </>
            )}

            <button type="submit" className="btn-primary w-full">
              {isSignup ? 'Zarejestruj się' : 'Zaloguj się'}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <span className="flex-1 h-px bg-outline-variant/30" aria-hidden="true" />
            <span className="label-overline text-on-surface-variant">lub kontynuuj z</span>
            <span className="flex-1 h-px bg-outline-variant/30" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="btn-secondary justify-center">
              Google
            </button>
            <button type="button" className="btn-secondary justify-center">
              Apple
            </button>
          </div>

          <p className="mt-10 text-body-md text-center">
            {isSignup ? 'Masz już konto?' : 'Nie masz konta?'}{' '}
            <button
              type="button"
              onClick={() => {
                setMode(isSignup ? 'signin' : 'signup');
                setErrors({});
              }}
              className="text-on-surface underline underline-offset-4 hover:no-underline"
            >
              {isSignup ? 'Zaloguj się' : 'Stwórz konto'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, input, suffix }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="label-overline">{label}</label>
        {suffix}
      </div>
      {input}
      {error && <p role="alert" className="mt-1 text-body-sm text-error">{error}</p>}
    </div>
  );
}
