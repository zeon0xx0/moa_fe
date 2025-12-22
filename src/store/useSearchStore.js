import { create } from 'zustand';
const useSearchStore = create(set => ({
  // 🔎 검색창 오버레이 상태
  isSearching: false,
  openSearch: () => set({ isSearching: true }),
  closeSearch: () => set({ isSearching: false }),

  // 🔥 검색어 상태 추가
  keyword: '',

  // 검색어 변경 함수
  setKeyword: value => set({ keyword: value }),

  // 검색어 초기화 (필요할 때만 사용)
  resetKeyword: () => set({ keyword: '' }),
}));

export default useSearchStore;
