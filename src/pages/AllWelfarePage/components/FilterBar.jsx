import React from 'react';
import CommonButton from '../../../components/common/CommonButton';
import styled from 'styled-components';

const renderFilterLabel = arr => {
  if (!arr || arr.length === 0) return null;
  if (arr.length === 1) return arr[0];
  return `${arr[0]} 외 ${arr.length - 1}개`;
};

const FilterBar = ({ handleOpen, region, field, array }) => {
  return (
    <FilterBarContainer>
      <CommonButton onClick={() => handleOpen('region')} type='default' size='large' shape='round'>
        {renderFilterLabel(region) || '지역'}
      </CommonButton>
      <CommonButton onClick={() => handleOpen('feild')} type='default' size='large' shape='round'>
        {renderFilterLabel(field) || '관련분야'}
      </CommonButton>
      <CommonButton onClick={() => handleOpen('array')} type='default' size='large' shape='round'>
        {renderFilterLabel(array) || '정렬'}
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
