// import React, { useState, useCallback } from 'react';
// import styled from 'styled-components';

// import WelcomeModal from '../common/OnboardingModal/WelcomeModal';
// import AgeModal from '../common/OnboardingModal/AgeModal';
// import RegionModal from '../common/OnboardingModal/RegionModal';
// import TypeModal from '../common/OnboardingModal/TypeModal';
// import InterestModal from '../common/OnboardingModal/InterestModal';
// import CommonButton from './CommonButton';
// import ResultModal from './OnboardingModal/ResultModal';

// const API_SAVE_PROFILE_URL = 'http://localhost:8080/api/v1/profile/save';

// const MODAL_STEPS = [
//   { component: WelcomeModal, key: 'welcome' }, // 0
//   { component: AgeModal, key: 'age' }, // 1
//   { component: RegionModal, key: 'region' }, // 2
//   { component: TypeModal, key: 'type' }, // 3
//   { component: InterestModal, key: 'interest' }, // 4 (API 호출 트리거)
//   { component: ResultModal, key: 'result' }, // 5 (결과 화면 표시, 2초 지연 후 닫힘)
// ];

// const getOnboardingKey = userId => {
//   // ⭐️ 추가
//   if (!userId) return '';
//   return `onboarding_completed_${userId}`;
// };

// // 사용자 ID를 기반으로 온보딩 완료 상태를 기록합니다. (save 성공 시에만 사용)
// const setOnboardingCompletedInLocalStorage = userId => {
//   // ⭐️ 추가
//   if (userId) {
//     const userKey = getOnboardingKey(userId);
//     localStorage.setItem(userKey, 'true');
//     console.log(`✅ [localStorage] 사용자별 온보딩 완료 상태를 기록했습니다. (${userKey}: true)`);
//   }
// };

// const OnboardingFlow = ({ setIsOnboardingCompleted }) => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [profileData, setProfileData] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false); // ⭐️ 추가: 성공 상태 관리
//   const [error, setError] = useState(null);

//   const sendProfileToBackend = useCallback(
//     async dataToSend => {
//       // API 호출 시작 시, isSubmitting 상태를 true로 설정하여 ResultModal에 로딩 상태를 표시
//       setIsSubmitting(true);
//       setError(null);
//       setIsSuccess(false);

//       const jwtToken = localStorage.getItem('jwtToken');

//       if (!jwtToken) {
//         setError('로그인 토큰을 찾을 수 없습니다. 다시 로그인해 주세요.');
//         setIsSubmitting(false);
//         return;
//       }

//       const regionValue = (dataToSend.region || '').trim();

//       let interestString = dataToSend.interest;
//       if (Array.isArray(dataToSend.interest)) {
//         interestString = dataToSend.interest.join(',');
//       } else if (!interestString) {
//         interestString = ''; // interest 값이 null/undefined인 경우 빈 문자열 처리
//       }

//       const payload = {
//         age: dataToSend.age,
//         region: regionValue,
//         type: dataToSend.type,
//         maritalStatus: dataToSend.maritalStatus,
//         // interest: dataToSend.interest,
//         interest: interestString,
//         major: dataToSend.major,
//         job: dataToSend.job,
//         school: dataToSend.school,
//         earnYN: dataToSend.earnYN,
//         earnMin: dataToSend.earnMin,
//         earnMax: dataToSend.earnMax,
//         sbiz: dataToSend.sbiz,
//       };

//       const jsonBody = JSON.stringify(payload);
//       console.log('프로필 데이터 전송 시도:', payload);
//       console.log('🚨 최종 JSON Body (Region 확인):', jsonBody);
//       try {
//         const response = await fetch(API_SAVE_PROFILE_URL, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             Authorization: `Bearer ${jwtToken}`,
//           },
//           body: jsonBody,
//         });

//         if (!response.ok) {
//           const errorData = await response
//             .json()
//             .catch(() => ({ message: '알 수 없는 서버 오류' }));
//           throw new Error(errorData.message || '프로필 저장 중 오류가 발생했습니다.');
//         }

//         console.log('프로필 데이터 저장 성공!');

//         setIsSubmitting(false);
//         setIsSuccess(true);

//         if (setIsOnboardingCompleted) {
//           setIsOnboardingCompleted(true);
//         }
//         const userId = localStorage.getItem('userId');
//         setOnboardingCompletedInLocalStorage(userId);

