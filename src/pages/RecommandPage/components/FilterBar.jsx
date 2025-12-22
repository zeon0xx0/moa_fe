import React from 'react';
import styled from 'styled-components';
import CommonButton from '../../../components/common/CommonButton';

// ⭐️ prop으로 selectedCategory와 onCategoryClick을 받습니다.
const FilterBar = ({ selectedCategory, onCategoryClick = () => {} }) => {
  // 🔹 실제 백엔드에서 필터 목록을 가져와야 하지만, 현재는 임시 목록을 사용
  const filters = ['전체', '주거', '교육', '참여권리', '지역'];

  return (
    <FilterContainer>
      {filters.map(filter => (
        <CommonButton
          key={filter}
          type='default'
          size='large'
          shape='round'
          // ⭐️ 현재 선택된 카테고리와 일치하는 경우 'filled' 타입으로 표시
          buttonType={selectedCategory === filter ? 'filled' : 'default'}
          // ⭐️ 클릭 시 부모 컴포넌트의 핸들러 호출
          onClick={() => onCategoryClick(filter)}
        >
          {filter}
        </CommonButton>
      ))}
    </FilterContainer>
  );
};

export default FilterBar;

const FilterContainer = styled.div`
  display: flex;
  gap: 8px;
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
