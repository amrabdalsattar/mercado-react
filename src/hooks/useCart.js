import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useCartStore } from '../store';
import * as cartAPI from '../api/cart';
import { getErrorMessage } from '../utils/errorHandler';

export const useCart = () => {
  const queryClient = useQueryClient();
  const { setCart, optimisticAdd, optimisticRemove, optimisticUpdate, items, subtotal, discount, coupon, itemCount } = useCartStore();

  /* ── Fetch cart ─────────────────────────────────────────── */
  const { isLoading, isError } = useQuery({
    queryKey: ['cart'],
    queryFn: async () => {
      const data = await cartAPI.getCart();
      setCart(data);
      return data;
    },
    staleTime: 1000 * 30,
  });

  /* ── Add to cart ────────────────────────────────────────── */
  const addMutation = useMutation({
    mutationFn: cartAPI.addToCart,
    onMutate: ({ productId, quantity, product }) => {
      if (product) optimisticAdd(product, quantity);
    },
    onSuccess: (data) => {
      setCart(data);
      toast.success('Added to cart!');
    },
    onError: (err) => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.error(getErrorMessage(err));
    },
  });

  /* ── Update quantity ────────────────────────────────────── */
  const updateMutation = useMutation({
    mutationFn: cartAPI.updateCart,
    onMutate: ({ productId, quantity }) => optimisticUpdate(productId, quantity),
    onSuccess: (data) => setCart(data),
    onError: (err) => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.error(getErrorMessage(err));
    },
  });

  /* ── Remove item ────────────────────────────────────────── */
  const removeMutation = useMutation({
    mutationFn: cartAPI.removeFromCart,
    onMutate: (id) => optimisticRemove(id),
    onSuccess: (data) => setCart(data),
    onError: (err) => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.error(getErrorMessage(err));
    },
  });

  /* ── Apply coupon ───────────────────────────────────────── */
  const couponMutation = useMutation({
    mutationFn: cartAPI.applyCoupon,
    onSuccess: (data) => {
      setCart(data);
      toast.success('Promo code applied!');
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  return {
    items,
    subtotal,
    discount,
    coupon,
    itemCount,
    isLoading,
    isError,
    addToCart:    (payload) => addMutation.mutate(payload),
    isAdding:     addMutation.isPending,
    updateItem:   (payload) => updateMutation.mutate(payload),
    removeItem:   (id)      => removeMutation.mutate(id),
    applyCoupon:  (payload) => couponMutation.mutate(payload),
    isApplying:   couponMutation.isPending,
  };
};
