// import React, { useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import styled, { keyframes } from 'styled-components';
// import axios from 'axios';
// import api from '../../apis/axiosInstance';
// const BASE_URL = api.defaults.baseURL;

// const API_LOGIN_URL = BASE_URL + '/api/v1/oauth2/google/login';
// // const API_LOGIN_URL = 'http://localhost:8080/api/v1/oauth2/google/login';

// const GoogleCallback = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const exchangeCodeForToken = async code => {
//       try {
//         const response = await axios.post(API_LOGIN_URL, {
//           code: code,
//         });

//         const { token } = response.data;

//         localStorage.setItem('jwtToken', token);

//         navigate('/', { replace: true });
//       } catch (error) {
//         console.error('JWT 토큰 교환 실패:', error);
//         alert('로그인 처리 중 오류가 발생했습니다. 다시 시도해 주세요.');
//         navigate('/login', { replace: true });
//       }
//     };

//     const urlParams = new URLSearchParams(location.search);
//     const code = urlParams.get('code');

//     if (code) {
//       exchangeCodeForToken(code);
//     } else {
//       console.error('인증 코드가 URL에 없습니다.');
//       navigate('/login', { replace: true });
//     }
//   }, [location, navigate]);

//   return (
//     <LoadingContainer>
//       <Spinner />
//       <p>로그인 정보를 처리 중입니다...</p>
//       <p>잠시만 기다려 주세요.</p>
//     </LoadingContainer>
//   );
// };

// export default GoogleCallback;

// const spin = keyframes`
//   0% { transform: rotate(0deg); }
//   100% { transform: rotate(360deg); }
// `;

// const LoadingContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   align-items: center;
//   height: 100vh;
//   gap: 16px;
//   font-family: sans-serif;
//   color: #333;
// `;

// const Spinner = styled.div`
//   border: 4px solid #f3f3f3; /* Light grey */
//   border-top: 4px solid #4caf50; /* Green */
//   border-radius: 50%;
//   width: 40px;
//   height: 40px;
//   animation: ${spin} 1s linear infinite;
// `;

//zustand로 변경
import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import axios from 'axios';
import api from '../../apis/axiosInstance';
import { useAuthStore } from '../../store/authStore';
const BASE_URL = api.defaults.baseURL;

const API_LOGIN_URL = BASE_URL + '/api/v1/oauth2/google/login';
// const API_LOGIN_URL = 'http://localhost:8080/api/v1/oauth2/google/login';

const GoogleCallback = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const exchangeCodeForToken = async code => {
      try {
        const response = await axios.post(API_LOGIN_URL, {
          code: code,
        });

        const { token } = response.data;

        useAuthStore.getState().setJwtToken(token);

        navigate('/', { replace: true });
      } catch (error) {
        console.error('JWT 토큰 교환 실패:', error);
        alert('로그인 처리 중 오류가 발생했습니다. 다시 시도해 주세요.');
        navigate('/login', { replace: true });
      }
    };

    const urlParams = new URLSearchParams(location.search);
    const code = urlParams.get('code');

    if (code) {
      exchangeCodeForToken(code);
    } else {
      console.error('인증 코드가 URL에 없습니다.');
      navigate('/login', { replace: true });
    }
  }, [location, navigate]);

  return (
    <LoadingContainer>
      <Spinner />
      <p>로그인 정보를 처리 중입니다...</p>
      <p>잠시만 기다려 주세요.</p>
    </LoadingContainer>
  );
};

export default GoogleCallback;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  gap: 16px;
  font-family: sans-serif;
  color: #333;
`;

const Spinner = styled.div`
  border: 4px solid #f3f3f3;
  border-top: 4px solid #4caf50;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: ${spin} 1s linear infinite;
`;
