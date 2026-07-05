import { BookOpenCheck, LogIn, Mail, LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import Input from '../components/ui/Input.jsx';
import useAuth from '../hooks/useAuth.js';

export default function LoginPage() {
  const { isLoading, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  function updateField(event) {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await login(formData);
    navigate(redirectTo, { replace: true });
  }

  return (
    <main className="grid min-h-screen place-items-center bg-mist surface-grid px-4 py-10">
      <Card className="w-full max-w-md border-white/90 bg-white/90 p-6 shadow-2xl shadow-slate-900/10 sm:p-8">
        <Link to="/" className="mx-auto flex w-fit items-center gap-2 text-lg font-bold text-slate-950">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-ocean text-white shadow-lg shadow-blue-900/20">
            <BookOpenCheck size={21} />
          </span>
          StudySprint Pro
        </Link>
        <div className="mt-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-coral">Secure workspace</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-950">Welcome back</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Sign in to continue managing your academic projects.</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <Input label="Email" name="email" type="email" value={formData.email} onChange={updateField} leftIcon={Mail} required />
          <Input label="Password" name="password" type="password" value={formData.password} onChange={updateField} leftIcon={LockKeyhole} required />
          <Button className="w-full" icon={LogIn} isLoading={isLoading} type="submit">
            Login
          </Button>
        </form>

        <p className="mt-6 rounded-md bg-slate-50 px-4 py-3 text-center text-sm text-slate-600">
          New to StudySprint?{' '}
          <Link to="/register" className="font-semibold text-ocean hover:text-blue-700">
            Create an account
          </Link>
        </p>
      </Card>
    </main>
  );
}
