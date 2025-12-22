// import React from 'react';
// import MainPage from './pages/MainPage/MainPage';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import AlarmPage from './pages/MyPage/AlarmPage';
// import LikeWelfarePage from './pages/MyPage/LikeWelfarePage';
// import MyPage from './pages/MyPage/MyPage';
// import MyPageInfo from './pages/MyPage/MyPageInfo';
// import SpacePage from './pages/SpacePage/SpacePage';
// import WelfareDetailPage from './pages/WelfareDetailPage/WelfareDetailPage';
// import AllWelfarePage from './pages/AllWelfarePage/AllWelfarePage';
// import RecommandPage from './pages/RecommandPage/RecommendPage';
// import ChatPage from './pages/ChatPage/ChatPage';
// import ContentDetailPage from './pages/MainPage/components/MainBannerDetailPage';
// import LoginModal from './components/common/OnboardingModal/LoginModal';

// const Routers = ({ isAuth, setIsAuth, isOnboardingCompleted, setIsOnboardingCompleted }) => {
//   const guestMode = localStorage.getItem('guestMode') === 'true';
//   const hasTokenInUrl = new URLSearchParams(window.location.search).has('token');
//   const loginModalProps = {
//     onClose: () => setIsAuth(true),
//     setIsAuth: setIsAuth,
//     isOnboardingCompleted: isOnboardingCompleted,
//     setIsOnboardingCompleted: setIsOnboardingCompleted, // 👈 부모의 상태 변경 함수 전달
//   };
//   return (
//     <Routes>
//       {/* 메인 페이지 */}
//       <Route
//         path='/'
//         element={
//           // !isAuth ? (
//           //   <LoginModal {...loginModalProps} />
//           // ) : isOnboardingCompleted === false && !guestMode ? ( // 👈 로그인 됐어도 온보딩 안됐으면 모달 유지
//           //   <LoginModal {...loginModalProps} />
//           // ) : (
//           hasTokenInUrl ||
//           ((!isAuth || (isAuth && isOnboardingCompleted === false)) && !guestMode) ? (
//             <LoginModal {...loginModalProps} />
//           ) : (
//             <MainPage />
//           )
//         }
//       />

//       {/* 마이페이지 - 로그인한 사용자만 접근 가능 */}
//       <Route
//         path='/mypage'
//         element={
//           isAuth && !guestMode ? (
//             <MyPage setIsAuth={setIsAuth} />
//           ) : (
//             <LoginModal
//               onClose={() => setIsAuth(true)} // 둘러보기 눌러도 모달 닫히도록
//               setIsAuth={setIsAuth}
//             />
//           )
//         }
//       />
//       <Route
//         path='/recommand'
//         element={
//           isAuth && !guestMode ? (
//             <RecommandPage />
//           ) : (
//             <LoginModal
//               onClose={() => setIsAuth(true)} // 둘러보기 눌러도 모달 닫히도록
//               setIsAuth={setIsAuth}
//             />
//           )
//         }
//       />
//       <Route
//         path='/alarm'
//         element={
//           isAuth && !guestMode ? (
//             <AlarmPage />
//           ) : (
//             <LoginModal
//               onClose={() => setIsAuth(true)} // 둘러보기 눌러도 모달 닫히도록
//               setIsAuth={setIsAuth}
//             />
//           )
//         }
//       />

//       <Route path='/mypage/info' element={<MyPageInfo />} />
//       <Route path='/mypage/like' element={<LikeWelfarePage />} />
//       <Route path='/allwelfare' element={<AllWelfarePage />} />
//       <Route path='/policy/:plcyNo' element={<WelfareDetailPage />} />
//       <Route path='/space' element={<SpacePage />} />
//       <Route path='/chat' element={<ChatPage />} />
//       <Route path='/content/:pstSn' element={<ContentDetailPage />} />
//     </Routes>
//   );
// };

// export default Routers;

// //zustand로 변경
// import React from 'react';
// import MainPage from './pages/MainPage/MainPage';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import AlarmPage from './pages/MyPage/AlarmPage';
// import LikeWelfarePage from './pages/MyPage/LikeWelfarePage';
// import MyPage from './pages/MyPage/MyPage';
// import MyPageInfo from './pages/MyPage/MyPageInfo';
// import SpacePage from './pages/SpacePage/SpacePage';
// import WelfareDetailPage from './pages/WelfareDetailPage/WelfareDetailPage';
// import AllWelfarePage from './pages/AllWelfarePage/AllWelfarePage';
// import RecommandPage from './pages/RecommandPage/RecommendPage';
// import ChatPage from './pages/ChatPage/ChatPage';
// import ContentDetailPage from './pages/MainPage/components/MainBannerDetailPage';
// import LoginModal from './components/common/OnboardingModal/LoginModal';
// import KakaoCallback from './components/auth/KakaoCallback';
// import { useAuthStore } from './store/authStore';
// import OnboardingFlow from './components/common/OnboardingFlow';

