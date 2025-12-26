// import { create } from 'zustand';
// export const useAuthStore = create(set => ({
//   jwtToken: null,
//   isAuthenticated: false,

//   user: {
//     age: null,

//     // region은 문자열로 저장해야 OnboardingFlow와 1:1 매칭됨
//     region: null,

//     type: null,
//     maritalStatus: null,
//     major: null,
//     job: null,
//     school: null,
//     sbiz: null,

//     interest: [],

//     // incomeCondition은 updateUser에서 자동 조립됨
//     earnYN: null,
//     earnMin: null,
//     earnMax: null,
//   },

//   setJwtToken: token => set({ jwtToken: token, isAuthenticated: true }),
//   clearJwtToken: () => set({ jwtToken: null, user: null, isAuthenticated: false }),

//   setUser: user => set({ user, isAuthenticated: true }),

//   updateUser: fields =>
//     set(state => ({
//       user: { ...state.user, ...fields },
//     })),

//   updateIncome: income =>
//     set(state => ({
//       user: { ...state.user, ...income },
//     })),
// }));

// //zustand로 변경
// import { create } from 'zustand';

// const TOKEN_KEY = 'jwtToken';

// const initialUser = null;

// const storedToken = localStorage.getItem(TOKEN_KEY);

// export const useAuthStore = create(set => ({
//   /* ================= 인증 상태 ================= */
//   jwtToken: storedToken,
//   isAuthenticated: !!storedToken,
//   guestMode: false,

//   /* ================= 유저 상태 ================= */
//   // user === null  → 온보딩 미완
//   // user !== null  → 온보딩 완료
//   user: initialUser,

//   // 온보딩 모달 UI 제어
//   showOnboarding: false,

//   /* ================= 로그인 ================= */
//   setJwtToken: token => {
//     localStorage.setItem(TOKEN_KEY, token);
//     set({
//       jwtToken: token,
//       isAuthenticated: true,
//       guestMode: false,
//     });
//   },

//   /* ================= 신규 유저 ================= */
//   requireOnboarding: () => {
//     set({
//       user: null,
//       showOnboarding: true,
//     });
//   },

//   /* ================= 온보딩 완료 ================= */
//   completeOnboarding: userProfile => {
//     set({
//       user: userProfile,
//       showOnboarding: false,
//     });
//   },

//   /* ================= 둘러보기 ================= */
//   enterGuestMode: () => {
//     localStorage.removeItem(TOKEN_KEY);
//     set({
//       jwtToken: null,
//       isAuthenticated: false,
//       guestMode: true,
//       user: initialUser,
//       showOnboarding: false,
//     });
//   },

//   /* ================= 로그아웃 ================= */
//   clearJwtToken: () => {
//     localStorage.removeItem(TOKEN_KEY);
//     set({
//       jwtToken: null,
//       isAuthenticated: false,
//       guestMode: false,
//       user: initialUser,
//       showOnboarding: false,
//     });
//   },
// }));

//둘러보기 수정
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
