import api from './axiosInstance';

export const fetchYouthSpaces = async () => {
  const response = await api.get('/api/youth-centers');
  return response.data;
};
