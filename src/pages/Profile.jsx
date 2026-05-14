import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { getMe, updateMe, updateAvatar, topUpWallet } from '../api/auth';
import { useAuthStore } from '../store';
import { formatCurrency } from '../utils/formatCurrency';
import { getErrorMessage } from '../utils/errorHandler';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Spinner from '../components/ui/Spinner';

const ProfileSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="flex items-center gap-4">
      <div className="skeleton w-20 h-20 rounded-full" />
      <div className="space-y-2 flex-1">
        <div className="skeleton h-5 w-40 rounded" />
        <div className="skeleton h-3 w-52 rounded" />
      </div>
    </div>
    <div className="skeleton h-40 rounded-[var(--radius-lg)]" />
  </div>
);

const Profile = () => {
  const [topUpOpen, setTopUpOpen] = useState(false);
  const { updateUser } = useAuthStore();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  });

  const user = data?.user ?? data;

  const { register, handleSubmit, formState: { errors } } = useForm({
    values: { firstName: user?.firstName ?? '', lastName: user?.lastName ?? '', email: user?.email ?? '' },
  });

  const updateMutation = useMutation({
    mutationFn: updateMe,
    onSuccess: (d) => {
      updateUser(d.user ?? d);
      queryClient.invalidateQueries({ queryKey: ['me'] });
      toast.success('Profile updated!');
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const topUpMutation = useMutation({
    mutationFn: topUpWallet,
    onSuccess: (d) => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      toast.success(`Wallet topped up!`);
      setTopUpOpen(false);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const onAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append('avatar', file);
    try {
      await updateAvatar(form);
      queryClient.invalidateQueries({ queryKey: ['me'] });
      toast.success('Avatar updated!');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (isLoading) return <PageWrapper title="Profile"><ProfileSkeleton /></PageWrapper>;

  if (isError) {
    return (
      <PageWrapper title="Profile">
        <p className="text-[var(--color-error)]">Failed to load profile.</p>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper title="My Profile">
      <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-display)' }}>My Profile</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Avatar + wallet */}
        <div className="space-y-4">
          <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6 text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full overflow-hidden bg-[var(--color-brand)] flex items-center justify-center text-white text-3xl font-bold mx-auto">
                {user?.avatar
                  ? <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  : (user?.firstName?.[0] ?? 'U')}
              </div>
              <label className="absolute bottom-0 right-0 w-7 h-7 bg-[var(--color-brand)] rounded-full flex items-center justify-center cursor-pointer hover:bg-[var(--color-brand-hover)] transition-colors">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3z" />
                </svg>
                <input type="file" accept="image/*" className="sr-only" onChange={onAvatarChange} />
              </label>
            </div>
            <p className="font-bold text-lg">{user?.firstName} {user?.lastName}</p>
            <p className="text-sm text-[var(--color-text-muted)]">{user?.email}</p>
            {user?.role && (
              <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-[var(--color-brand-light)] text-[var(--color-brand)] font-semibold capitalize">
                {user.role}
              </span>
            )}
          </div>

          {/* Wallet */}
          <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">
            <h2 className="font-bold mb-3">Wallet</h2>
            <p className="text-3xl font-black text-[var(--color-brand)] mb-4">
              {formatCurrency(user?.walletBalance ?? 0)}
            </p>
            <Button variant="primary" size="sm" fullWidth onClick={() => setTopUpOpen(true)}>
              Top Up
            </Button>
          </div>
        </div>

        {/* Edit form */}
        <div className="lg:col-span-2 bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">
          <h2 className="font-bold text-lg mb-5">Edit Profile</h2>
          <form onSubmit={handleSubmit((d) => updateMutation.mutate(d))} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="First Name" required error={errors.firstName?.message} {...register('firstName', { required: 'Required' })} />
              <Input label="Last Name"  required error={errors.lastName?.message}  {...register('lastName',  { required: 'Required' })} />
            </div>
            <Input label="Email" type="email" required error={errors.email?.message} {...register('email', { required: 'Required' })} />
            <div className="pt-2">
              <Button type="submit" variant="primary" size="md" loading={updateMutation.isPending}>
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Top-up modal */}
      <Modal isOpen={topUpOpen} onClose={() => setTopUpOpen(false)} title="Top Up Wallet">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const amount = parseFloat(e.target.amount.value);
            if (!amount || amount <= 0) return;
            topUpMutation.mutate({ amount });
          }}
          className="space-y-4"
        >
          <Input label="Amount (EGP)" name="amount" type="number" min="1" step="0.01" required placeholder="e.g. 500" />
          <Button type="submit" variant="primary" size="md" fullWidth loading={topUpMutation.isPending}>
            Add Funds
          </Button>
        </form>
      </Modal>
    </PageWrapper>
  );
};

export default Profile;
