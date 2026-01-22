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
import { useWelfareStore } from '../../store/welfareStore';
import { saveMyProfile } from '../../apis/profileApi';

const MODAL_STEPS = [
  { component: WelcomeModal, key: 'welcome' },
  { component: AgeModal, key: 'age' },
  { component: RegionModal, key: 'region' },
  { component: TypeModal, key: 'type' },
  { component: InterestModal, key: 'interest' },
  { component: ResultModal, key: 'result' },
];

const OnboardingFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [profileData, setProfileData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);
  const completeOnboarding = useAuthStore(state => state.completeOnboarding);
  const resetRecommendation = useWelfareStore(state => state.resetRecommendation);

  const sendProfileToBackend = useCallback(
    async dataToSend => {
      setIsSubmitting(true);
      setError(null);
      setIsSuccess(false);

      const regionValue = (dataToSend.region || '').trim();

      let interestString = dataToSend.interest;
      if (Array.isArray(dataToSend.interest)) {
        interestString = dataToSend.interest.join(',');
      } else if (!interestString) {
        interestString = '';
      }

      const payload = {
        age: dataToSend.age,
        region: regionValue,
        type: dataToSend.type,
        maritalStatus: dataToSend.maritalStatus,
        interest: interestString,
        major: dataToSend.major,
        job: dataToSend.job,
        school: dataToSend.school,
        earnYN: dataToSend.earnYN,
        earnMin: dataToSend.earnMin,
        earnMax: dataToSend.earnMax,
        sbiz: dataToSend.sbiz,
      };
      console.log('📤 온보딩 프로필 payload:', payload);

      try {
        await saveMyProfile(payload);

        console.log('프로필 데이터 저장 성공!');

        setIsSubmitting(false);
        setIsSuccess(true);

        completeOnboarding();
        resetRecommendation();
        console.log('[ONBOARDING] resetRecommendation 호출');

        console.log('✅ 온보딩 프로필 저장 성공');
      } catch (err) {
        console.error('❌ 온보딩 프로필 저장 실패:', err);
        setError(err?.message || '프로필 저장 중 오류가 발생했습니다.');
        setIsSubmitting(false);
        setIsSuccess(false);
      }
    },
    [completeOnboarding, resetRecommendation]
  );

  const handleNextStep = useCallback(
    data => {
      // currentStep이 MODAL_STEPS.length를 벗어나는 경우 방지
      if (currentStep >= MODAL_STEPS.length) {
        return;
      }

      const stepKey = MODAL_STEPS[currentStep].key;
      let updatedData = {};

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