//         console.log('⏳ setTimeout 시작: 2초 뒤 모달 닫기 예정. (Time 0s)');

//         setTimeout(() => {
//           const userId = localStorage.getItem('userId');
//           const key = `onboarding_completed_${userId}`;
//           localStorage.setItem(key, 'true'); // 이미 되어있다면 생략 가능

//           window.location.href = '/'; // 메인페이지로 이동 (가장 안전함)
//         }, 2000);
//       } catch (err) {
//         console.error('저장 오류:', err);
//         setError(err.message || '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
//         setIsSubmitting(false); // 오류 발생 시 로딩 종료
//         setIsSuccess(false); // 실패 시 성공 상태는 당연히 false
//       }
//     },
//     // [onClose]

//     [setIsOnboardingCompleted]
//   );

//   const handleNextStep = useCallback(
//     data => {
//       // currentStep이 MODAL_STEPS.length를 벗어나는 경우 방지
//       if (currentStep >= MODAL_STEPS.length) {
//         return;
//       }

//       const stepKey = MODAL_STEPS[currentStep].key;
//       let updatedData = {};

//       // if (stepKey === 'welcome') {
//       // } else
//       if (stepKey === 'region' && data.city && data.district) {
//         let regionValue = '';

//         if (data.district === '전체') {
//           regionValue = data.city;
//         } else {
//           regionValue = `${data.city} ${data.district}`;
//         }
//         updatedData = { ...profileData, [stepKey]: regionValue };
//       } else if (stepKey === 'type' && data.type) {
//         updatedData = {
//           ...profileData,
//           type: data.type,
//           maritalStatus: data.maritalStatus,
//           major: data.major,
//           job: data.job,
//           school: data.school,
//           earnYN: data.annualIncome.earnYN,
//           earnMin: data.annualIncome.earnMin,
//           earnMax: data.annualIncome.earnMax,
//           sbiz: data.sbiz,
//         };
//       } else {
//         updatedData = { ...profileData, [stepKey]: data };
//       }

//       const newProfileData = { ...profileData, ...updatedData };
//       setProfileData(newProfileData);

//       // ⭐️ [수정] 마지막 질문 단계(InterestModal, index 4)일 때 API 호출을 시작하고 다음 단계(ResultModal, index 5)로 이동합니다.
//       if (currentStep === MODAL_STEPS.length - 2) {
//         // index 4 (InterestModal)
//         sendProfileToBackend(newProfileData); // API 호출 시작
//         setCurrentStep(prev => prev + 1); // index 5 (ResultModal)로 이동하여 화면 전환
//       }
//       // ResultModal(index 5)에서는 onNext를 호출하지 않습니다.
//       else if (currentStep < MODAL_STEPS.length - 1) {
//         // index 0-3
//         setCurrentStep(prev => prev + 1);
//       }
//     },
//     [currentStep, profileData, sendProfileToBackend]
//   );

//   const CurrentModalComponent = MODAL_STEPS[currentStep].component;

//   // ⭐️ [수정] ResultModal 렌더링 시점에 isSubmitting, isSuccess, error 상태를 ResultModal에 prop으로 전달합니다.
//   if (CurrentModalComponent === ResultModal) {
//     return (
//       <ResultModal
//         isSubmitting={isSubmitting}
//         isSuccess={isSuccess}
//         error={error}
//         // ResultModal은 onNext를 호출하지 않으므로 더미 함수 전달
//         onNext={() => {
//           console.log('ResultModal: No action on next.');
//         }}
//       />
//     );
//   }

//   // 오류 발생 시 오류 화면 표시 (ResultModal 단계 외에서 발생한 경우)
//   if (error) {
//     return (
//       <ErrorContainer>
//         <p>오류가 발생했습니다: {error}</p>
//         <CommonButton onClick={() => setError(null)}>다시 시도</CommonButton>
//       </ErrorContainer>
//     );
//   }

//   // 일반 온보딩 모달 렌더링 (WelcomeModal ~ InterestModal)
//   return <CurrentModalComponent onNext={handleNextStep} data={profileData} />;
// };

// export default OnboardingFlow;

// const ErrorContainer = styled.div`
//   /* 에러 UI 스타일 */
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   min-height: 200px;
//   text-align: center;
//   font-size: 1rem;
//   color: var(--color-danger);

