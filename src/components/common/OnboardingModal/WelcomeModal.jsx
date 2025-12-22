import React from 'react';
import FullModalLayout from '../FullModalLayout';
import styled from 'styled-components';

const WelcomeModal = ({ onNext }) => {
  const handleNext = () => {
    onNext({});
  };

  return (
    <FullModalLayout
      title={<>🎉 MOA에 오신 걸 환영합니다!</>}
      onNext={handleNext}
      // 안내 모달이므로 버튼은 기본적으로 활성화 상태입니다.
      disabled={false}
    >
      <MainText>맞춤형 복지 서비스를 위해 질문에 응해주세요</MainText>
      <Spacer /> {/* 레이아웃을 위해 빈 공간을 추가합니다. */}
    </FullModalLayout>
  );
};

export default WelcomeModal;

const InputContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  // padding: 30px 0;
  margin-top: 50px;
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
