import React, { useEffect } from 'react';
import MainBanner from './components/MainBanner';
import Header from '../../components/common/Header';
import styled from 'styled-components';
import useSearchStore from '../../store/useSearchStore';
import { AnimatePresence, motion } from 'framer-motion';
import SearchOverlay from './components/SearchOverlay';
import CategoryMenu from './components/CategoryMenu';
import PopularWelfare from './components/PopularWelfare';
import RecommandWelfare from './components/RecommandWelfare';
import YouthSpace from './components/YouthSpace';
import SearchIcon from '../../assets/ic-search.svg';
import Input from '../../components/common/Input';

const MainPage = () => {
  const { isSearching, setKeyword, openSearch } = useSearchStore();

  // 메인페이지에서 검색창이 열릴 때만 검색어 초기화
  useEffect(() => {
    if (isSearching) {
      setKeyword(''); // 이전 검색어 비움
    }
  }, [isSearching, setKeyword]);
  return (
    <PageWrapper>
      <Header showLogo showAlarm />
      {/* 검색 인풋 */}
      <FirstSection>
        <StyledInput
          type='text'
          placeholder='찾고 싶은 복지를 검색하세요'
          icon={<img src={SearchIcon} alt='검색' />}
          readOnly
          onClick={openSearch}
        />
        <MainBanner />
        <CategoryMenu />
      </FirstSection>
      <SecondSection>
        <PopularWelfare />
      </SecondSection>
      <ThirdSection>
        <RecommandWelfare />
      </ThirdSection>
      <FourthSection>
        <YouthSpace />
      </FourthSection>

      <AnimatePresence>
        {isSearching && (
          <OverlayMotion
            key='searchOverlay'
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <SearchOverlay />
          </OverlayMotion>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

export default MainPage;

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 66px;
`;

const OverlayMotion = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: white;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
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

const FirstSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 10px;
  padding: 15px;
`;

const SecondSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
  background-color: var(--color-bg-secondary);
`;

const ThirdSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
`;

const FourthSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
  background-color: var(--color-bg-secondary);
`;
