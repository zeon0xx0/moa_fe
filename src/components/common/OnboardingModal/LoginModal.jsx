// //둘러보기 수정
// import React, { useState, useEffect, useCallback } from 'react';
// import styled from 'styled-components';
// import KakaoIcon from '../../../assets/ic-kakao.svg';
// import GoogleIcon from '../../../assets/ic-google.svg';
// import MainIllustration from '../../../assets/img-robots.png';
// import OnboardingFlow from '../../common/OnboardingFlow';

// const API_BASE_URL = 'http://localhost:8080/api/v1/oauth2';
// const API_PROFILE_STATUS_URL = 'http://localhost:8080/api/v1/profile/status';

// // JWT 파싱 함수
// const decodeJwt = token => {
//   if (!token) return {};
//   try {
//     const base64Url = token.split('.')[1];
//     const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//     const jsonPayload = decodeURIComponent(
//       atob(base64)
//         .split('')
//         .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
//         .join('')
//     );
//     return JSON.parse(jsonPayload);
//   } catch (e) {
//     console.error('Failed to decode JWT:', e);
//     return {};
//   }
// };

// // ⭐ 부모(Router)로부터 필요한 props를 모두 받아옵니다.
// const LoginModal = ({ setIsAuth, isOnboardingCompleted, setIsOnboardingCompleted }) => {
//   const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('jwtToken'));

//   // guestMode는 로컬에서 판단 (App.jsx와 일치시키기 위해 가져옴)
//   const guestMode = localStorage.getItem('guestMode') === 'true';

//   // 온보딩 상태 조회
//   const fetchOnboardingStatus = useCallback(
//     async token => {
//       try {
//         const res = await fetch(API_PROFILE_STATUS_URL, {
//           method: 'GET',
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         const data = await res.json();
//         console.log('📌 API 응답 데이터:', data);

//         // ⭐ 부모가 준 함수를 사용하여 App/Router 레벨의 상태를 업데이트합니다.
//         if (setIsOnboardingCompleted) {
//           setIsOnboardingCompleted(data.onboardingCompleted);
//         }
//       } catch (e) {
//         console.error(e);
//         if (setIsOnboardingCompleted) setIsOnboardingCompleted(false);
//         setIsAuth(true); // 로그인 성공 알림
//       }
//     },
//     [setIsOnboardingCompleted, setIsAuth]
//   );

//   // URL 토큰 처리 및 초기 데이터 세팅
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const jwtToken = urlParams.get('token');
//     const storedToken = localStorage.getItem('jwtToken');

//     if (jwtToken) {
//       localStorage.removeItem('guestMode');
//       localStorage.setItem('jwtToken', jwtToken);
//       const payload = decodeJwt(jwtToken);
//       console.log('📌 JWT 전체 페이로드:', payload);
//       localStorage.setItem('userId', payload.sub);
//       localStorage.setItem('userName', payload.name || payload.nickname || '회원');

//       setIsLoggedIn(true);
//       setIsAuth(true);
//       fetchOnboardingStatus(jwtToken);

//       urlParams.delete('token');
//       const newUrl = window.location.pathname;
//       window.history.replaceState(null, '', newUrl);
//     } else if (storedToken && isOnboardingCompleted === null) {
//       // ⭐️ 이미 로그인된 상태인데 온보딩 확인 전인 경우
//       setIsLoggedIn(true);
//       // setIsAuth(true);
//       fetchOnboardingStatus(storedToken);
//     }
//   }, [fetchOnboardingStatus, setIsAuth, isOnboardingCompleted]);

//   // const handleGoogleLogin = async () => {
//   //   try {
//   //     const response = await fetch(`${API_BASE_URL}/google/url`);
//   //     const url = await response.text();
//   //     window.location.href = url;
//   //   } catch (error) {
//   //     console.error('구글 로그인 URL 실패:', error);
//   //   }
//   // };

//   const handleKakaoLogin = async () => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/kakao/url`);
//       const url = await response.text();
//       window.location.href = url;
//     } catch (error) {
//       console.error('카카오 로그인 URL 실패:', error);
//     }
//   };

//   // ⭐ 렌더링 분기 처리 (기다리는 동안은 null 반환)
//   // if (isLoggedIn && !guestMode) {
//   //   if (isOnboardingCompleted === null) return null; // ⏳ 로딩 중

