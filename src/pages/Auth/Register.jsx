import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const AuthLayout = ({ title, subtitle, eyebrow, children, footer }) => (
  <div className="auth-shell">
    <div className="auth-grid">
      <aside className="auth-showcase auth-showcase-register">
        <Link to="/" className="auth-brand">
          Mercado
        </Link>
        <span className="auth-eyebrow">{eyebrow}</span>
        <h1 className="auth-hero-title">Create an account that keeps every order in reach.</h1>
        <p className="auth-hero-copy">
          Join Mercado to unlock cart sync, wallet tools, order tracking, and a smoother checkout across every device.
        </p>

        <div className="auth-metric-row">
          <div className="auth-metric-card">
            <strong>1 cart</strong>
            <span>Guest and account shopping stay connected.</span>
          </div>
          <div className="auth-metric-card">
            <strong>Full history</strong>
            <span>Review your purchases and payments anytime.</span>
          </div>
        </div>

        <div className="auth-benefits">
          <div className="auth-benefit-item">
            <span className="auth-benefit-dot" />
            <span>Seller-ready account structure when you want to grow.</span>
          </div>
          <div className="auth-benefit-item">
            <span className="auth-benefit-dot" />
            <span>Fast checkout with saved profile details and wallet top-ups.</span>
          </div>
          <div className="auth-benefit-item">
            <span className="auth-benefit-dot" />
            <span>Purposeful interface that works cleanly on desktop and mobile.</span>
          </div>
        </div>
      </aside>

      <div className="auth-panel-wrap">
        <div className="auth-panel">
          <div className="auth-panel-header">
            <Link to="/" className="auth-brand auth-brand-mobile">
              Mercado
            </Link>
            <h2 className="auth-panel-title">{title}</h2>
            {subtitle && <p className="auth-panel-subtitle">{subtitle}</p>}
          </div>
          {children}
          {footer}
        </div>
      </div>
    </div>
  </div>
);

const Register = () => {
  const { register: authRegister, isRegistering } = useAuth();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');
  const submitRegistration = ({ firstName, lastName, email, phone, password: userPassword }) => {
    authRegister({
      name: `${firstName} ${lastName}`.trim(),
      email,
      phone,
      password: userPassword,
    });
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="Set up your profile once and keep orders, wallet, and checkout details organized."
      eyebrow="New Account"
      footer={(
        <p className="auth-panel-footer">
          Already have an account?{' '}
          <Link to="/login" className="auth-panel-link">Sign in</Link>
        </p>
      )}
    >
      <form onSubmit={handleSubmit(submitRegistration)} className="auth-form">
        <div className="auth-form-grid">
          <Input
            label="First Name"
            required
            error={errors.firstName?.message}
            {...register('firstName', { required: 'Required' })}
          />
          <Input
            label="Last Name"
            required
            error={errors.lastName?.message}
            {...register('lastName', { required: 'Required' })}
          />
        </div>
        <Input
          label="Email"
          type="email"
          required
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email', { required: 'Email is required' })}
        />
        <Input
          label="Phone Number"
          type="tel"
          required
          placeholder="+20 10 1234 5678"
          error={errors.phone?.message}
          {...register('phone', {
            required: 'Phone number is required',
            minLength: { value: 8, message: 'Enter a valid phone number' },
          })}
        />
        <Input
          label="Password"
          type="password"
          required
          placeholder="Min 6 characters"
          error={errors.password?.message}
          {...register('password', {
            required: 'Required',
            minLength: { value: 6, message: 'Min 6 characters' },
          })}
        />
        <Input
          label="Confirm Password"
          type="password"
          required
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', {
            required: 'Required',
            validate: (v) => v === password || 'Passwords do not match',
          })}
        />
        <Button type="submit" variant="primary" size="lg" fullWidth loading={isRegistering} className="auth-submit-btn">
          Create Account
        </Button>
      </form>
    </AuthLayout>
  );
};

export default Register;
