import { create } from "zustand";
import axios from "axios";

interface User {
  id: number;
  username: string;
  email: string;
  token: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,

  login: async (username: string, password: string) => {
    try {
      set({ loading: true });
      const res = await axios.post("https://dummyjson.com/auth/login", {
        username,
        password,
      });
      set({ user: { ...res.data, token: res.data.token }, loading: false });
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  logout: () => {
    set({ user: null });
  },
}));
