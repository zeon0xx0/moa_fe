//소셜로그인으로 JWT 받기

import api from './axiosInstance';

export const socialLogin = async (accessToken, provider) => {
  const res = await api.post(`/api/auth/${provider}`, { accessToken });
  return res.data;
};