//   //   if (isOnboardingCompleted === false) {
//   //     // 온보딩 미완료인 경우 모달 내부를 온보딩 flow로 변경
//   //     return <OnboardingFlow setIsOnboardingCompleted={setIsOnboardingCompleted} />;
//   //   }
//   // }
//   if ((isLoggedIn || !!localStorage.getItem('jwtToken')) && !guestMode) {
//     if (isOnboardingCompleted === null) return null; // 조회 중일 땐 잠깐 빈 화면

//     if (isOnboardingCompleted === false) {
//       // ✅ 여기서 OnboardingFlow를 리턴하면 로그인 버튼이 사라지고 설문조사가 뜹니다.
//       return <OnboardingFlow setIsOnboardingCompleted={setIsOnboardingCompleted} />;
//     }
//   }
//   // 아직 로그인이 안 됐거나, 온보딩이 완료된 찰나(Router가 곧 닫아줄 때) 로그인 UI 표시
//   return (
//     <Overlay>
//       <LoginContainer>
//         <HeaderButton
//           onClick={() => {
//             localStorage.setItem('guestMode', 'true');

//             const url = new URL(window.location.href);
//             url.searchParams.delete('token');
//             window.history.replaceState(null, '', url.pathname + url.search);

//             window.location.href = '/';
//           }}
//         >
//           둘러보기
//         </HeaderButton>

//         <TextSection>
//           <MainText>복지 혜택</MainText>
//           <MainText>손쉽게 찾아보세요!</MainText>
//         </TextSection>

//         <Illustration src={MainIllustration} />

//         <ButtonSection>
//           <KakaoButton onClick={handleKakaoLogin}>
//             <img src={KakaoIcon} alt='카카오' />
//             카카오로 시작하기
//           </KakaoButton>
//           {/* <GoogleButton onClick={handleGoogleLogin}>
//             <img src={GoogleIcon} alt='카카오' />
//             Google로 시작하기
//           </GoogleButton> */}
//         </ButtonSection>
//       </LoginContainer>
//     </Overlay>
//   );
// };

// export default LoginModal;

// /* --- 기존 스타일 코드는 동일함 --- */
// const Overlay = styled.div`
//   position: fixed;
//   inset: 0;
//   display: flex;
//   justify-content: center;
//   align-items: flex-start;
//   z-index: 1000;
//   background-color: white;
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   min-height: 100dvh;
//   padding-top: 20px;
//   padding-bottom: env(safe-area-inset-bottom);
// `;
// const LoginContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   // height: 100vh;
//   height: auto;
//   padding: 20px 24px;
//   position: relative;
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   // min-height: 100vh;
//   min-height: auto;
// `;
// const HeaderButton = styled.div`
//   position: absolute;
//   top: 20px;
//   right: 20px;
//   font-size: var(--font-size-12);
//   background: none;
//   border: 2px solid var(--color-bg-secondary);
//   border-radius: 12px;
//   padding: 6px;
//   cursor: pointer;
// `;
// const TextSection = styled.div`
//   text-align: left;
//   width: 100%;
//   margin-top: 60px;
// `;
// const MainText = styled.div`
//   font-size: var(--font-size-32);
//   font-weight: var(--font-weight-bold);
//   line-height: var(--line-height-48);
// `;

// const Illustration = styled.img`
//   width: 240px; /* 기본 크기 (PC 기준) */
//   max-width: 60%; /* 모바일에서 자동 축소 */
//   height: auto;

//   display: block;
//   align-self: flex-end; /* 오른쪽 정렬 */

//   margin: 10px 0 12px 0;
// `;

// const ButtonSection = styled.div`
//   display: flex;
//   flex-direction: column;
//   width: 100%;
//   gap: 12px;
//   margin-top: -10px;
// `;
// const KakaoButton = styled.div`
//   width: 100%;
//   height: 52px;
//   background-color: #fee500;
//   border: none;
//   border-radius: 12px;
//   color: #000000;
//   font-weight: var(--font-weight-semibold);
//   font-size: 15px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   position: relative;
//   cursor: pointer;
//   img {
//     position: absolute;
//     left: 16px;
//     width: 22px;
//     height: 22px;
//   }
// `;
// // const GoogleButton = styled.div`
// //   width: 100%;
// //   height: 52px;
// //   font-weight: var(--font-weight-semibold);
// //   background-color: #ffffff;
// //   border: 1px solid #dadce0;
// //   border-radius: 12px;
// //   color: #3c4043;
// //   font-size: 15px;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   position: relative;
// //   cursor: pointer;
// //   img {
// //     position: absolute;
// //     left: 16px;
// //     width: 20px;
// //     height: 20px;
// //   }
// // `;

