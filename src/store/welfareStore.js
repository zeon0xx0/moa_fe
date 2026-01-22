import { create } from 'zustand';
import axios from 'axios';
import { getPolicyDetail, getAllViewCounts, getTopViewCounts } from '../apis/welfareApi';
import api from '../apis/axiosInstance';

const BASE_URL = api.defaults.baseURL;

const DEFAULT_SORT_KEY = 'frstRegDt_desc';
const DEADLINE_SORT_KEY = 'aplyYmd_asc';
const POPULAR_SORT_KEY = 'viewCntDiff_desc';

const initialFilterParams = {
  region: '',
  field: '',
  title: '',
  array: DEFAULT_SORT_KEY,
};

const initialPagination = {
  content: [],
  totalElements: 0,
  totalPages: 0,
  number: 0,
  size: 10,
};

export const useWelfareStore = create((set, get) => ({
  // ------------------------------------
  // 1. 상태 데이터 (State)
  // ------------------------------------
  filterParams: initialFilterParams,
  currentPage: 1,
  welfareData: initialPagination,
  policyDetail: null,
  loading: false,
  error: null,
  isInitialized: false,
  recommendation: [],
  recommendationVersion: 0,
  viewCounts: [],
  topViewCounts: null,

  // 필터 파라미터 업데이트
  setFilterParams: newParams => {
    set(state => ({
      filterParams: { ...state.filterParams, ...newParams },
      currentPage: 1, // 필터가 바뀌면 검색 결과 첫 페이지로 리셋
    }));
  },

  setCurrentPage: page => {
    set({ currentPage: page });
  },

  resetFilters: () =>
    set({
      filterParams: initialFilterParams,
      currentPage: 1,
    }),

  resetWelfareData: () =>
    set({
      welfareData: initialPagination,
    }),

  // 복지 목록 조회
  fetchPolicies: async (page, filters) => {
    // 백엔드 Pageable은 0부터 시작하므로 page - 1 처리
    const pageIdx = page > 0 ? page - 1 : 0;
    const pageSize = get().welfareData.size || 10;

    let query = `?page=${pageIdx}&size=${pageSize}`;

    if (filters.region) query += `&region=${filters.region}`;
    if (filters.field) query += `&lclsfNm=${filters.field}`; // 분야
    if (filters.title && filters.title.trim() !== '') {
      const formattedTitle = filters.title.trim().replace(/\s+/g, ',');
      query += `&title=${encodeURIComponent(formattedTitle)}`;
      console.log('>>> [Store] 생성된 title 쿼리:', `&title=${formattedTitle}`);
    }

    if (filters.array && filters.array !== DEFAULT_SORT_KEY) {
      if (filters.array === DEADLINE_SORT_KEY || filters.array === POPULAR_SORT_KEY) {
        query += `&sortBy=${filters.array}`;
      } else {
        query += `&sort=${filters.array}`;
      }
    }

    const url = BASE_URL + `/policy/all${query}`;
    console.log('📡 [Final API URL]:', url);

    try {
      set({ loading: true });
      console.log('📡 [API 호출]:', url);

      const res = await axios.get(url);
      console.log('🔥 [복지 API 첫 번째 객체]', res.data?.content?.[0]);
      console.log('🔥 [복지 API 첫 번째 keys]', Object.keys(res.data?.content?.[0] || {}));
      set({
        welfareData: res.data,
        loading: false,
      });
    } catch (e) {
      console.error('FetchPolicies API 실패:', e);
      set({
        welfareData: initialPagination,
        loading: false,
        error: e.message,
      });
    }
  },

  resetAll: () => {
    set({
      filterParams: initialFilterParams,
      currentPage: 1,
      welfareData: initialPagination,
    });
  },

  // ------------------------------------
  // 3. 추천 및 상세 정보 액션
  // ------------------------------------
  recommendationLoading: false,

  setRecommendationLoading: loading => set({ recommendationLoading: loading }),

  setRecommendation: data =>
    set({
      recommendation: data,
      recommendationLoading: false,
    }),

  resetRecommendation: () =>
    set(state => ({
      recommendation: [],
      recommendationVersion: state.recommendationVersion + 1,
    })),

  getRecommendation: () => {
    return get().recommendation || [];
  },

  fetchPolicyDetail: async plcyNo => {
    if (get().policyDetail?.plcyNo === plcyNo) return;
    set({ loading: true });
    try {
      const data = await getPolicyDetail(plcyNo);
      set({ policyDetail: data });
    } catch {
      set({ error: '상세 정보 로드 실패' });
    } finally {
      set({ loading: false });
    }
  },

  fetchContentDetail: async plcyNo => {
    if (get().policyDetail?.plcyNo === plcyNo) return;

    set({ loading: true });
    try {
      const data = await getPolicyDetail(plcyNo);
      set({ policyDetail: data });
    } catch {
      set({ error: '상세 정보 로드 실패' });
    } finally {
      set({ loading: false });
    }
  },

  fetchAllViewCounts: async () => {
    if (get().viewCounts) return;
    set({ loading: true });
    try {
      const data = await getAllViewCounts();
      set({ viewCounts: data });
    } finally {
      set({ loading: false });
    }
  },

  fetchTopViewCounts: async () => {
    if (get().topViewCounts) return;
    set({ loading: true });
    try {
      const data = await getTopViewCounts();
      set({ topViewCounts: data });
    } finally {
      set({ loading: false });
    }
  },
}));
