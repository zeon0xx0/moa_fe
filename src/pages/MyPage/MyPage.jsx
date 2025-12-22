// import React from 'react';
// import MyPageMenu from './components/MypageMenu';
// import MyPageProfile from './components/MyPageProfile';
// import styled from 'styled-components';
// // ⭐️ useNavigate를 사용하기 위해 react-router-dom에서 import 해야 합니다.
// // import { useNavigate } from 'react-router-dom';

// const MyPage = ({ setIsAuth }) => {
//   // ⭐️ 1. useNavigate Hook 초기화 (페이지 이동을 위해)
//   // const navigate = useNavigate();

//   // ⭐️ 2. 로그아웃 처리 함수 정의
//   const handleLogout = () => {
//     // 1. [필수] 로컬 스토리지, 세션 스토리지 등에서 인증 정보 (토큰, 세션 ID 등) 삭제
//     localStorage.removeItem('guestMode');
//     localStorage.removeItem('jwtToken');
//     setIsAuth(false);
//     localStorage.removeItem('userId');
//     localStorage.removeItem('userName');
//     // localStorage.removeItem('onboardingCompleted');
//     localStorage.removeItem('accessToken');
//     localStorage.removeItem('refreshToken');
//     localStorage.removeItem('cachedBanners');
//     // sessionStorage.clear();

//     // 2. [필수] 애플리케이션의 전역 사용자 상태 (Context, Redux 등) 초기화
//     // 예: setUser(null); // (실제 프로젝트에서는 useAuth 등의 컨텍스트를 사용합니다.)

//     alert('로그아웃되었습니다.');

//     // 3. [필수] 홈 페이지 또는 로그인 페이지로 이동
//     // navigate('/'); // 혹은 navigate('/');
//     localStorage.clear(); // 전체 초기화
//     window.location.href = '/'; // 페이지를 새로고침하여 메모리 상태 완전 초기화
//   };

//   return (
//     <MyPageContainer>
//       <MyPageProfile />
//       <MyPageMenu />
//       {/* ⭐️ 3. LogoutText 컴포넌트에 onClick 이벤트 연결 */}
//       <LogoutText onClick={handleLogout}>로그아웃</LogoutText>
//     </MyPageContainer>
//   );
// };

// export default MyPage;

// const MyPageContainer = styled.div`
//   display: flex;
//   padding: 12px;
//   flex-direction: column;
//   align-items: center;
//   gap: 24px;
//   width: 100%;
//   max-width: 420px;
//   margin: 0 auto;
//   box-sizing: border-box;
//   min-height: 100vh;
//   margin-top: 100px;
// `;

// const LogoutText = styled.div`
//   position: absolute;
//   bottom: 0;
//   display: flex;
//   justify-content: center;
//   font-size: var(--font-size-12);
//   color: var(--color-text-default);
//   cursor: pointer;
//   text-decoration: underline;
// `;

//zustand로 변경
import React from 'react';
import MyPageMenu from './components/MypageMenu';
import MyPageProfile from './components/MyPageProfile';
import styled from 'styled-components';
import { useAuthStore } from '../../store/authStore';
// ⭐️ useNavigate를 사용하기 위해 react-router-dom에서 import 해야 합니다.
// import { useNavigate } from 'react-router-dom';

const MyPage = () => {
  // ⭐️ 1. useNavigate Hook 초기화 (페이지 이동을 위해)
  // const navigate = useNavigate();

  // ⭐️ 2. 로그아웃 처리 함수 정의
  const clearJwtToken = useAuthStore(state => state.clearJwtToken);

  const handleLogout = () => {
    clearJwtToken();
    window.location.href = '/';
    alert('로그아웃 되었습니다.');
  };

  return (
    <MyPageContainer>
      <MyPageProfile />
      <MyPageMenu />
      {/* ⭐️ 3. LogoutText 컴포넌트에 onClick 이벤트 연결 */}
      <LogoutText onClick={handleLogout}>로그아웃</LogoutText>
    </MyPageContainer>
  );
};

export default MyPage;

const MyPageContainer = styled.div`
  display: flex;
  padding: 12px;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
  box-sizing: border-box;
  min-height: 100vh;
  margin-top: 100px;
`;

const LogoutText = styled.div`
  position: absolute;
  bottom: 0;
  display: flex;
  justify-content: center;
  font-size: var(--font-size-12);
  color: var(--color-text-default);
  cursor: pointer;
  text-decoration: underline;
`;
