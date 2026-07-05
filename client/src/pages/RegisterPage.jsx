import { BookOpenCheck, LockKeyhole, Mail, UserPlus, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import Input from '../components/ui/Input.jsx';
import useAuth from '../hooks/useAuth.js';

export default function RegisterPage() {
  const { isLoading, register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  function updateField(event) {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await register(formData);
    navigate('/dashboard', { replace: true });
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
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-coral">Academic onboarding</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-950">Create your workspace</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Start organizing projects, tasks, and submission milestones.</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <Input label="Name" name="name" value={formData.name} onChange={updateField} leftIcon={UserRound} required />
          <Input label="Email" name="email" type="email" value={formData.email} onChange={updateField} leftIcon={Mail} required />
          <Input
            helperText="Use at least 8 characters."
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={updateField}
            leftIcon={LockKeyhole}
            minLength={8}
            required
          />
          <Button className="w-full" icon={UserPlus} isLoading={isLoading} type="submit">
            Register
          </Button>
        </form>

        <p className="mt-6 rounded-md bg-slate-50 px-4 py-3 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-ocean hover:text-blue-700">
            Login
          </Link>
        </p>
      </Card>
    </main>
  );
}
