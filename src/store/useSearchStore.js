import { create } from 'zustand';
import { getAllWelfare } from '../apis/welfareApi';

const useSearchStore = create((set, get) => ({
  // 검색 UI
  isSearching: false,
  openSearch: () => set({ isSearching: true }),
  closeSearch: () => set({ isSearching: false }),

  // 검색 조건
  keyword: '',
  region: '',

  setKeyword: keyword => set({ keyword }),
  setRegion: region => set({ region }),

  searchResult: {
    content: [],
    totalPages: 0,
  },

  isLoading: false,
  error: null,

  resetSearch: () =>
    set({
      keyword: '',
      region: '',
      searchResult: {
        content: [],
        totalPages: 0,
      },
    }),

  // 검색 실행
  fetchSearchResult: async () => {
    const { keyword, region } = get();

    // 검색 조건 없으면 결과 초기화
    if (!keyword.trim() && !region) {
      set({
        searchResult: {
          content: [],
          totalPages: 0,
        },
      });
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const data = await getAllWelfare({
        title: keyword.trim().replace(/\s+/g, ','),
        region,
      });

      set({
        searchResult: {
          content: data?.content ?? [],
          totalPages: data?.totalPages ?? 1,
        },
        isLoading: false,
      });
    } catch (e) {
      console.error('[SearchStore] 검색 실패:', e);
      set({
        error: e,
        isLoading: false,
        searchResult: {
          content: [],
          totalPages: 0,
        },
      });
    }
  },
}));

export default useSearchStore;
