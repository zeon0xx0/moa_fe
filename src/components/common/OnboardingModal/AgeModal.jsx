import React, { useState } from 'react';
import FullModalLayout from '../FullModalLayout';
import styled from 'styled-components';

const AgeModal = ({ onNext }) => {
  const [inputValue, setInputValue] = useState('');
  const [hasError, setHasError] = useState(false);

  const isValidAge = value => {
    if (!value || value.trim() === '') return false;

    const number = parseInt(value, 10);
    return !isNaN(number) && number >= 18 && number <= 39;
  };

  const handleChange = e => {
    const value = e.target.value.slice(0, 2);
    setInputValue(value);

    if (!isValidAge(value)) {
      setHasError(true);
    } else {
      setHasError(false);
    }
  };

  const handleNext = () => {
    const ageNumber = parseInt(inputValue, 10);
    if (isValidAge(inputValue)) {
      onNext(ageNumber);
    }
  };

  const disabled = !isValidAge(inputValue);

  return (
    <FullModalLayout
      title={
        <>
          👋 당신의 나이를 입력해
          <br />
          주세요!
        </>
      }
      onNext={handleNext}
      disabled={disabled}
    >
      <InputContainer>
        <AgeUnit>만</AgeUnit>
        <AgeInput
          type='number'
          value={inputValue}
          // 두 자리 수 나이만 입력받도록 제한
          onChange={handleChange}
        />
        <AgeUnit>세</AgeUnit>
      </InputContainer>
      {hasError && <ErrorText>18~39세 사이로 입력해 주세요.</ErrorText>}
    </FullModalLayout>
  );
};

export default AgeModal;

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
