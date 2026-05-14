import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const AuthLayout = ({ title, subtitle, children }) => (
  <div className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center p-4">
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <Link to="/" className="text-3xl font-black text-[var(--color-brand)]" style={{ fontFamily: 'var(--font-display)' }}>
          Mercado
        </Link>
        <h1 className="text-2xl font-bold mt-4" style={{ fontFamily: 'var(--font-display)' }}>{title}</h1>
        {subtitle && <p className="text-sm text-[var(--color-text-muted)] mt-1">{subtitle}</p>}
      </div>
      <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-dropdown)] p-8">
        {children}
      </div>
    </div>
  </div>
);

const Register = () => {
  const { register: authRegister, isRegistering } = useAuth();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  return (
    <AuthLayout title="Create account" subtitle="Join Mercado today">
      <form onSubmit={handleSubmit(authRegister)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="First Name" required error={errors.firstName?.message}
            {...register('firstName', { required: 'Required' })} />
          <Input label="Last Name" required error={errors.lastName?.message}
            {...register('lastName', { required: 'Required' })} />
        </div>
        <Input label="Email" type="email" required placeholder="you@example.com" error={errors.email?.message}
          {...register('email', { required: 'Email is required' })} />
        <Input label="Password" type="password" required placeholder="Min 6 characters" error={errors.password?.message}
          {...register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } })} />
        <Input label="Confirm Password" type="password" required error={errors.confirmPassword?.message}
          {...register('confirmPassword', {
            required: 'Required',
            validate: (v) => v === watch('password') || 'Passwords do not match',
          })} />
        <Button type="submit" variant="primary" size="lg" fullWidth loading={isRegistering}>
          Create Account
        </Button>
      </form>
      <p className="text-center text-sm text-[var(--color-text-muted)] mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-[var(--color-brand)] font-medium hover:underline">Sign in</Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
