// import { create } from 'zustand';
// import axios from 'axios';
// import {
//   getPolicyDetail,
//   getAllViewCounts,
//   getTopViewCounts,
//   getYouthCenters,
// } from '../apis/welfareAPI';

// // 정렬 키 정의
// const DEFAULT_SORT_KEY = 'frstRegDt_desc';
// const DEADLINE_SORT_KEY = 'aplyYmd_asc';
// const POPULAR_SORT_KEY = 'viewCntDiff_desc';

// // 초기 상태값 설정 (Temporal Dead Zone 방지를 위해 객체 리터럴로 분리)
// const initialFilterParams = {
//   region: '',
//   feild: '',
//   title: '',
//   array: DEFAULT_SORT_KEY,
// };

// const initialPagination = {
//   content: [],
//   totalElements: 0,
//   totalPages: 0,
//   number: 0,
//   size: 10,
// };

// export const useWelfareStore = create((set, get) => ({
//   // ------------------------------------
//   // 1. 상태 데이터 (State)
//   // ------------------------------------
//   filterParams: initialFilterParams,
//   currentPage: 1,
//   welfareData: initialPagination,
//   policyDetail: null,
//   loading: false,
//   error: null,
//   isInitialized: false,
//   recommendation: [],
//   viewCounts: null,
//   topViewCounts: null,
//   youthCenters: null,

//   // ------------------------------------
//   // 2. 검색 및 필터 액션 (Actions)
//   // ------------------------------------
//   setInitialized: value => set({ isInitialized: value }),

//   // 필터 파라미터 업데이트
//   setFilterParams: newParams => {
//     set(state => ({
//       filterParams: { ...state.filterParams, ...newParams },
//       currentPage: 1, // 필터가 바뀌면 검색 결과 첫 페이지로 리셋
//     }));
//   },

//   setCurrentPage: page => {
//     set({ currentPage: page });
//   },

//   // 🌟 통합 API 요청 함수 (Postman 테스트 규격 연동)
//   fetchPolicies: async (page, filters) => {
//     // 백엔드 Pageable은 0부터 시작하므로 page - 1 처리
//     const pageIdx = page > 0 ? page - 1 : 0;
//     const pageSize = get().welfareData.size || 10;

//     let query = `?page=${pageIdx}&size=${pageSize}`;

//     // 백엔드 Querydsl 파라미터와 정확히 매핑 (Postman 테스트 기준)
//     if (filters.region) query += `&region=${filters.region}`;
//     if (filters.feild) query += `&lclsfNm=${filters.feild}`; // 분야
//     if (filters.title && filters.title.trim() !== '') {
//       const formattedTitle = filters.title.trim().replace(/\s+/g, ',');
//       query += `&title=${encodeURIComponent(formattedTitle)}`;
//       console.log('>>> [Store] 생성된 title 쿼리:', `&title=${formattedTitle}`);
//     }
//     const url = `http://localhost:8080/policy/all${query}`;
//     console.log('📡 [Final API URL]:', url);
//     // 정렬 파라미터 (sortBy: 인기순/마감일순 처리)
//     if (filters.array && filters.array !== DEFAULT_SORT_KEY) {
//       if (filters.array === DEADLINE_SORT_KEY || filters.array === POPULAR_SORT_KEY) {
//         query += `&sortBy=${filters.array}`;
//       } else {
//         query += `&sort=${filters.array}`;
//       }
//     }

//     try {
//       set({ loading: true });
//       const url = `http://localhost:8080/policy/all${query}`;
//       console.log('📡 [API 호출]:', url); // 쿼리 파라미터 확인용 로그

//       const res = await axios.get(url);
//       set({
//         welfareData: res.data,
//         loading: false,
//       });
//     } catch (e) {
//       console.error('FetchPolicies API 실패:', e);
//       set({
//         welfareData: initialPagination,
//         loading: false,
//         error: e.message,
//       });
//     }
//   },

//   resetAll: () => {
//     set({
//       filterParams: initialFilterParams,
//       currentPage: 1,
//       welfareData: initialPagination,
//     });
//   },

//   // ------------------------------------
//   // 3. 추천 및 상세 정보 액션
//   // ------------------------------------
//   setRecommendation: data => set({ recommendation: data }),

//   getRecommendation: () => {
//     return get().recommendation || [];
//   },

//   fetchPolicyDetail: async plcyNo => {
//     if (get().policyDetail?.plcyNo === plcyNo) return;
//     set({ loading: true });
//     try {
//       const data = await getPolicyDetail(plcyNo);
//       set({ policyDetail: data });
//     } catch {
//       set({ error: '상세 정보 로드 실패' });
//     } finally {
//       set({ loading: false });
//     }
//   },

