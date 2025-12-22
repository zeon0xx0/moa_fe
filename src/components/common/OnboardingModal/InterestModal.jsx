import React, { useState } from 'react';
import FullModalLayout from '../FullModalLayout';
import styled from 'styled-components';
import CommonButton from '../CommonButton';

const INTEREST_OPTIONS = ['일자리', '복지문화', '주거', '참여권리', '교육'];

const InterestModal = ({ onNext }) => {
  const [selected, setSelected] = useState([]);

  const toggleInterest = option => {
    setSelected(prev =>
      prev.includes(option) ? prev.filter(item => item !== option) : [...prev, option]
    );
  };

  return (
    <FullModalLayout
      title='🎯 관심 분야를 선택해주세요!'
      onNext={() => onNext(selected)}
      disabled={selected.length === 0}
    >
      <OptionContainer>
        {INTEREST_OPTIONS.map(option => (
          <OptionButton
            key={option}
            type={selected.includes(option) ? 'primary' : 'default'}
            shape='round'
            onClick={() => toggleInterest(option)}
          >
            {option}
          </OptionButton>
        ))}
      </OptionContainer>
    </FullModalLayout>
  );
};

export default InterestModal;

const OptionContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 35px;
`;

const OptionButton = styled(CommonButton)`
  min-width: 120px;
  height: 44px;
`;
