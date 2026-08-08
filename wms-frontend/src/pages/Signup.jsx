import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const result = await signup(form);
    setLoading(false);
    if (result.ok) {
      toast.success('Account created — welcome to CrateFlow!');
      navigate('/dashboard');
    } else {
      toast.error(result.message);
    }
  }

  return (
    <AuthLayout subtitle="Create an account to start tracking products, suppliers, and stock movement in minutes.">
      <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Create your account</h2>
      <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
        Set up your warehouse workspace.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="label-field">Full name</label>
          <div className="relative">
            <User size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Usama Aslam"
              className="input-field pl-9"
            />
          </div>
        </div>
        <div>
          <label className="label-field">Email</label>
          <div className="relative">
            <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className="input-field pl-9"
            />
          </div>
        </div>
        <div>
          <label className="label-field">Password</label>
          <div className="relative">
            <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="input-field pl-9"
            />
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          <UserPlus size={16} /> {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-navy-700 hover:underline dark:text-amber-400">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
