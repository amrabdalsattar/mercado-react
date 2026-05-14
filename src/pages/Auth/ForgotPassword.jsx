import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const AuthLayout = ({ title, subtitle, children }) => (
  <div className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center p-4">
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <Link to="/" className="text-3xl font-black text-[var(--color-brand)]" style={{ fontFamily: 'var(--font-display)' }}>Mercado</Link>
        <h1 className="text-2xl font-bold mt-4" style={{ fontFamily: 'var(--font-display)' }}>{title}</h1>
        {subtitle && <p className="text-sm text-[var(--color-text-muted)] mt-1">{subtitle}</p>}
      </div>
      <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-dropdown)] p-8">{children}</div>
    </div>
  </div>
);

const ForgotPassword = () => {
  const { forgotPassword, isSendingReset } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <AuthLayout title="Forgot Password" subtitle="We'll send a reset link to your email">
      <form onSubmit={handleSubmit(forgotPassword)} className="space-y-4">
        <Input label="Email" type="email" required placeholder="you@example.com" error={errors.email?.message}
          {...register('email', { required: 'Email is required' })} />
        <Button type="submit" variant="primary" size="lg" fullWidth loading={isSendingReset}>
          Send Reset Link
        </Button>
      </form>
      <p className="text-center text-sm text-[var(--color-text-muted)] mt-6">
        <Link to="/login" className="text-[var(--color-brand)] hover:underline">← Back to login</Link>
      </p>
    </AuthLayout>
  );
};

export default ForgotPassword;
