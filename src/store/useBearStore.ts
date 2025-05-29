import { create } from "zustand";

interface Bear {
  id: number;
  name: string;
}

interface BearState {
  blackBears: number;
  polarBears: number;
  pandaBears: number;
  bears: Bear[];

  computed: {
    totalBears: number;
  };

  increaseBlackBears: (by: number) => void;
  increasePolarBears: (by: number) => void;
  increasePandaBears: (by: number) => void;

  doNothing: () => void;
}

export const useBearStore = create<BearState>()((set, get) => ({
  blackBears: 0,
  polarBears: 0,
  pandaBears: 0,
  bears: [{ id: 1, name: "Black Bear" }],

  computed: {
    get totalBears() {
      return get().blackBears + get().polarBears + get().pandaBears;
    },
  },

  // doNothing: () => set((state) => (state)),
  doNothing: () => set((state) => ({ bears: [...state.bears] })),
  // doNothing: () => set((state) => ({ blackBears: state.blackBears })),

  increaseBlackBears: (by) =>
    set((state) => ({ blackBears: state.blackBears + by })),
  increasePolarBears: (by) =>
    set((state) => ({ polarBears: state.polarBears + by })),
  increasePandaBears: (by) =>
    set((state) => ({ pandaBears: state.pandaBears + by })),
}));
