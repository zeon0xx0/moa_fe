import axios from 'axios';

const BASE_URL = 'http://localhost:8080';  // 예시로 로컬 서버 주소 설정

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API 요청 함수 정의
const getData = async (endpoint) => {
  try {
    const response = await api.get(endpoint);
    return response.data;  // 응답 데이터를 반환
  } catch (error) {
    console.error('API 요청 오류:', error);
    throw error;  // 에러를 던져서 상위 컴포넌트에서 처리하도록 할 수 있음
  }
};

export default getData;
