import { fetchTopBannersApi } from '../apis/bannerApi';
import { create } from 'zustand';

const CACHE_DURATION = 24 * 60 * 60 * 1000;

export const useBannerStore = create((set, get) => ({
  banners: [],
  lastFetchedAt: null,

  fetchBanners: async () => {
    const { banners, lastFetchedAt } = get();
    const now = Date.now();

    if (banners.length > 0 && lastFetchedAt && now - lastFetchedAt < CACHE_DURATION) {
      return;
    }

    try {
      const fetched = await fetchTopBannersApi();
      set({
        banners: fetched,
        lastFetchedAt: now,
      });
    } catch (e) {
      console.error('배너 로드 실패: ', e);
    }
  },
}));
