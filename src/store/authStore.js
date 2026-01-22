import { create } from 'zustand';

const TOKEN_KEY = 'jwtToken';

export const useAuthStore = create(set => ({
  /* ================= 인증 상태 ================= */
  jwtToken: localStorage.getItem(TOKEN_KEY),
  isAuthenticated: !!localStorage.getItem(TOKEN_KEY),
  guestMode: false,

  /* ================= 유저 상태 ================= */
  // null이면 → 온보딩 미완
  user: null,
  showOnboarding: false,

  /* ================= 유저 정보 업데이트 ================= */
  updateUser: fields =>
    set(state => ({
      user: {
        ...(state.user ?? {}),
        ...fields,
      },
    })),

  updateIncome: income =>
    set(state => ({
      user: {
        ...(state.user ?? {}),
        ...income,
      },
    })),

  /* ================= 로그인 ================= */
  setJwtToken: token => {
    localStorage.setItem(TOKEN_KEY, token);
    set({
      jwtToken: token,
      isAuthenticated: true,
      guestMode: false,
      showOnboarding: true,
    });
  },

  /* ================= 온보딩 완료 ================= */
  completeOnboarding: userProfile => {
    set({
      user: userProfile,
      showOnboarding: false,
    });
  },

  /* ================= 둘러보기 ================= */
  enterGuestMode: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({
      jwtToken: null,
      isAuthenticated: false,
      guestMode: true,
      user: null,
      showOnboarding: false,
    });
  },

  /* ================= 로그아웃 ================= */
  clearJwtToken: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({
      jwtToken: null,
      isAuthenticated: false,
      guestMode: false,
      user: null,
      showOnboarding: false,
    });
  },
}));
