import React from 'react';
import CommonButton from '../../../components/common/CommonButton';
import styled from 'styled-components';

const FilterBar = ({ handleOpen, region, field, array }) => {
  return (
    <FilterBarContainer>
      <CommonButton onClick={() => handleOpen('region')} type='default' size='large' shape='round'>
        {region || '지역'}
      </CommonButton>

      <CommonButton onClick={() => handleOpen('field')} type='default' size='large' shape='round'>
        {field || '관련분야'}
      </CommonButton>

      <CommonButton onClick={() => handleOpen('array')} type='default' size='large' shape='round'>
        {array || '정렬'}
      </CommonButton>
    </FilterBarContainer>
  );
};

export default FilterBar;

const FilterBarContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  overflow-x: auto;
  padding-bottom: 4px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    flex-shrink: 0;
  }
`;