//   fetchAllViewCounts: async () => {
//     if (get().viewCounts) return;
//     set({ loading: true });
//     try {
//       const data = await getAllViewCounts();
//       set({ viewCounts: data });
//     } finally {
//       set({ loading: false });
//     }
//   },

//   fetchTopViewCounts: async () => {
//     if (get().topViewCounts) return;
//     set({ loading: true });
//     try {
//       const data = await getTopViewCounts();
//       set({ topViewCounts: data });
//     } finally {
//       set({ loading: false });
//     }
//   },

//   fetchYouthCenters: async () => {
//     if (get().youthCenters) return;
//     set({ loading: true });
//     try {
//       const data = await getYouthCenters();
//       set({ youthCenters: data });
//     } finally {
//       set({ loading: false });
//     }
//   },
// }));

//지민님코드
// import { create } from 'zustand';
// import axios from 'axios';
// import {
//   getPolicyDetail,
//   getAllViewCounts,
//   getTopViewCounts,
//   getYouthCenters,
// } from '../apis/welfareAPI';
// import api from '../apis/axiosInstance';
// const BASE_URL = api.defaults.baseURL;
// // 정렬 키 정의
// const DEFAULT_SORT_KEY = 'frstRegDt_desc';
// const DEADLINE_SORT_KEY = 'aplyYmd_asc';
// const POPULAR_SORT_KEY = 'viewCntDiff_desc';

// // 초기 상태값 설정 (Temporal Dead Zone 방지를 위해 객체 리터럴로 분리)
// const initialFilterParams = {
//   region: '',
//   feild: '',
//   title: '',
//   array: DEFAULT_SORT_KEY,
// };

// const initialPagination = {
//   content: [],
//   totalElements: 0,
//   totalPages: 0,
//   number: 0,
//   size: 10,
// };

// export const useWelfareStore = create((set, get) => ({
//   // ------------------------------------
//   // 1. 상태 데이터 (State)
//   // ------------------------------------
//   filterParams: initialFilterParams,
//   currentPage: 1,
//   welfareData: initialPagination,
//   policyDetail: null,
//   loading: false,
//   error: null,
//   isInitialized: false,
//   recommendation: [],
//   viewCounts: null,
//   topViewCounts: null,
//   youthCenters: null,

//   // ------------------------------------
//   // 2. 검색 및 필터 액션 (Actions)
//   // ------------------------------------
//   setInitialized: value => set({ isInitialized: value }),

//   resetFilters: () => {
//     set({
//       filterParams: initialFilterParams,
//       currentPage: 1,
//     });
//   },

//   // 필터 파라미터 업데이트
//   setFilterParams: newParams => {
//     set(state => ({
//       filterParams: { ...state.filterParams, ...newParams },
//       currentPage: 1, // 필터가 바뀌면 검색 결과 첫 페이지로 리셋
//     }));
//   },

//   setCurrentPage: page => {
//     set({ currentPage: page });
//   },

//   // 🌟 통합 API 요청 함수 (Postman 테스트 규격 연동)
//   fetchPolicies: async (page, filters) => {
//     // 백엔드 Pageable은 0부터 시작하므로 page - 1 처리
//     const pageIdx = page > 0 ? page - 1 : 0;
//     const pageSize = get().welfareData.size || 10;

//     let query = `?page=${pageIdx}&size=${pageSize}`;

//     // 백엔드 Querydsl 파라미터와 정확히 매핑 (Postman 테스트 기준)
//     if (filters.region) query += `&region=${filters.region}`;
//     if (filters.feild) query += `&lclsfNm=${filters.feild}`; // 분야
//     if (filters.title && filters.title.trim() !== '') {
//       const formattedTitle = filters.title.trim().replace(/\s+/g, ',');
//       query += `&title=${encodeURIComponent(formattedTitle)}`;
//       console.log('>>> [Store] 생성된 title 쿼리:', `&title=${formattedTitle}`);
//     }

//     if (filters.array && filters.array !== DEFAULT_SORT_KEY) {
//       if (filters.array === DEADLINE_SORT_KEY || filters.array === POPULAR_SORT_KEY) {
//         query += `&sortBy=${filters.array}`;
//       } else {
//         query += `&sort=${filters.array}`;
//       }
//     }

//     // const url = `http://localhost:8080/policy/all${query}`;
//     const url = BASE_URL + `/policy/all${query}`;

//     console.log('📡 [Final API URL]:', url);

//     try {
//       set({ loading: true });
//       // const url = `http://localhost:8080/policy/all${query}`;
//       // const url = BASE_URL + `/policy/all${query}`;

//       console.log('📡 [API 호출]:', url); // 쿼리 파라미터 확인용 로그

//       const res = await axios.get(url);
//       set({
//         welfareData: res.data,
//         loading: false,
//       });
//     } catch (e) {
//       console.error('FetchPolicies API 실패:', e);
//       set({
//         welfareData: initialPagination,
//         loading: false,
//         error: e.message,
//       });
//     }
//   },

