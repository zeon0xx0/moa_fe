// import React, { useState, useEffect } from 'react'; // ⭐️ 추가
// import Routers from './Router';
// import Layout from './layouts/Layout.jsx';
// import { GlobalStyle } from './styles/theme.style.js';
// import 'slick-carousel/slick/slick.css';
// import 'slick-carousel/slick/slick-theme.css';

// // ⭐️ 토큰 유무를 확인하는 함수
// const checkAuth = () => {
//   return localStorage.getItem('jwtToken') !== null;
// };

// function App() {
//   const [isAuth, setIsAuth] = useState(checkAuth());
//   const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(null);
//   // 새로고침이나 마운트 시 인증 상태를 재확인
//   useEffect(() => {
//     const authStatus = checkAuth();
//     setIsAuth(authStatus);
//   }, []);

//   useEffect(() => {
//     const jwt = localStorage.getItem('jwtToken');
//     const userId = localStorage.getItem('userId');
//     const guestMode = localStorage.getItem('guestMode') === 'true';

//     console.log('=== 로그인 상태 체크 ===');
//     console.log('jwtToken:', jwt);
//     console.log('userId:', userId);
//     console.log('guestMode:', guestMode);
//     console.log('isAuth state:', isAuth);
//     console.log('최종 로그인 판단:', isAuth && !guestMode);
//   }, [isAuth]);

//   // ⭐️ setIsAuth 함수를 통해 하위 컴포넌트가 로그인/로그아웃 상태를 변경할 수 있게 합니다.
//   const handleSetAuth = authStatus => {
//     setIsAuth(authStatus);
//   };

//   return (
//     <Layout isAuth={isAuth}>
//       <GlobalStyle />
//       {/* ⭐️ Routers 컴포넌트에 현재 인증 상태와 상태 변경 함수를 props로 전달 */}
//       <Routers
//         isAuth={isAuth}
//         setIsAuth={handleSetAuth}
//         isOnboardingCompleted={isOnboardingCompleted}
//         setIsOnboardingCompleted={setIsOnboardingCompleted}
//       />
//       {/* <ChatBot /> */}
//     </Layout>
//   );
// }

// export default App;

//zustand로 변경
import React, { useEffect } from 'react';
import Routers from './Router';
import Layout from './layouts/Layout.jsx';
import { GlobalStyle } from './styles/theme.style.js';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useAuthStore } from './store/authStore.js';

// 토큰 유무를 확인하는 함수
// const checkAuth = () => {
//   return !!useAuthStore.getState().jwtToken;
// };

function App() {
  // const [isAuth, setIsAuth] = useState(checkAuth());
  const { isAuthenticated } = useAuthStore();

  // 새로고침이나 마운트 시 인증 상태를 재확인
  // useEffect(() => {
  //   const authStatus = checkAuth();
  //   setIsAuth(authStatus);
  // }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    // const fetchProfile = async () => {
    //   try {
    //     // ✅ 프로필 데이터
    //     const profileRes = await api.get('/api/v1/profile/data');
    //     useAuthStore.getState().setUser(profileRes.data);

    //     // ✅ 온보딩 상태
    //     const statusRes = await api.get('/api/v1/profile/status');
    //     setIsOnboardingCompleted(statusRes.data.onboardingCompleted);

    //     console.log('✅ 프로필:', profileRes.data);
    //     console.log('✅ 온보딩 완료 여부:', statusRes.data.onboardingCompleted);
    //   } catch (e) {
    //     console.error('프로필 로딩 실패: ', e);
    //     setIsOnboardingCompleted(false);
    //   }
    // };
    // fetchProfile();
  }, [isAuthenticated]);

  return (
    <Layout isAuth={isAuthenticated}>
      <GlobalStyle />
      {/* ⭐️ Routers 컴포넌트에 현재 인증 상태와 상태 변경 함수를 props로 전달 */}
      <Routers
      // isAuth={isAuth}
      // setIsAuth={handleSetAuth}
      // isOnboardingCompleted={isOnboardingCompleted}
      />
      {/* <ChatBot /> */}
    </Layout>
  );
}

export default App;
