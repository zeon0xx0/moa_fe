import React from 'react';
import FullModalLayout from '../FullModalLayout';
import styled from 'styled-components';
import CommonButton from '../CommonButton'; // CommonButton 임포트 추가

const ResultModal = ({ onNext, isSubmitting, isSuccess, error }) => {
  let titleText = '맞춤형 서비스 처리 중...';
  let mainMessage = '맞춤 복지 정보를 찾기 위해 프로필을 저장하고 있습니다.';

  if (error) {
    titleText = '오류 발생';
    mainMessage = `데이터 저장 중 오류가 발생했습니다.`;
  } else if (isSuccess) {
    titleText = '프로필 저장 완료';
    mainMessage = '프로필 저장이 완료되었습니다! 잠시 후 메인 페이지로 이동합니다.';
  } else if (isSubmitting) {
    // 기본 상태 (로딩 중)
  } else {
    // ResultModal에 진입했지만 아직 API 호출이 시작되지 않은 경우 (거의 발생하지 않음)
    mainMessage = '잠시만 기다려 주세요.';
  }

  return (
    <FullModalLayout
      title={<>{titleText}</>}
      // onNext를 더미 함수로 전달하고 disabled를 true로 설정하여 기본 버튼을 비활성화합니다.
      onNext={onNext}
      disabled={true}
      // ResultModal에서는 onNext 버튼을 사용하지 않으므로 항상 비활성화
    >
      <MainText>
        {mainMessage}
        {error && <ErrorText>{error}</ErrorText>}
      </MainText>
      {isSubmitting && <Spinner />} {/* 로딩 중일 때 스피너를 표시합니다. */}
      <Spacer />
      {/* ⭐️ [추가] 에러 시에만 '다시 시도' 버튼을 보여주도록 처리 */}
      {error && (
        <ErrorFooter>
          {/* onClick에 setError(null) 대신, 페이지 새로고침을 통해 Onboarding Flow를 재시작하도록 처리 */}
          <CommonButton onClick={() => window.location.reload()}>다시 시도</CommonButton>
        </ErrorFooter>
      )}
    </FullModalLayout>
  );
};

export default ResultModal;

// ⭐️ [추가] 로딩 스피너 컴포넌트 (ResultModal 내부에서 사용)
const Spinner = styled.div`
  margin: 20px auto;
  border: 4px solid #f3f3f3;
  border-top: 4px solid var(--color-brand-primary);
  border-radius: 50%;
  width: 30px;
  height: 30px;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

const ErrorFooter = styled.div`
  text-align: center;
  padding-bottom: 20px;
`;

const AgeInput = styled.input`
  width: 100px;
  height: 50px;
  font-size: var(--font-size-24);
  text-align: right;
  border: none;
  border-bottom: 2px solid var(--color-brand-primary);
  outline: none;
  font-weight: var(--font-weight-bold);

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  &[type='number'] {
    -moz-appearance: textfield;
  }
`;

const AgeUnit = styled.span`
  font-size: var(--font-size-24);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
`;

const ErrorText = styled.p`
  color: var(--color-status-danger);
  font-size: var(--font-size-14);
  text-align: center;
`;

const MainText = styled.p`
  /* 텍스트를 모달 중앙이나 눈에 띄게 배치하기 위한 스타일 */
  font-size: var(--font-size-18);
  font-weight: var(--font-weight-medium);
  text-align: center;
  margin-top: 50px;
  color: var(--color-text-secondary);
  line-height: 1.6;
`;

const Spacer = styled.div`
  /* 버튼이 하단에 위치하도록 공간을 채워주는 역할 */
  flex-grow: 1;
  min-height: 100px;
`;
