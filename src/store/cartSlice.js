import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  items: [],
  subtotal: 0,
  discount: 0,
  coupon: null,
  isOpen: false,         // controls CartDrawer visibility
  itemCount: 0,

  /** Replace entire cart from API response */
  setCart: (cartData) => {
    const normalizedCart = cartData?.data ?? cartData;
    const items = normalizedCart?.items ?? [];
    set({
      items,
      subtotal: normalizedCart?.subtotal ?? 0,
      discount: normalizedCart?.discount ?? 0,
      coupon: normalizedCart?.coupon ?? null,
      itemCount: items.reduce((sum, i) => sum + (i.quantity ?? 1), 0),
    });
  },

  /** Optimistic add — adds or increments quantity locally */
  optimisticAdd: (product, quantity = 1) => {
    const items = get().items;
    const existing = items.find((i) => i.product?._id === product._id || i.productId === product._id);
    let newItems;
    if (existing) {
      newItems = items.map((i) =>
        (i.product?._id === product._id || i.productId === product._id)
          ? { ...i, quantity: (i.quantity ?? 1) + quantity }
          : i
      );
    } else {
      newItems = [...items, { product, productId: product._id, quantity }];
    }
    set({
      items: newItems,
      itemCount: newItems.reduce((sum, i) => sum + (i.quantity ?? 1), 0),
    });
  },

  /** Optimistic remove */
  optimisticRemove: (itemId) => {
    const newItems = get().items.filter((i) => i._id !== itemId && i.productId !== itemId);
    set({ items: newItems, itemCount: newItems.reduce((sum, i) => sum + (i.quantity ?? 1), 0) });
  },

  /** Optimistic quantity update */
  optimisticUpdate: (productId, quantity) => {
    const newItems = get().items.map((i) =>
      (i.product?._id === productId || i.productId === productId)
        ? { ...i, quantity }
        : i
    );
    set({ items: newItems, itemCount: newItems.reduce((sum, i) => sum + (i.quantity ?? 1), 0) });
  },

  openDrawer:  () => set({ isOpen: true }),
  closeDrawer: () => set({ isOpen: false }),
  toggleDrawer:() => set((s) => ({ isOpen: !s.isOpen })),

  clearCart: () => set({ items: [], subtotal: 0, discount: 0, coupon: null, itemCount: 0 }),
}));

export default useCartStore;
