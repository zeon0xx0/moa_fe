// //JWT 자동 주입
// import axios from 'axios';
// // import { useAuthStore } from '../store/authStore';
// const api = axios.create({
//   baseURL: 'http://localhost:8080',
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });
// api.interceptors.request.use(config => {
//   // const token = useAuthStore.getState().jwtToken;
//   // if (token) config.headers.Authorization = `Bearer ${token}`;
//   // ⭐️ 1. LoginModal에서 저장한 localStorage에서 JWT 토큰을 가져옵니다.
//   const token = localStorage.getItem('jwtToken');

//   // 2. 토큰이 존재하면 Authorization 헤더에 Bearer 스키마로 추가합니다.
//   if (token) {
//     config.headers['Authorization'] = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;

//zustand로 변경
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(config => {
  const token = useAuthStore.getState().jwtToken;
  console.log('[DEBUG axios token]', token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
