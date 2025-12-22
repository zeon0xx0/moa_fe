// // 필터링 api 연동하기 전
// //복지 관련 API
// import api from './axiosInstance';

// export const getAllWelfare = query =>
//   api.get(`/policy/all${query ? `?${query}` : ''}`).then(res => res.data.content);

// export const getPolicyDetail = plcyNo => api.get(`/policy/${plcyNo}`).then(res => res.data);

// export const getAllViewCounts = () => api.get('/policy/viewCount/all').then(res => res.data);

// export const getTopViewCounts = () => api.get('/policy/viewCount/top-diff').then(res => res.data);

// export const getYouthCenters = () => api.get('/api/youth-centers').then(res => res.data);

// // 필터링 api 연동하기 성공
// import api from './axiosInstance';

// export const getAllWelfare = (query, page = 1) => {
//   const queryParams = query
//     ? `?${new URLSearchParams({ ...query, page }).toString()}` // `pageSize`는 백엔드에서 처리됨
//     : `?page=${page}`;
//   return api.get(`/policy/all${queryParams}`).then(res => res.data.content);  // 응답 구조에 맞게 데이터 처리
// };

// export const getPolicyDetail = plcyNo => api.get(`/policy/${plcyNo}`).then(res => res.data);

// export const getAllViewCounts = () => api.get('/policy/viewCount/all').then(res => res.data);

// export const getTopViewCounts = () => api.get('/policy/viewCount/top-diff').then(res => res.data);

// export const getYouthCenters = () => api.get('/api/youth-centers').then(res => res.data);

// //페이지네이션 다시 ㅅㅂ -> 해결 감격 ㅜㅜ
// // 필터링 api 연동하기 성공
// import api from './axiosInstance';

// export const getAllWelfare = (query, page = 1, size = 10) => {
//   const queryParams = query
//     ? `?${new URLSearchParams({ ...query, page }).toString()}`
//     : `?page=${page}&size=${size}`;

//   return api
//     .get(`/policy/all${queryParams}`)
//     .then(res => {
//       const totalElements = res.data.totalElements; // 총 항목 수
//       const totalPages = Math.ceil(totalElements / size); // 전체 페이지 수 계산

//       // 응답에서 'content'가 배열이 아닌 경우를 처리
//       const content = Array.isArray(res.data.content) ? res.data.content : [];

//       return {
//         ...res.data,
//         content, // 'content' 필드를 배열로 반환
//         totalPages, // 계산된 totalPages 반환
//       };
//     })
//     .catch(error => {
//       console.error('API 호출 실패:', error);
//       return { content: [], totalPages: 0, totalElements: 0 }; // 실패 시 빈 배열과 0으로 반환
//     });
// };

// export const getPolicyDetail = plcyNo => api.get(`/policy/${plcyNo}`).then(res => res.data);

// export const getAllViewCounts = () => api.get('/policy/viewCount/all').then(res => res.data);

// export const getTopViewCounts = () => api.get('/policy/viewCount/top-diff').then(res => res.data);

// export const getYouthCenters = () => api.get('/api/youth-centers').then(res => res.data);

// //정렬 수정 => done
// //페이지네이션 다시 ㅅㅂ -> 해결 감격 ㅜㅜ
// // 필터링 api 연동하기 성공
// import api from './axiosInstance';

// export const getAllWelfare = (filters, page = 1, size = 10, sortBy = '') => {
//   // URLSearchParams로 queryParams 생성
//   const queryParams = new URLSearchParams({ ...filters, page, size });

//   // sortBy가 존재하면 queryParams에 추가
//   if (sortBy) {
//     queryParams.append('sortBy', sortBy);
//   }

//   return api
//     .get(`/policy/all?${queryParams.toString()}`)
//     .then(res => {
//       const totalElements = res.data.totalElements;
//       const totalPages = Math.ceil(totalElements / size);

//       const content = Array.isArray(res.data.content) ? res.data.content : [];

//       return {
//         ...res.data,
//         content,
//         totalPages,
//       };
//     })
//     .catch(error => {
//       console.error('API 호출 실패:', error);
//       return { content: [], totalPages: 0, totalElements: 0 };
//     });
// };

// export const getPolicyDetail = plcyNo => api.get(`/policy/${plcyNo}`).then(res => res.data);

// export const getAllViewCounts = () => api.get('/policy/viewCount/all').then(res => res.data);

// export const getTopViewCounts = () => api.get('/policy/viewCount/top-diff').then(res => res.data);

// export const getYouthCenters = () => api.get('/api/youth-centers').then(res => res.data);

//정렬 수정 => done
//페이지네이션 다시 ㅅㅂ -> 해결 감격 ㅜㅜ
// 필터링 api 연동하기 성공
//정렬 다시,,,,,,,,,,,,,,,,,,,
import api from './axiosInstance';

export const getAllWelfare = (filters, page = 1, size = 10, sortBy = '') => {
  // URLSearchParams로 queryParams 생성
  const queryParams = new URLSearchParams({ ...filters, page, size });

  // sortBy가 존재하면 queryParams에 추가
  if (sortBy) {
    queryParams.append('sortBy', sortBy);
  }

  return api
    .get(`/policy/all?${queryParams.toString()}`)
    .then(res => {
      const totalElements = res.data.totalElements;
      const totalPages = Math.ceil(totalElements / size);

      const content = Array.isArray(res.data.content) ? res.data.content : [];

      return {
        ...res.data,
        content,
        totalPages,
      };
    })
    .catch(error => {
      console.error('API 호출 실패:', error);
      return { content: [], totalPages: 0, totalElements: 0 };
    });
};

export const getRegionCounts = () => api.get(`/policy/count-by-region`).then(res => res.data);

export const getPolicyDetail = plcyNo => api.get(`/policy/${plcyNo}`).then(res => res.data);

export const getAllViewCounts = () => api.get('/policy/viewCount/all').then(res => res.data);

export const getTopViewCounts = () => api.get('/policy/viewCount/top-diff').then(res => res.data);

export const getYouthCenters = () => api.get('/api/youth-centers').then(res => res.data);
