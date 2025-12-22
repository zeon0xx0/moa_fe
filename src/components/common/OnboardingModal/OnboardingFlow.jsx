// import React, { useState, useCallback } from 'react';

// import WelcomeModal from './WelcomeModal';
// import AgeModal from './AgeModal';
// import RegionModal from './RegionModal';
// import TypeModal from './TypeModal';
// import InterestModal from './InterestModal';
// import CommonButton from '../CommonButton';
// import { useAuthStore } from '../../../store/authStore';
// import { saveProfile } from '../../../apis/profileAPI';

// const MODAL_STEPS = [
//   { component: WelcomeModal, key: 'welcome' },
//   { component: AgeModal, key: 'age' },
//   { component: RegionModal, key: 'region' },
//   { component: TypeModal, key: 'type' },
//   { component: InterestModal, key: 'interest' },
// ];

// const OnboardingFlow = ({ onClose }) => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [profileData, setProfileData] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState(null);
//   const updateUser = useAuthStore(s => s.updateUser);

//   const sendProfileToBackend = useCallback(
//     async dataToSend => {
//       setIsSubmitting(true);
//       setError(null);

//       try {
//         await saveProfile(dataToSend);

//         updateUser({
//           ...dataToSend,
//           incomeCondition: {
//             earnYN: dataToSend.earnYN,
//             earnMin: dataToSend.earnMin,
//             earnMax: dataToSend.earnMax,
//           },
//         });
//         onClose();
//       } catch (error) {
//         setError(error.message || '프로필 저장 중 오류 발생');
//       } finally {
//         setIsSubmitting(false);
//       }
//     },
//     [updateUser, onClose]
//   );

//   const handleNextStep = useCallback(
//     data => {
//       const stepKey = MODAL_STEPS[currentStep].key;
//       let updated = { ...profileData };

//       if (stepKey == 'welcome') {
//         setProfileData(updated);
//       } else if (stepKey === 'region') {
//         updated.region = data.district === '전체' ? data.city : `${data.city} ${data.district}`;
//       } else if (stepKey === 'type') {
//         updated = {
//           ...updated,
//           type: data.type,
//           maritalStatus: data.maritalStatus,
//           major: data.major,
//           job: data.job,
//           school: data.school,
//           earnYN: data.annualIncome?.earnYN,
//           earnMin: data.annualIncome?.earnMin,
//           earnMax: data.annualIncome?.earnMax,
//           sbiz: data.sbiz,
//         };
//       } else {
//         updated[stepKey] = data;
//       }

//       setProfileData(updated);

//       if (currentStep === MODAL_STEPS.length - 1) {
//         sendProfileToBackend(updated);
//       } else {
//         setCurrentStep(prev => prev + 1);
//       }
//     },
//     [currentStep, profileData, sendProfileToBackend]
//   );

//   const CurrentModal = MODAL_STEPS[currentStep].component;

//   if (isSubmitting) return <div>정보를 저장 중입니다...</div>;

//   if (error)
//     return (
//       <div>
//         오류 발생: {error}
//         <CommonButton onClick={() => setError(null)}>다시 시도</CommonButton>
//       </div>
//     );

//   return <CurrentModal onNext={handleNextStep} data={profileData} />;
// };

// export default OnboardingFlow;
