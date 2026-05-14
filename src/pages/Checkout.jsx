import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { placeOrder, payWithCard, payWithWallet } from '../api/orders';
import { getMe } from '../api/auth';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/formatCurrency';
import { getErrorMessage } from '../utils/errorHandler';
import { PAYMENT_METHODS } from '../constants';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { getEntity, unwrapApiPayload } from '../utils/apiResponse';

const STEPS = ['Address', 'Payment', 'Confirm'];

const Checkout = () => {
  const [step, setStep] = useState(0);
  const [orderId, setOrderId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const navigate = useNavigate();
  const { items, subtotal, discount } = useCart();

  const { data: meData } = useQuery({ queryKey: ['me'], queryFn: getMe });
  const me = getEntity(meData, 'user');
  const walletBalance = me?.walletBalance ?? 0;
  const total = subtotal - (discount ?? 0);

  const addressForm = useForm();
  const cardForm = useForm();

  const orderMutation = useMutation({
    mutationFn: placeOrder,
    onSuccess: (data) => {
      const order = getEntity(data, 'order') ?? unwrapApiPayload(data);
      setOrderId(order?._id);
      setStep(1);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const payCardMutation = useMutation({
    mutationFn: payWithCard,
    onSuccess: () => { toast.success('Payment successful! 🎉'); navigate('/orders'); },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const payWalletMutation = useMutation({
    mutationFn: payWithWallet,
    onSuccess: () => { toast.success('Paid with wallet! 🎉'); navigate('/orders'); },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const handleAddress = addressForm.handleSubmit((data) => {
    orderMutation.mutate({ shippingAddress: data, paymentMethod });
  });

  const handlePayment = cardForm.handleSubmit((cardData) => {
    if (paymentMethod === 'wallet') {
      payWalletMutation.mutate({ orderId });
    } else {
      payCardMutation.mutate({ orderId, ...cardData });
    }
  });

  return (
    <PageWrapper title="Checkout">
      <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-display)' }}>Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={[
              'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors',
              i <= step ? 'bg-[var(--color-brand)] text-white' : 'bg-[var(--color-border)] text-[var(--color-text-muted)]',
            ].join(' ')}>{i + 1}</div>
            <span className={`ml-2 text-sm font-medium ${i <= step ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className={`mx-4 flex-1 h-0.5 w-12 ${i < step ? 'bg-[var(--color-brand)]' : 'bg-[var(--color-border)]'}`} />}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Form */}
        <div className="flex-1 bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">

          {/* Step 0: Address */}
          {step === 0 && (
            <form onSubmit={handleAddress} className="space-y-4">
              <h2 className="font-bold text-lg mb-4">Shipping Address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="First Name" required {...addressForm.register('firstName', { required: true })} />
                <Input label="Last Name"  required {...addressForm.register('lastName',  { required: true })} />
              </div>
              <Input label="Street Address" required {...addressForm.register('street', { required: true })} />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="City"    required {...addressForm.register('city',    { required: true })} />
                <Input label="ZIP Code" required {...addressForm.register('zip',    { required: true })} />
              </div>
              <Input label="Country" required {...addressForm.register('country', { required: true })} />
              <div className="pt-2">
                <h3 className="font-medium text-sm mb-3">Payment Method</h3>
                <div className="flex gap-3">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setPaymentMethod(m.value)}
                      className={[
                        'flex-1 py-3 rounded-[var(--radius-md)] border text-sm font-medium transition-all',
                        paymentMethod === m.value
                          ? 'border-[var(--color-brand)] bg-[var(--color-brand-light)] text-[var(--color-brand)]'
                          : 'border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]',
                      ].join(' ')}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
              <Button type="submit" variant="primary" size="lg" fullWidth loading={orderMutation.isPending}>
                Continue to Payment
              </Button>
            </form>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <form onSubmit={handlePayment} className="space-y-4">
              <h2 className="font-bold text-lg mb-4">Payment</h2>
              {paymentMethod === 'wallet' ? (
                <div className="p-4 rounded-[var(--radius-md)] bg-[var(--color-brand-light)] border border-[var(--color-brand)]/20">
                  <p className="text-sm font-medium">Wallet Balance: <span className="text-[var(--color-brand)] font-bold">{formatCurrency(walletBalance)}</span></p>
                  {walletBalance < total && (
                    <p className="text-xs text-[var(--color-error)] mt-1">Insufficient balance. Please top up or use a card.</p>
                  )}
                </div>
              ) : (
                <>
                  <Input label="Card Number" placeholder="1234 5678 9012 3456" required {...cardForm.register('cardNumber', { required: true })} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Expiry" placeholder="MM/YY" required {...cardForm.register('expiry', { required: true })} />
                    <Input label="CVV" placeholder="123" required {...cardForm.register('cvv', { required: true })} />
                  </div>
                  <Input label="Name on Card" required {...cardForm.register('cardName', { required: true })} />
                </>
              )}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={payCardMutation.isPending || payWalletMutation.isPending}
                disabled={paymentMethod === 'wallet' && walletBalance < total}
              >
                Pay {formatCurrency(total)}
              </Button>
              <Button type="button" variant="secondary" size="md" fullWidth onClick={() => setStep(0)}>
                ← Back
              </Button>
            </form>
          )}
        </div>

        {/* Order summary */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6 sticky top-24">
            <h2 className="font-bold text-lg mb-4" style={{ fontFamily: 'var(--font-display)' }}>Summary</h2>
            <div className="space-y-2 mb-4 max-h-52 overflow-y-auto">
              {items.map((item) => (
                <div key={item._id ?? item.productId} className="flex justify-between text-sm">
                  <span className="truncate text-[var(--color-text-muted)] max-w-[160px]">
                    {item.product?.name ?? item.name} × {item.quantity}
                  </span>
                  <span className="font-medium flex-shrink-0 ml-2">
                    {formatCurrency((item.product?.price ?? item.price ?? 0) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--color-border)] pt-3 space-y-1">
              <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
                <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-[var(--color-success)]">
                  <span>Discount</span><span>-{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base pt-1">
                <span>Total</span>
                <span className="text-[var(--color-brand)]">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Checkout;
