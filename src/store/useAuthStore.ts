import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type User = {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
};

export type PosterRecord = {
  id: string;
  imageUrl: string;
  createdAt: number;
  promptData: any;
};

type AuthState = {
  user: User | null;
  posters: PosterRecord[];
  login: (email: string) => void;
  logout: () => void;
  addPoster: (poster: PosterRecord) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      posters: [],
      login: (email: string) => {
        const fakeUser: User = {
          id: `usr_${Date.now()}`,
          email,
          full_name: email.split('@')[0] || 'User',
          avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
        };
        set({ user: fakeUser });
      },
      logout: () => {
        set({ user: null });
      },
      addPoster: (poster: PosterRecord) => {
        set((state) => ({ posters: [poster, ...state.posters] }));
      }
    }),
    {
      name: 'auth-storage', // name of item in the storage (must be unique)
    }
  )
);
