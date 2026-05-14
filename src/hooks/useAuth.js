import { useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store';
import * as authAPI from '../api/auth';
import { tokenManager } from '../utils/tokenManager';
import { getErrorMessage } from '../utils/errorHandler';
import { unwrapApiPayload } from '../utils/apiResponse';

export const useAuth = () => {
  const { user, isAuthenticated, isLoading, setUser, logout: storeLogout, updateUser } = useAuthStore();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  /* ── Login ──────────────────────────────────────────────── */
  const loginMutation = useMutation({
    mutationFn: authAPI.login,
    onSuccess: (data) => {
      const payload = unwrapApiPayload(data);
      setUser(payload.user, payload.accessToken);
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success(`Welcome back, ${payload.user?.firstName || payload.user?.name || 'there'}!`);
      navigate('/');
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  /* ── Register ───────────────────────────────────────────── */
  const registerMutation = useMutation({
    mutationFn: authAPI.register,
    onSuccess: () => {
      toast.success('Account created! Please check your email to verify.');
      navigate('/login');
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  /* ── Logout ─────────────────────────────────────────────── */
  const logout = useCallback(async () => {
    try { await authAPI.logout(); } catch { /* ignore */ }
    storeLogout();
    tokenManager.clear();
    queryClient.clear();
    navigate('/login');
    toast.success('Logged out successfully.');
  }, [storeLogout, queryClient, navigate]);

  /* ── Forgot / Reset ──────────────────────────────────────── */
  const forgotMutation = useMutation({
    mutationFn: authAPI.forgotPassword,
    onSuccess: () => toast.success('Reset link sent — check your email.'),
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const resetMutation = useMutation({
    mutationFn: authAPI.resetPassword,
    onSuccess: () => {
      toast.success('Password updated! Please log in.');
      navigate('/login');
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  return {
    user,
    isAuthenticated,
    isLoading,
    updateUser,
    login:         loginMutation.mutate,
    isLoggingIn:   loginMutation.isPending,
    register:      registerMutation.mutate,
    isRegistering: registerMutation.isPending,
    logout,
    forgotPassword:    forgotMutation.mutate,
    isSendingReset:    forgotMutation.isPending,
    resetPassword:     resetMutation.mutate,
    isResettingPassword: resetMutation.isPending,
  };
};
