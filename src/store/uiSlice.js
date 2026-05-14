import { create } from 'zustand';

const useUIStore = create((set) => ({
  /** Global full-page loader (e.g. during auth check) */
  globalLoading: false,
  setGlobalLoading: (v) => set({ globalLoading: v }),

  /** Active modal id, e.g. 'confirm-delete', 'top-up-wallet' */
  activeModal: null,
  modalProps: {},
  openModal:  (id, props = {}) => set({ activeModal: id, modalProps: props }),
  closeModal: () => set({ activeModal: null, modalProps: {} }),
}));

export default useUIStore;
