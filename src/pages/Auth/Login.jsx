import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const AuthLayout = ({ title, subtitle, eyebrow, children, footer }) => (
  <div className="auth-shell">
    <div className="auth-grid">
      <aside className="auth-showcase">
        <Link to="/" className="auth-brand">
          Mercado
        </Link>
        <span className="auth-eyebrow">{eyebrow}</span>
        <h1 className="auth-hero-title">Move faster from browse to checkout.</h1>
        <p className="auth-hero-copy">
          Save your cart, track every order, and keep your favorite picks in one polished shopping flow.
        </p>

        <div className="auth-highlight-card">
          <div className="auth-highlight-value">24h</div>
          <p className="auth-highlight-label">Faster support, easier reorders, and account-based tracking built in.</p>
        </div>

        <div className="auth-benefits">
          <div className="auth-benefit-item">
            <span className="auth-benefit-dot" />
            <span>Secure account access with persistent cart sync.</span>
          </div>
          <div className="auth-benefit-item">
            <span className="auth-benefit-dot" />
            <span>Clean order history, wallet balance, and seller tools.</span>
          </div>
          <div className="auth-benefit-item">
            <span className="auth-benefit-dot" />
            <span>Designed for quick mobile and desktop shopping sessions.</span>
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

const Login = () => {
  const { login, isLoggingIn } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue shopping, manage orders, and access your saved cart."
      eyebrow="Customer Access"
      footer={(
        <p className="auth-panel-footer">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="auth-panel-link">Register</Link>
        </p>
      )}
    >
      <form onSubmit={handleSubmit(login)} className="auth-form">
        <Input
          label="Email"
          type="email"
          required
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email', { required: 'Email is required' })}
        />
        <Input
          label="Password"
          type="password"
          required
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
        />
        <div className="auth-form-meta">
          <span className="auth-form-hint">Use the same email you registered with.</span>
          <Link to="/forgot-password" className="auth-panel-link">Forgot password?</Link>
        </div>
        <Button type="submit" variant="primary" size="lg" fullWidth loading={isLoggingIn} className="auth-submit-btn">
          Sign In
        </Button>
      </form>
    </AuthLayout>
  );
};

export default Login;
