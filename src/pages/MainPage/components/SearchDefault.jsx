import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import Input from '../../../components/common/Input';
import BackIcon from '../../../assets/ic-back.svg';
import SearchIcon from '../../../assets/ic-search.svg';
import CommonButton from '../../../components/common/CommonButton';
import SearchRegion from './SearchRegion';
import { AnimatePresence, motion } from 'framer-motion';
import { useWelfareStore } from '../../../store/welfareStore';
import { useNavigate } from 'react-router-dom';
import useSearchStore from '../../../store/useSearchStore';

function SearchDefault({ closeSearch, regionCounts }) {
  const { welfareData, fetchPolicies } = useWelfareStore();
  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('');
  const { keyword, setKeyword } = useSearchStore();
  const navigate = useNavigate();

  const handleSearch = () => {
    const formattedTitle = keyword.trim().replace(/\s+/g, ',');
    navigate('/allwelfare', {
      state: {
        // keyword: keyword,
        title: formattedTitle,
        region: selectedRegion,
      },
    });
  };

  useEffect(() => {
    fetchPolicies(0, {
      region: '',
      lclsfNm: '',
      array: 'frstRegDt_desc', // AllWelfarePage 기본 정렬 그대로
    });
  }, [fetchPolicies]);

  useEffect(() => {
    if (isRegionOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isRegionOpen]);

  console.log('welfareData', welfareData.content);
  return (
    <Container>
      {/* 상단 검색 입력 */}
      <TopBar>
        <BackButton onClick={closeSearch}>
          <img src={BackIcon} alt='뒤로가기' />
        </BackButton>
        <StyledInput
          type='text'
          placeholder='여기에 복지 검색'
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          icon={<img src={SearchIcon} alt='검색' />}
        />
      </TopBar>

      <Underline />
      <BottomBar>
        <FilterCard onClick={() => setIsRegionOpen(!isRegionOpen)}>
          <Label>지역</Label>
          <SelectedText>{selectedRegion || ''}</SelectedText>
        </FilterCard>

        <AnimatePresence>
          {isRegionOpen && (
            <AccordionMotion
              key='region-dropdown'
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <AccordionInner>
                <SearchRegion
                  regionCounts={regionCounts}
                  selectedRegion={selectedRegion}
                  onSelectRegion={region => {
                    setSelectedRegion(region);
                    setIsRegionOpen(false);
                  }}
                  onReset={() => {
                    setSelectedRegion('');
                    setIsRegionOpen(false);
                  }}
                />
              </AccordionInner>
            </AccordionMotion>
          )}
        </AnimatePresence>
      </BottomBar>
      <DetailWrapper>
        <Bottom>
          <CommonButton type='primary' size='large' block onClick={handleSearch}>
            검색
          </CommonButton>
        </Bottom>
      </DetailWrapper>
    </Container>
  );
}

export default SearchDefault;

const DetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  gap: 15px;
  justify-content: center;
  align-items: center;
  margin-top: 70px;
`;

const Container = styled.div`
  width: 100%;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  max-width: 480px;
`;

const TopBar = styled.div`
  margin-top: 15px;
  margin-bottom: 15px;
  margin-right: 15px;
  display: flex;
  gap: 5px;
  align-items: center;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  margin-left: 7px;
  img {
    width: 24px;
    height: 24px;
  }
`;

const StyledInput = styled(Input)`
  width: 100%;
  margin-bottm: 10px;
  font-size: var(--font-size-14);

  input {
    border: none;
    border-radius: 15px;
    width: 100%;
    background-color: var(--color-bg-secondary);
  }
`;

const Underline = styled.div`
  border-bottom: 1px solid var(--color-bg-tertiary);
  margin-top: 2px;
`;

const BottomBar = styled.div`
  padding: 16px;
`;

const FilterCard = styled.div`
  width: 100%;
  max-width: 480px;
  background: white;
  margin-top: 18px;
  padding: 20px 16px;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
`;

const SelectedText = styled.div`
  font-size: var(--font-size-14);
  color: #666;
`;

const Label = styled.div`
  font-size: var(--font-size-14);
  font-weight: var(--font-weight-semibold);
`;

const Bottom = styled.div`
  width: 100%;
  max-width: 480px;
  height: 74px;
  display: flex;
  padding: 0 12px;
  z-index: 2000;
  justify-content: space-around;
  align-items: center;
  border-top: 1px solid var(--color-border-primary);
  background-color: var(--color-bg-primary);
  position: fixed;
  bottom: 0;
  justify-content: center;
  align-items: center;
`;

const AccordionMotion = styled(motion.div)`
  width: 100%;
  margin-top: 12px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

const AccordionInner = styled.div`
  padding: 16px;
`;
