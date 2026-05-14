import { useEffect } from 'react';
import AppRouter from './router/AppRouter';
import { useAuthStore } from './store';
import { tokenManager } from './utils/tokenManager';
import * as authAPI from './api/auth';

/**
 * App bootstraps by attempting a silent token refresh.
 * This re-authenticates users who have a valid HttpOnly refresh-token cookie.
 * The `mercado:logout` event is emitted by the Axios interceptor on hard failures.
 */
const App = () => {
  const { setUser, logout, setLoading } = useAuthStore();

  useEffect(() => {
    // Listen for interceptor-triggered logout events
    const handleForcedLogout = () => logout();
    window.addEventListener('mercado:logout', handleForcedLogout);

    // Attempt silent token refresh on boot
    const bootstrap = async () => {
      try {
        const data = await authAPI.refresh();
        if (data?.accessToken && data?.user) {
          setUser(data.user, data.accessToken);
        } else {
          setLoading(false);
        }
      } catch {
        // No valid session — guest mode
        setLoading(false);
      }
    };

    bootstrap();

    return () => window.removeEventListener('mercado:logout', handleForcedLogout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <AppRouter />;
};

export default App;