// const Routers = () => {
//   const { isAuthenticated, guestMode, showOnboarding } = useAuthStore();

//   console.log('[Router render]');

//   return (
//     <Routes>
//       <Route path='/oauth/kakao/callback' element={<KakaoCallback />} />
//       {/* 메인 페이지 */}
//       <Route
//         path='/'
//         element={
//           // 로그인 X + 게스트 X → 로그인 모달
//           !isAuthenticated && !guestMode ? (
//             <LoginModal />
//           ) : (
//             <>
//               // 로그인 O OR 게스트 → 메인
//               <MainPage />
//               {isAuthenticated && showOnboarding && <OnboardingFlow />}
//             </>
//           )
//         }
//       />

//       {/* 마이페이지 - 로그인한 사용자만 접근 가능 */}
//       <Route path='/mypage' element={isAuthenticated && !guestMode ? <MyPage /> : <LoginModal />} />
//       <Route
//         path='/recommand'
//         element={isAuthenticated && !guestMode ? <RecommandPage /> : <LoginModal />}
//       />
//       <Route
//         path='/alarm'
//         element={isAuthenticated && !guestMode ? <AlarmPage /> : <LoginModal />}
//       />

//       <Route path='/mypage/info' element={<MyPageInfo />} />
//       <Route path='/mypage/like' element={<LikeWelfarePage />} />
//       <Route path='/allwelfare' element={<AllWelfarePage />} />
//       <Route path='/policy/:plcyNo' element={<WelfareDetailPage />} />
//       <Route path='/space' element={<SpacePage />} />
//       <Route path='/chat' element={<ChatPage />} />
//       <Route path='/content/:pstSn' element={<ContentDetailPage />} />
//       <Route path='/oauth/kakao/callback' element={<KakaoCallback />} />
//       {/* <Route path="/oauth/google/callback" element={<GoogleCallback />} /> */}
//     </Routes>
//   );
// };

// export default Routers;

//둘러보기 수정
//zustand로 변경
import React from 'react';
import MainPage from './pages/MainPage/MainPage';
import { Routes, Route, Navigate } from 'react-router-dom';
import AlarmPage from './pages/MyPage/AlarmPage';
import LikeWelfarePage from './pages/MyPage/LikeWelfarePage';
import MyPage from './pages/MyPage/MyPage';
import MyPageInfo from './pages/MyPage/MyPageInfo';
import SpacePage from './pages/SpacePage/SpacePage';
import WelfareDetailPage from './pages/WelfareDetailPage/WelfareDetailPage';
import AllWelfarePage from './pages/AllWelfarePage/AllWelfarePage';
import RecommandPage from './pages/RecommandPage/RecommendPage';
import ChatPage from './pages/ChatPage/ChatPage';
import ContentDetailPage from './pages/MainPage/components/MainBannerDetailPage';
import LoginModal from './components/common/OnboardingModal/LoginModal';
import KakaoCallback from './components/auth/KakaoCallback';
import { useAuthStore } from './store/authStore';
import OnboardingFlow from './components/common/OnboardingFlow';

const Routers = () => {
  const { isAuthenticated, guestMode, showOnboarding } = useAuthStore();

  const shouldShowLoginModal = !isAuthenticated && !guestMode;
  const shouldShowOnboarding = isAuthenticated && showOnboarding;

  // const {

  //   showOnboarding,
  // } = useAuthStore();

  // console.log('[AUTH STORE @ Router]', {
  //   isAuthenticated,
  //   user,
  //   showOnboarding,
  // });

  return (
    <Routes>
      <Route path='/oauth/kakao/callback' element={<KakaoCallback />} />
      {/* 메인 페이지 */}
      <Route
        path='/'
        element={
          <>
            {shouldShowLoginModal && <LoginModal />}
            {shouldShowOnboarding && <OnboardingFlow />}
            <MainPage />
          </>
        }
      />

      {/* 마이페이지 - 로그인한 사용자만 접근 가능 */}
      <Route path='/mypage' element={isAuthenticated && !guestMode ? <MyPage /> : <LoginModal />} />
      <Route
        path='/recommand'
        element={isAuthenticated && !guestMode ? <RecommandPage /> : <LoginModal />}
      />
      <Route
        path='/alarm'
        element={isAuthenticated && !guestMode ? <AlarmPage /> : <LoginModal />}
      />

      <Route path='/mypage/info' element={<MyPageInfo />} />
      <Route path='/mypage/like' element={<LikeWelfarePage />} />
      <Route path='/allwelfare' element={<AllWelfarePage />} />
      <Route path='/policy/:plcyNo' element={<WelfareDetailPage />} />
      <Route path='/space' element={<SpacePage />} />
      <Route path='/chat' element={<ChatPage />} />
      <Route path='/content/:pstSn' element={<ContentDetailPage />} />
      <Route path='/oauth/kakao/callback' element={<KakaoCallback />} />
      {/* <Route path="/oauth/google/callback" element={<GoogleCallback />} /> */}
    </Routes>
  );
};

export default Routers;
