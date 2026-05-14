import { Link, useSearchParams } from 'react-router-dom';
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

const ResetPassword = () => {
  const { resetPassword, isResettingPassword } = useAuth();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') ?? '';
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  return (
    <AuthLayout title="Reset Password" subtitle="Enter your new password">
      <form onSubmit={handleSubmit((d) => resetPassword({ ...d, token }))} className="space-y-4">
        <Input label="New Password" type="password" required placeholder="Min 6 characters" error={errors.password?.message}
          {...register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } })} />
        <Input label="Confirm Password" type="password" required error={errors.confirmPassword?.message}
          {...register('confirmPassword', {
            required: 'Required',
            validate: (v) => v === watch('password') || 'Passwords do not match',
          })} />
        <Button type="submit" variant="primary" size="lg" fullWidth loading={isResettingPassword}>
          Set New Password
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
