import { useEffect } from 'react';
import AppRouter from './router/AppRouter';
import { useAuthStore } from './store';
import * as authAPI from './api/auth';
import { unwrapApiPayload } from './utils/apiResponse';

const App = () => {
  const { setUser, logout, setLoading } = useAuthStore();

  useEffect(() => {
    const handleForcedLogout = () => logout();
    window.addEventListener('mercado:logout', handleForcedLogout);

    const bootstrap = async () => {
      try {
        const data = await authAPI.refresh();
        const payload = unwrapApiPayload(data);
        if (payload?.accessToken && payload?.user) {
          setUser(payload.user, payload.accessToken);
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