//   & > button {
//     margin-top: 20px;
//   }
// `;

// //zustand로 변경
// import React, { useState, useCallback } from 'react';
// import styled from 'styled-components';

// import WelcomeModal from '../common/OnboardingModal/WelcomeModal';
// import AgeModal from '../common/OnboardingModal/AgeModal';
// import RegionModal from '../common/OnboardingModal/RegionModal';
// import TypeModal from '../common/OnboardingModal/TypeModal';
// import InterestModal from '../common/OnboardingModal/InterestModal';
// import CommonButton from './CommonButton';
// import ResultModal from './OnboardingModal/ResultModal';
// import { useAuthStore } from '../../store/authStore';

// const API_SAVE_PROFILE_URL = 'http://localhost:8080/api/v1/profile/save';

// const MODAL_STEPS = [
//   { component: WelcomeModal, key: 'welcome' }, // 0
//   { component: AgeModal, key: 'age' }, // 1
//   { component: RegionModal, key: 'region' }, // 2
//   { component: TypeModal, key: 'type' }, // 3
//   { component: InterestModal, key: 'interest' }, // 4 (API 호출 트리거)
//   { component: ResultModal, key: 'result' }, // 5 (결과 화면 표시, 2초 지연 후 닫힘)
// ];

// const getOnboardingKey = userId => {
//   // ⭐️ 추가
//   if (!userId) return '';
//   return `onboarding_completed_${userId}`;
// };

// // 사용자 ID를 기반으로 온보딩 완료 상태를 기록합니다. (save 성공 시에만 사용)
// const setOnboardingCompletedInLocalStorage = userId => {
//   // ⭐️ 추가
//   if (userId) {
//     const userKey = getOnboardingKey(userId);
//     localStorage.setItem(userKey, 'true');
//     console.log(`✅ [localStorage] 사용자별 온보딩 완료 상태를 기록했습니다. (${userKey}: true)`);
//   }
// };

// const OnboardingFlow = ({ setIsOnboardingCompleted }) => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [profileData, setProfileData] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false); // ⭐️ 추가: 성공 상태 관리
//   const [error, setError] = useState(null);

//   const sendProfileToBackend = useCallback(
//     async dataToSend => {
//       // API 호출 시작 시, isSubmitting 상태를 true로 설정하여 ResultModal에 로딩 상태를 표시
//       setIsSubmitting(true);
//       setError(null);
//       setIsSuccess(false);

//       const jwtToken = useAuthStore.getState().jwtToken;

//       if (!jwtToken) {
//         setError('로그인 토큰을 찾을 수 없습니다. 다시 로그인해 주세요.');
//         setIsSubmitting(false);
//         return;
//       }

//       const regionValue = (dataToSend.region || '').trim();

//       let interestString = dataToSend.interest;
//       if (Array.isArray(dataToSend.interest)) {
//         interestString = dataToSend.interest.join(',');
//       } else if (!interestString) {
//         interestString = ''; // interest 값이 null/undefined인 경우 빈 문자열 처리
//       }

//       const payload = {
//         age: dataToSend.age,
//         region: regionValue,
//         type: dataToSend.type,
//         maritalStatus: dataToSend.maritalStatus,
//         // interest: dataToSend.interest,
//         interest: interestString,
//         major: dataToSend.major,
//         job: dataToSend.job,
//         school: dataToSend.school,
//         earnYN: dataToSend.earnYN,
//         earnMin: dataToSend.earnMin,
//         earnMax: dataToSend.earnMax,
//         sbiz: dataToSend.sbiz,
//       };

//       const jsonBody = JSON.stringify(payload);
//       console.log('프로필 데이터 전송 시도:', payload);
//       console.log('🚨 최종 JSON Body (Region 확인):', jsonBody);
//       try {
//         const response = await fetch(API_SAVE_PROFILE_URL, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             Authorization: `Bearer ${jwtToken}`,
//           },
//           body: jsonBody,
//         });

//         if (!response.ok) {
//           const errorData = await response
//             .json()
//             .catch(() => ({ message: '알 수 없는 서버 오류' }));
//           throw new Error(errorData.message || '프로필 저장 중 오류가 발생했습니다.');
//         }

//         console.log('프로필 데이터 저장 성공!');

//         setIsSubmitting(false);
//         setIsSuccess(true);

