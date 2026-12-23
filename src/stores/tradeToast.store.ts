import { create } from "zustand";

type ToastType = "buy" | "sell" | "error";

interface TradeToast {
  id: string;
  type: ToastType;
  message: string;
}

interface TradeToastStore {
  toasts: TradeToast[];
  showToast: (type: ToastType, message: string) => void;
  removeToast: (id: string) => void;
}

export const useTradeToastStore = create<TradeToastStore>((set) => ({
  toasts: [],

  showToast: (type, message) =>
    set((state) => ({
      toasts: [...state.toasts, { id: crypto.randomUUID(), type, message }],
    })),

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
}));
