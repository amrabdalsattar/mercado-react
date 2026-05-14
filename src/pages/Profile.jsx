import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { getMe, updateMe, topUpWallet } from '../api/auth';
import { useAuthStore } from '../store';
import { formatCurrency } from '../utils/formatCurrency';
import { getErrorMessage } from '../utils/errorHandler';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { getEntity } from '../utils/apiResponse';

const ProfileSkeleton = () => (
  <div className="profile-page animate-pulse">
    <div className="skeleton h-56 rounded-[var(--radius-lg)]" />
    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
      <div className="skeleton h-[420px] rounded-[var(--radius-lg)]" />
      <div className="space-y-6">
        <div className="skeleton h-48 rounded-[var(--radius-lg)]" />
        <div className="skeleton h-56 rounded-[var(--radius-lg)]" />
      </div>
    </div>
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

  const user = getEntity(data, 'user');
  const displayName = `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim() || user?.name || 'Mercado User';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'MU';
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Recently joined';

  const { register, handleSubmit, formState: { errors } } = useForm({
    values: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateMe,
    onSuccess: (d) => {
      updateUser(getEntity(d, 'user') ?? d);
      queryClient.invalidateQueries({ queryKey: ['me'] });
      toast.success('Profile updated!');
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const topUpMutation = useMutation({
    mutationFn: topUpWallet,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      toast.success(`Wallet topped up!`);
      setTopUpOpen(false);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });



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
      <div className="profile-page">
        <section className="profile-hero">
          <div className="profile-hero-copy">
            <span className="profile-eyebrow">Account Center</span>
            <h1 className="profile-title">Your profile, wallet, and checkout details in one place.</h1>
            <p className="profile-subtitle">
              Keep your account ready for faster orders, wallet top-ups, and smoother shopping across every visit.
            </p>
            <div className="profile-hero-stats">
              <div className="profile-stat-chip">
                <strong>{memberSince}</strong>
                <span>Member since</span>
              </div>
            </div>
          </div>

          <div className="profile-identity-card">
            <div className="profile-avatar-wrap">
              <div className="profile-avatar">
                {user?.avatar
                  ? <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  : initials}
              </div>
            </div>

            <div className="profile-identity-copy">
              <p className="profile-name">{displayName}</p>
              <p className="profile-email">{user?.email}</p>
              <div className="profile-badge-row">
                {user?.phone && <span className="profile-contact-badge">{user.phone}</span>}
              </div>
            </div>
          </div>
        </section>

        <div className="profile-content-grid">
          <section className="profile-main-card">
            <div className="profile-section-head">
              <div>
                <p className="profile-section-eyebrow">Profile Details</p>
                <h2 className="profile-section-title">Edit personal information</h2>
              </div>
              <p className="profile-section-note">Changes are applied to your account profile immediately.</p>
            </div>

            <form onSubmit={handleSubmit((d) => updateMutation.mutate(d))} className="profile-form">
              <div className="profile-form-grid">
                <Input label="First Name" required error={errors.firstName?.message} {...register('firstName', { required: 'Required' })} />
                <Input label="Last Name" required error={errors.lastName?.message} {...register('lastName', { required: 'Required' })} />
              </div>
              <div className="profile-form-grid">
                <Input label="Email" type="email" required error={errors.email?.message} {...register('email', { required: 'Required' })} />
                <Input label="Phone Number" type="tel" error={errors.phone?.message} {...register('phone')} />
              </div>
              <div className="profile-form-actions">
                <Button type="submit" variant="primary" size="md" loading={updateMutation.isPending} className="profile-save-btn">
                  Save Changes
                </Button>
                <span className="profile-form-caption">Keep your contact details current for checkout and support updates.</span>
              </div>
            </form>
          </section>

          <aside className="profile-side-column">
            <section className="profile-wallet-card">
              <div className="profile-wallet-glow" />
              <p className="profile-section-eyebrow">Wallet Balance</p>
              <h2 className="profile-wallet-balance">{formatCurrency(user?.walletBalance ?? 0)}</h2>
              <p className="profile-wallet-copy">
                Add funds for quicker payments and a smoother checkout experience.
              </p>
              <Button variant="primary" size="md" fullWidth onClick={() => setTopUpOpen(true)} className="profile-wallet-btn">
                Top Up Wallet
              </Button>
            </section>

            <section className="profile-summary-card">
              <p className="profile-section-eyebrow">Account Snapshot</p>
              <div className="profile-summary-row">
                <span>Status</span>
                <strong>Active</strong>
              </div>
              <div className="profile-summary-row">
                <span>Primary Email</span>
                <strong>{user?.email ?? 'Not set'}</strong>
              </div>
              <div className="profile-summary-row">
                <span>Phone</span>
                <strong>{user?.phone ?? 'Add a phone number'}</strong>
              </div>

            </section>
          </aside>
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