//   resetAll: () => {
//     set({
//       filterParams: initialFilterParams,
//       currentPage: 1,
//       welfareData: initialPagination,
//     });
//   },

//   // ------------------------------------
//   // 3. 추천 및 상세 정보 액션
//   // ------------------------------------
//   setRecommendation: data => set({ recommendation: data }),

//   getRecommendation: () => {
//     return get().recommendation || [];
//   },

//   fetchPolicyDetail: async plcyNo => {
//     if (get().policyDetail?.plcyNo === plcyNo) return;
//     set({ loading: true });
//     try {
//       const data = await getPolicyDetail(plcyNo);
//       set({ policyDetail: data });
//     } catch {
//       set({ error: '상세 정보 로드 실패' });
//     } finally {
//       set({ loading: false });
//     }
//   },

//   fetchAllViewCounts: async () => {
//     if (get().viewCounts) return;
//     set({ loading: true });
//     try {
//       const data = await getAllViewCounts();
//       set({ viewCounts: data });
//     } finally {
//       set({ loading: false });
//     }
//   },

//   fetchTopViewCounts: async () => {
//     if (get().topViewCounts) return;
//     set({ loading: true });
//     try {
//       const data = await getTopViewCounts();
//       set({ topViewCounts: data });
//     } finally {
//       set({ loading: false });
//     }
//   },

//   fetchYouthCenters: async () => {
//     if (get().youthCenters) return;
//     set({ loading: true });
//     try {
//       const data = await getYouthCenters();
//       set({ youthCenters: data });
//     } finally {
//       set({ loading: false });
//     }
//   },
// }));

//검색 상태관리
import { create } from 'zustand';
import axios from 'axios';
import {
  getPolicyDetail,
  getAllViewCounts,
  getTopViewCounts,
  getYouthCenters,
} from '../apis/welfareAPI';
import api from '../apis/axiosInstance';
const BASE_URL = api.defaults.baseURL;
// 정렬 키 정의
const DEFAULT_SORT_KEY = 'frstRegDt_desc';
const DEADLINE_SORT_KEY = 'aplyYmd_asc';
const POPULAR_SORT_KEY = 'viewCntDiff_desc';

// 초기 상태값 설정 (Temporal Dead Zone 방지를 위해 객체 리터럴로 분리)
const initialFilterParams = {
  region: '',
  feild: '',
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
  viewCounts: null,
  topViewCounts: null,
  youthCenters: null,

  // ------------------------------------
  // 2. 검색 및 필터 액션 (Actions)
  // ------------------------------------
  setInitialized: value => set({ isInitialized: value }),

  resetFilters: () => {
    set({
      filterParams: initialFilterParams,
      currentPage: 1,
    });
  },

  resetWelfareData: () =>
    set({
      welfareData: {
        content: [],
        totalElements: 0,
        totalPages: 0,
        number: 0,
        size: 10,
      },
    }),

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

  // 🌟 통합 API 요청 함수 (Postman 테스트 규격 연동)
  fetchPolicies: async (page, filters) => {
    // 백엔드 Pageable은 0부터 시작하므로 page - 1 처리
    const pageIdx = page > 0 ? page - 1 : 0;
    const pageSize = get().welfareData.size || 10;

    let query = `?page=${pageIdx}&size=${pageSize}`;

    // 백엔드 Querydsl 파라미터와 정확히 매핑 (Postman 테스트 기준)
    if (filters.region) query += `&region=${filters.region}`;
    if (filters.feild) query += `&lclsfNm=${filters.feild}`; // 분야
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

    // const url = `http://localhost:8080/policy/all${query}`;
    const url = BASE_URL + `/policy/all${query}`;

    console.log('📡 [Final API URL]:', url);

    try {
      set({ loading: true });
      // const url = `http://localhost:8080/policy/all${query}`;
      // const url = BASE_URL + `/policy/all${query}`;

      console.log('📡 [API 호출]:', url); // 쿼리 파라미터 확인용 로그

      const res = await axios.get(url);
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
  setRecommendation: data => set({ recommendation: data }),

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

  // 1) state 추가
  contentDetail: null,

  fetchContentDetail: async pstSn => {
    set({ loading: true });
    try {
      const res = await fetch(`${BASE_URL}/api/v1/youth-contents/top5`);
      const list = await res.json();

      const detail = list.find(item => String(item.pstSn) === String(pstSn));

      set({ contentDetail: detail || null });
    } catch (e) {
      console.error(e);
      set({ error: '콘텐츠 상세 로드 실패' });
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

  fetchYouthCenters: async () => {
    if (get().youthCenters) return;
    set({ loading: true });
    try {
      const data = await getYouthCenters();
      set({ youthCenters: data });
    } finally {
      set({ loading: false });
    }
  },
}));