//         if (setIsOnboardingCompleted) {
//           setIsOnboardingCompleted(true);
//         }
//         const userId = localStorage.getItem('userId');
//         setOnboardingCompletedInLocalStorage(userId);

//         console.log('⏳ setTimeout 시작: 2초 뒤 모달 닫기 예정. (Time 0s)');

//         setTimeout(() => {
//           const userId = localStorage.getItem('userId');
//           const key = `onboarding_completed_${userId}`;
//           localStorage.setItem(key, 'true'); // 이미 되어있다면 생략 가능

//           window.location.href = '/'; // 메인페이지로 이동 (가장 안전함)
//         }, 2000);
//       } catch (err) {
//         console.error('저장 오류:', err);
//         setError(err.message || '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
//         setIsSubmitting(false); // 오류 발생 시 로딩 종료
//         setIsSuccess(false); // 실패 시 성공 상태는 당연히 false
//       }
//     },
//     // [onClose]

//     [setIsOnboardingCompleted]
//   );

//   const handleNextStep = useCallback(
//     data => {
//       // currentStep이 MODAL_STEPS.length를 벗어나는 경우 방지
//       if (currentStep >= MODAL_STEPS.length) {
//         return;
//       }

//       const stepKey = MODAL_STEPS[currentStep].key;
//       let updatedData = {};

//       // if (stepKey === 'welcome') {
//       // } else
//       if (stepKey === 'region' && data.city && data.district) {
//         let regionValue = '';

//         if (data.district === '전체') {
//           regionValue = data.city;
//         } else {
//           regionValue = `${data.city} ${data.district}`;
//         }
//         updatedData = { ...profileData, [stepKey]: regionValue };
//       } else if (stepKey === 'type' && data.type) {
//         updatedData = {
//           ...profileData,
//           type: data.type,
//           maritalStatus: data.maritalStatus,
//           major: data.major,
//           job: data.job,
//           school: data.school,
//           earnYN: data.annualIncome.earnYN,
//           earnMin: data.annualIncome.earnMin,
//           earnMax: data.annualIncome.earnMax,
//           sbiz: data.sbiz,
//         };
//       } else {
//         updatedData = { ...profileData, [stepKey]: data };
//       }

//       const newProfileData = { ...profileData, ...updatedData };
//       setProfileData(newProfileData);

//       // ⭐️ [수정] 마지막 질문 단계(InterestModal, index 4)일 때 API 호출을 시작하고 다음 단계(ResultModal, index 5)로 이동합니다.
//       if (currentStep === MODAL_STEPS.length - 2) {
//         // index 4 (InterestModal)
//         sendProfileToBackend(newProfileData); // API 호출 시작
//         setCurrentStep(prev => prev + 1); // index 5 (ResultModal)로 이동하여 화면 전환
//       }
//       // ResultModal(index 5)에서는 onNext를 호출하지 않습니다.
//       else if (currentStep < MODAL_STEPS.length - 1) {
//         // index 0-3
//         setCurrentStep(prev => prev + 1);
//       }
//     },
//     [currentStep, profileData, sendProfileToBackend]
//   );

//   const CurrentModalComponent = MODAL_STEPS[currentStep].component;

//   // ⭐️ [수정] ResultModal 렌더링 시점에 isSubmitting, isSuccess, error 상태를 ResultModal에 prop으로 전달합니다.
//   if (CurrentModalComponent === ResultModal) {
//     return (
//       <ResultModal
//         isSubmitting={isSubmitting}
//         isSuccess={isSuccess}
//         error={error}
//         // ResultModal은 onNext를 호출하지 않으므로 더미 함수 전달
//         onNext={() => {
//           console.log('ResultModal: No action on next.');
//         }}
//       />
//     );
//   }

//   // 오류 발생 시 오류 화면 표시 (ResultModal 단계 외에서 발생한 경우)
//   if (error) {
//     return (
//       <ErrorContainer>
//         <p>오류가 발생했습니다: {error}</p>
//         <CommonButton onClick={() => setError(null)}>다시 시도</CommonButton>
//       </ErrorContainer>
//     );
//   }

//   // 일반 온보딩 모달 렌더링 (WelcomeModal ~ InterestModal)
//   return <CurrentModalComponent onNext={handleNextStep} data={profileData} />;
// };

// export default OnboardingFlow;