// //zustand로 변경
// import styled from 'styled-components';
// import KakaoIcon from '../../../assets/ic-kakao.svg';
// import GoogleIcon from '../../../assets/ic-google.svg';
// import MainIllustration from '../../../assets/img-robots.png';
// import OnboardingFlow from '../../common/OnboardingFlow';
// import { useAuthStore } from '../../../store/authStore';

// const API_BASE_URL = 'http://localhost:8080/api/v1/oauth2';
// const API_PROFILE_STATUS_URL = 'http://localhost:8080/api/v1/profile/status';

// const LoginModal = () => {
//   const enterGuestMode = useAuthStore(state => state.enterGuestMode);

//   // const handleGoogleLogin = async () => {
//   //   try {
//   //     const response = await fetch(`${API_BASE_URL}/google/url`);
//   //     const url = await response.text();
//   //     window.location.href = url;
//   //   } catch (error) {
//   //     console.error('구글 로그인 URL 실패:', error);
//   //   }
//   // };

//   const handleKakaoLogin = async () => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/kakao/url`);
//       const kakaoLoginUrl = await response.text();
//       window.location.href = kakaoLoginUrl;
//     } catch (error) {
//       console.error('카카오 로그인 URL 실패:', error);
//     }
//   };

//   //둘러보기
//   const handleGuestMode = () => {
//     enterGuestMode();
//   };

//   return (
//     <Overlay>
//       <LoginContainer>
//         <HeaderButton onClick={handleGuestMode}>둘러보기</HeaderButton>

//         <TextSection>
//           <MainText>복지 혜택</MainText>
//           <MainText>손쉽게 찾아보세요!</MainText>
//         </TextSection>

//         <Illustration src={MainIllustration} />

//         <ButtonSection>
//           <KakaoButton onClick={handleKakaoLogin}>
//             <img src={KakaoIcon} alt='카카오' />
//             카카오로 시작하기
//           </KakaoButton>
//           {/* <GoogleButton onClick={handleGoogleLogin}>
//             <img src={GoogleIcon} alt='카카오' />
//             Google로 시작하기
//           </GoogleButton> */}
//         </ButtonSection>
//       </LoginContainer>
//     </Overlay>
//   );
// };

// export default LoginModal;

// /* --- 기존 스타일 코드는 동일함 --- */
// const Overlay = styled.div`
//   position: fixed;
//   inset: 0;
//   display: flex;
//   justify-content: center;
//   align-items: flex-start;
//   z-index: 1000;
//   background-color: white;
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   min-height: 100dvh;
//   padding-top: 20px;
//   padding-bottom: env(safe-area-inset-bottom);
// `;
// const LoginContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   // height: 100vh;
//   height: auto;
//   padding: 20px 24px;
//   position: relative;
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   // min-height: 100vh;
//   min-height: auto;
// `;
// const HeaderButton = styled.div`
//   position: absolute;
//   top: 20px;
//   right: 20px;
//   font-size: var(--font-size-12);
//   background: none;
//   border: 2px solid var(--color-bg-secondary);
//   border-radius: 12px;
//   padding: 6px;
//   cursor: pointer;
// `;
// const TextSection = styled.div`
//   text-align: left;
//   width: 100%;
//   margin-top: 60px;
// `;
// const MainText = styled.div`
//   font-size: var(--font-size-32);
//   font-weight: var(--font-weight-bold);
//   line-height: var(--line-height-48);
// `;

// const Illustration = styled.img`
//   width: 240px; /* 기본 크기 (PC 기준) */
//   max-width: 60%; /* 모바일에서 자동 축소 */
//   height: auto;

//   display: block;
//   align-self: flex-end; /* 오른쪽 정렬 */

//   margin: 10px 0 12px 0;
// `;

// const ButtonSection = styled.div`
//   display: flex;
//   flex-direction: column;
//   width: 100%;
//   gap: 12px;
//   margin-top: -10px;
// `;
// const KakaoButton = styled.div`
//   width: 100%;
//   height: 52px;
//   background-color: #fee500;
//   border: none;
//   border-radius: 12px;
//   color: #000000;
//   font-weight: var(--font-weight-semibold);
//   font-size: 15px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   position: relative;
//   cursor: pointer;
//   img {
//     position: absolute;
//     left: 16px;
//     width: 22px;
//     height: 22px;
//   }
// `;
// // const GoogleButton = styled.div`
// //   width: 100%;
// //   height: 52px;
// //   font-weight: var(--font-weight-semibold);
// //   background-color: #ffffff;
// //   border: 1px solid #dadce0;
// //   border-radius: 12px;
// //   color: #3c4043;
// //   font-size: 15px;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   position: relative;
// //   cursor: pointer;
// //   img {
// //     position: absolute;
// //     left: 16px;
// //     width: 20px;
// //     height: 20px;
// //   }
// // `;

