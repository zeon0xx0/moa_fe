import api from './axiosInstance';

// 내 프로필 조회
export const getMyProfile = async () => {
  const res = await api.get('/api/v1/profile/data');
  return res.data;
};

// 내 프로필 저장
export const saveMyProfile = async payload => {
  const res = await api.post('/api/v1/profile/save', payload);
  return res.data;
};

// 마이페이지 프로필 이메일 업로드
export const getMyProfileDetail = async () => {
  const res = await api.get('/api/v1/profile/detail');
  return res.data;
};

// 마이페이지 프로필 이미지 업로드
export const uploadMyProfileImage = async base64Image => {
  const res = await api.post('/api/v1/profile/image', {
    profileImage: base64Image,
  });
  return res.data;
};
