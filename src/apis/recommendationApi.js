import api from './axiosInstance';

/**
 * 로그인 사용자 맞춤 추천 복지 조회
 * - axiosInstance의 interceptor에서 토큰 자동 첨부
 * - UI에서 바로 사용할 수 있는 원본 데이터 반환
 *
 * @returns {Promise<Array>} 추천 복지 목록
 */
export const getRecommendationApi = async () => {
  const response = await api.get('/policy/recommendation');
  return response.data;
};
