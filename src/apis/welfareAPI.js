import api from './axiosInstance';

export const getAllWelfare = (filters, page = 1, size = 10, sortBy = '') => {
  const queryParams = new URLSearchParams({ ...filters, page, size });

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
