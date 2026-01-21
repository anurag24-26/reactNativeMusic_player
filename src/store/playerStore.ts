import { create } from 'zustand';

interface Song {
  id: string;
  name: string;
  downloadUrl: { quality: string; link: string }[];
  image: { quality: string; link: string }[];
}

interface PlayerState {
  current?: Song;
  queue: Song[];
  setSong: (song: Song) => void;
  addToQueue: (song: Song) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  queue: [],
  setSong: (song) => set({ current: song }),
  addToQueue: (song) =>
    set((state) => ({ queue: [...state.queue, song] })),
}));