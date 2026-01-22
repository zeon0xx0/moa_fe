import styled from 'styled-components';
import FilterBar from './components/FilterBar';
import AllWelfareCardList from './components/AllWelfareCardList';
import Pagenation from '../../components/common/Pagenation';
import BottomSheet from '../../components/common/BottomSheet';
import CloseIcon from '../../assets/ic-closed.svg';
import CheckIcon from '../../assets/ic-check.svg';
import { useWelfareFilter } from '../../hooks/useWelfareFilter';
import useSearchStore from '../../store/useSearchStore';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { BROAD_REGIONS } from '../../constants/filters/regions/broadRegions';
import { FIELDS } from '../../constants/filters/fields';
import { SORTS } from '../../constants/filters/sorts';

const AllWelfarePage = () => {
  /** 기존 복지 필터 (검색 안 했을 때만 사용) */
  const { welfareData, currentPage, openSheet, filterLabels, handlers } = useWelfareFilter();
  /** 검색 결과 store */
  const { searchResult } = useSearchStore();

  const hasSearchResult = Array.isArray(searchResult.content) && searchResult.content.length > 0;

  const renderData = hasSearchResult ? searchResult : welfareData;

  const location = useLocation();
  const { resetSearch } = useSearchStore();

  useEffect(() => {
    // 메인 검색으로 들어온 게 아니면 검색 초기화
    if (!location.state) {
      resetSearch();
    }
  }, [location.key, location.state, resetSearch]);

  return (
    <AllWelfarePageContainer>
      <Title>{filterLabels.title}</Title>

      <FilterBar
        handleOpen={handlers.openSheet}
        region={filterLabels.region}
        field={filterLabels.field}
        array={filterLabels.array}
      />

      {/* ===== 리스트 ===== */}
      <AllWelfareCardList welfareData={renderData} />

      {/* ===== 페이지네이션 ===== */}
      {renderData?.totalPages > 1 && (
        <Pagenation
          currentPage={currentPage}
          totalPages={welfareData.totalPages}
          onPageChange={handlers.changePage}
        />
      )}

      {/* ===== BottomSheet ===== */}
      <BottomSheet
        isOpen={!!openSheet}
        onClose={handlers.closeSheet}
        height={SHEET_HEIGHT[openSheet] || '350px'}
      >
        <SheetHeader>
          <CloseButton onClick={handlers.closeSheet}>
            <img src={CloseIcon} alt='닫기' />
          </CloseButton>

          <SheetTitle>
            {openSheet === 'region' && '지역 선택'}
            {openSheet === 'field' && '분야 선택'}
            {openSheet === 'array' && '정렬 기준'}
          </SheetTitle>
        </SheetHeader>

        <OptionList>
          {FILTER_OPTIONS[openSheet]?.map(option => {
            const isActive = filterLabels[openSheet] === option;

            return (
              <Option
                key={option}
                $active={isActive}
                onClick={() => handlers.selectOption(openSheet, option)}
              >
                <span>{option}</span>
                {isActive && <img src={CheckIcon} alt='선택됨' />}
              </Option>
            );
          })}
        </OptionList>
      </BottomSheet>
    </AllWelfarePageContainer>
  );
};

const FILTER_OPTIONS = {
  region: BROAD_REGIONS,
  field: FIELDS,
  array: Object.values(SORTS),
};

const SHEET_HEIGHT = {
  region: '420px',
  field: '410px',
  array: '250px',
};
export default AllWelfarePage;

const AllWelfarePageContainer = styled.div`
  max-width: 480px;
  margin: 70px auto;
  padding: 16px;
  min-height: 100vh;
`;

const Title = styled.h2`
  margin-bottom: 24px;
  margin-top: 15px;
  font-size: 20px;
  font-weight: 600;
`;

const SheetHeader = styled.div`
  display: flex;
  padding: 16px;
  border-bottom: 1px solid #eee;
  position: relative;
`;

const CloseButton = styled.div`
  position: absolute;
  right: 16px;
  top: 12px;
  cursor: pointer;
`;

const SheetTitle = styled.span`
  margin: 0 auto;
  font-weight: 600;
  font-size: 17px;
`;

const OptionList = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Option = styled.div`
  font-size: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px;
  border-radius: 8px;
  cursor: pointer;
  background: ${props => (props.$active ? '#eef4ff' : '#f8f9fa')};
  color: ${props => (props.$active ? '#3b82f6' : '#333')};
  font-weight: ${props => (props.$active ? '600' : '400')};

  img {
    width: 18px;
  }
`;