// 둘러보기 수정
//zustand로 변경
import styled from 'styled-components';
import KakaoIcon from '../../../assets/ic-kakao.svg';
import GoogleIcon from '../../../assets/ic-google.svg';
import MainIllustration from '../../../assets/img-robots.png';
import OnboardingFlow from '../../common/OnboardingFlow';
import { useAuthStore } from '../../../store/authStore';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:8080/api/v1/oauth2';
const API_PROFILE_STATUS_URL = 'http://localhost:8080/api/v1/profile/status';

const LoginModal = () => {
  const enterGuestMode = useAuthStore(state => state.enterGuestMode);

  // const handleGoogleLogin = async () => {
  //   try {
  //     const response = await fetch(`${API_BASE_URL}/google/url`);
  //     const url = await response.text();
  //     window.location.href = url;
  //   } catch (error) {
  //     console.error('구글 로그인 URL 실패:', error);
  //   }
  // };

  const handleKakaoLogin = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/kakao/url`);
      const kakaoLoginUrl = await response.text();
      window.location.href = kakaoLoginUrl;
    } catch (error) {
      console.error('카카오 로그인 URL 실패:', error);
    }
  };

  // //둘러보기
  // const handleGuestMode = () => {
  //   enterGuestMode();
  // };

  const navigate = useNavigate();

  const handleGuestMode = () => {
    enterGuestMode();
    navigate('/', { replace: true });
  };

  return (
    <Overlay>
      <LoginContainer>
        <HeaderButton onClick={handleGuestMode}>둘러보기</HeaderButton>

        <TextSection>
          <MainText>복지 혜택</MainText>
          <MainText>손쉽게 찾아보세요!</MainText>
        </TextSection>

        <Illustration src={MainIllustration} />

        <ButtonSection>
          <KakaoButton onClick={handleKakaoLogin}>
            <img src={KakaoIcon} alt='카카오' />
            카카오로 시작하기
          </KakaoButton>
          {/* <GoogleButton onClick={handleGoogleLogin}>
            <img src={GoogleIcon} alt='카카오' />
            Google로 시작하기
          </GoogleButton> */}
        </ButtonSection>
      </LoginContainer>
    </Overlay>
  );
};

export default LoginModal;

/* --- 기존 스타일 코드는 동일함 --- */
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  z-index: 1000;
  background-color: white;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  min-height: 100dvh;
  padding-top: 20px;
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 9999;
`;
const LoginContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  // height: 100vh;
  height: auto;
  padding: 20px 24px;
  position: relative;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  // min-height: 100vh;
  min-height: auto;
`;
const HeaderButton = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: var(--font-size-12);
  background: none;
  border: 2px solid var(--color-bg-secondary);
  border-radius: 12px;
  padding: 6px;
  cursor: pointer;
`;
const TextSection = styled.div`
  text-align: left;
  width: 100%;
  margin-top: 60px;
`;
const MainText = styled.div`
  font-size: var(--font-size-32);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-48);
`;

const Illustration = styled.img`
  width: 240px; /* 기본 크기 (PC 기준) */
  max-width: 60%; /* 모바일에서 자동 축소 */
  height: auto;

  display: block;
  align-self: flex-end; /* 오른쪽 정렬 */

  margin: 10px 0 12px 0;
`;

const ButtonSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 12px;
  margin-top: -10px;
`;
const KakaoButton = styled.div`
  width: 100%;
  height: 52px;
  background-color: #fee500;
  border: none;
  border-radius: 12px;
  color: #000000;
  font-weight: var(--font-weight-semibold);
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  cursor: pointer;
  img {
    position: absolute;
    left: 16px;
    width: 22px;
    height: 22px;
  }
`;
// const GoogleButton = styled.div`
//   width: 100%;
//   height: 52px;
//   font-weight: var(--font-weight-semibold);
//   background-color: #ffffff;
//   border: 1px solid #dadce0;
//   border-radius: 12px;
//   color: #3c4043;
//   font-size: 15px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   position: relative;
//   cursor: pointer;
//   img {
//     position: absolute;
//     left: 16px;
//     width: 20px;
//     height: 20px;
//   }
// `;
