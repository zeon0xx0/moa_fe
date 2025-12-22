//온보딩 데이터 저장
import api from './axiosInstance';

export const saveProfile = async payload => {
  const res = await api.post('/api/v1/profile/save', payload);
  return res.data;
};