// const ErrorContainer = styled.div`
//   /* 에러 UI 스타일 */
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   min-height: 200px;
//   text-align: center;
//   font-size: 1rem;
//   color: var(--color-danger);

//   & > button {
//     margin-top: 20px;
//   }
// `;

//둘러보기 수정
//zustand로 변경
import React, { useState, useCallback } from 'react';
import styled from 'styled-components';

import WelcomeModal from '../common/OnboardingModal/WelcomeModal';
import AgeModal from '../common/OnboardingModal/AgeModal';
import RegionModal from '../common/OnboardingModal/RegionModal';
import TypeModal from '../common/OnboardingModal/TypeModal';
import InterestModal from '../common/OnboardingModal/InterestModal';
import CommonButton from './CommonButton';
import ResultModal from './OnboardingModal/ResultModal';
import { useAuthStore } from '../../store/authStore';

const API_SAVE_PROFILE_URL = 'http://localhost:8080/api/v1/profile/save';

const MODAL_STEPS = [
  { component: WelcomeModal, key: 'welcome' }, // 0
  { component: AgeModal, key: 'age' }, // 1
  { component: RegionModal, key: 'region' }, // 2
  { component: TypeModal, key: 'type' }, // 3
  { component: InterestModal, key: 'interest' }, // 4 (API 호출 트리거)
  { component: ResultModal, key: 'result' }, // 5 (결과 화면 표시, 2초 지연 후 닫힘)
];

const getOnboardingKey = userId => {
  // ⭐️ 추가
  if (!userId) return '';
  return `onboarding_completed_${userId}`;
};

// 사용자 ID를 기반으로 온보딩 완료 상태를 기록합니다. (save 성공 시에만 사용)
const setOnboardingCompletedInLocalStorage = userId => {
  // ⭐️ 추가
  if (userId) {
    const userKey = getOnboardingKey(userId);
    localStorage.setItem(userKey, 'true');
    console.log(`✅ [localStorage] 사용자별 온보딩 완료 상태를 기록했습니다. (${userKey}: true)`);
  }
};

