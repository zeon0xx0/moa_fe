import { create } from 'zustand';
import api from '../apis/axiosInstance';
import { useAuthStore } from './authStore';

const API_FAVORITES_URL = '/api/v1/favorites';

export const useLikeStore = create((set, get) => ({
  likedItems: {},

  // 초기 찜 목록 로드 (이전 대화에서 이미 정리한 부분)
  fetchInitialLikes: async () => {
    const { jwtToken, isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated || !jwtToken) {
      set({ likedItems: {} });
      return;
    }

    try {
      const res = await api.get(API_FAVORITES_URL);

      const list = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
          ? res.data.data
          : [];

      const map = {};
      list.forEach(item => {
        if (item?.plcyNo) {
          map[item.plcyNo] = item; // 정책 객체 저장
        }
      });

      set({ likedItems: map });
    } catch (e) {
      console.error('찜 목록 로드 실패', e);
    }
  },

  toggleLike: async plcyNo => {
    const { jwtToken, isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated || !jwtToken) {
      console.error('찜 기능을 사용하려면 로그인해야 합니다.');
      return;
    }

    const likedItems = get().likedItems;
    const isCurrentlyLiked = !!likedItems[plcyNo];
    const actionType = isCurrentlyLiked ? 'DELETE' : 'POST';

    try {
      await api({
        url: API_FAVORITES_URL,
        method: actionType,
        data: { plcyNo },
      });

      // 🔥 여기 중요: 서버 기준으로 다시 동기화
      await get().fetchInitialLikes();
    } catch (error) {
      console.error('❌ 찜 토글 실패', error);
    }
  },
}));