const OnboardingFlow = ({ setIsOnboardingCompleted }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [profileData, setProfileData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // ⭐️ 추가: 성공 상태 관리
  const [error, setError] = useState(null);
  const completeOnboarding = useAuthStore(state => state.completeOnboarding);

  const sendProfileToBackend = useCallback(
    async dataToSend => {
      // API 호출 시작 시, isSubmitting 상태를 true로 설정하여 ResultModal에 로딩 상태를 표시
      setIsSubmitting(true);
      setError(null);
      setIsSuccess(false);

      const jwtToken = useAuthStore.getState().jwtToken;

      if (!jwtToken) {
        setError('로그인 토큰을 찾을 수 없습니다. 다시 로그인해 주세요.');
        setIsSubmitting(false);
        return;
      }

      const regionValue = (dataToSend.region || '').trim();

      let interestString = dataToSend.interest;
      if (Array.isArray(dataToSend.interest)) {
        interestString = dataToSend.interest.join(',');
      } else if (!interestString) {
        interestString = ''; // interest 값이 null/undefined인 경우 빈 문자열 처리
      }

      const payload = {
        age: dataToSend.age,
        region: regionValue,
        type: dataToSend.type,
        maritalStatus: dataToSend.maritalStatus,
        // interest: dataToSend.interest,
        interest: interestString,
        major: dataToSend.major,
        job: dataToSend.job,
        school: dataToSend.school,
        earnYN: dataToSend.earnYN,
        earnMin: dataToSend.earnMin,
        earnMax: dataToSend.earnMax,
        sbiz: dataToSend.sbiz,
      };

      const jsonBody = JSON.stringify(payload);
      console.log('프로필 데이터 전송 시도:', payload);
      console.log('🚨 최종 JSON Body (Region 확인):', jsonBody);
      try {
        const response = await fetch(API_SAVE_PROFILE_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${jwtToken}`,
          },
          body: jsonBody,
        });

        if (!response.ok) {
          const errorData = await response
            .json()
            .catch(() => ({ message: '알 수 없는 서버 오류' }));
          throw new Error(errorData.message || '프로필 저장 중 오류가 발생했습니다.');
        }

        console.log('프로필 데이터 저장 성공!');

        setIsSubmitting(false);
        setIsSuccess(true);

        // if (setIsOnboardingCompleted) {
        //   setIsOnboardingCompleted(true);
        // }
        completeOnboarding(dataToSend);
        const userId = localStorage.getItem('userId');
        setOnboardingCompletedInLocalStorage(userId);

        console.log('⏳ setTimeout 시작: 2초 뒤 모달 닫기 예정. (Time 0s)');

        setTimeout(() => {
          // const userId = localStorage.getItem('userId');
          // const key = `onboarding_completed_${userId}`;
          // localStorage.setItem(key, 'true'); // 이미 되어있다면 생략 가능
          // window.location.href = '/'; // 메인페이지로 이동 (가장 안전함)
        }, 3000);
      } catch (err) {
        console.error('저장 오류:', err);
        setError(err.message || '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
        setIsSubmitting(false); // 오류 발생 시 로딩 종료
        setIsSuccess(false); // 실패 시 성공 상태는 당연히 false
      }
    },
    // [onClose]

    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setIsOnboardingCompleted]
  );

  const handleNextStep = useCallback(
    data => {
      // currentStep이 MODAL_STEPS.length를 벗어나는 경우 방지
      if (currentStep >= MODAL_STEPS.length) {
        return;
      }

      const stepKey = MODAL_STEPS[currentStep].key;
      let updatedData = {};

      // if (stepKey === 'welcome') {
      // } else
      if (stepKey === 'region' && data.city && data.district) {
        let regionValue = '';

        if (data.district === '전체') {
          regionValue = data.city;
        } else {
          regionValue = `${data.city} ${data.district}`;
        }
        updatedData = { ...profileData, [stepKey]: regionValue };
      } else if (stepKey === 'type' && data.type) {
        updatedData = {
          ...profileData,
          type: data.type,
          maritalStatus: data.maritalStatus,
          major: data.major,
          job: data.job,
          school: data.school,
          earnYN: data.annualIncome.earnYN,
          earnMin: data.annualIncome.earnMin,
          earnMax: data.annualIncome.earnMax,
          sbiz: data.sbiz,
        };
      } else {
        updatedData = { ...profileData, [stepKey]: data };
      }

      const newProfileData = { ...profileData, ...updatedData };
      setProfileData(newProfileData);

      // ⭐️ [수정] 마지막 질문 단계(InterestModal, index 4)일 때 API 호출을 시작하고 다음 단계(ResultModal, index 5)로 이동합니다.
      if (currentStep === MODAL_STEPS.length - 2) {
        // index 4 (InterestModal)
        sendProfileToBackend(newProfileData); // API 호출 시작
        setCurrentStep(prev => prev + 1); // index 5 (ResultModal)로 이동하여 화면 전환
      }
      // ResultModal(index 5)에서는 onNext를 호출하지 않습니다.
      else if (currentStep < MODAL_STEPS.length - 1) {
        // index 0-3
        setCurrentStep(prev => prev + 1);
      }
    },
    [currentStep, profileData, sendProfileToBackend]
  );

  const CurrentModalComponent = MODAL_STEPS[currentStep].component;

  // ⭐️ [수정] ResultModal 렌더링 시점에 isSubmitting, isSuccess, error 상태를 ResultModal에 prop으로 전달합니다.
  if (CurrentModalComponent === ResultModal) {
    return (
      <ResultModal
        isSubmitting={isSubmitting}
        isSuccess={isSuccess}
        error={error}
        // ResultModal은 onNext를 호출하지 않으므로 더미 함수 전달
        onNext={() => {
          console.log('ResultModal: No action on next.');
        }}
      />
    );
  }

  // 오류 발생 시 오류 화면 표시 (ResultModal 단계 외에서 발생한 경우)
  if (error) {
    return (
      <ErrorContainer>
        <p>오류가 발생했습니다: {error}</p>
        <CommonButton onClick={() => setError(null)}>다시 시도</CommonButton>
      </ErrorContainer>
    );
  }

  // 일반 온보딩 모달 렌더링 (WelcomeModal ~ InterestModal)
  return <CurrentModalComponent onNext={handleNextStep} data={profileData} />;
};

export default OnboardingFlow;

const ErrorContainer = styled.div`
  /* 에러 UI 스타일 */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  text-align: center;
  font-size: 1rem;
  color: var(--color-danger);

  & > button {
    margin-top: 20px;
  }
`;
