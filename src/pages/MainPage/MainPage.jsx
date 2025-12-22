// import React, { useEffect } from 'react';
// import MainBanner from './components/MainBanner';
// import Header from '../../components/common/Header';
// import styled from 'styled-components';
// import useSearchStore from '../../store/useSearchStore';
// import { AnimatePresence, motion } from 'framer-motion';
// import SearchOverlay from './components/SearchOverlay';

// const MainPage = () => {
//   const { isSearching, setKeyword } = useSearchStore();

//   // 🔥 메인페이지에서 검색창이 열릴 때만 검색어 초기화
//   useEffect(() => {
//     if (isSearching) {
//       setKeyword(''); // ⭐ 이전 검색어 싹 비워줌!
//     }
//   }, [isSearching, setKeyword]);
//   return (
//     <PageWrapper>
//       <PageContainer>
//         <Header showLogo showAlarm />
//         <MainBanner />
//       </PageContainer>

//       <AnimatePresence>
//         {isSearching && (
//           <OverlayMotion
//             key='searchOverlay'
//             initial={{ y: '100%' }}
//             animate={{ y: 0 }}
//             exit={{ y: '100%' }}
//             transition={{ duration: 0.35, ease: 'easeInOut' }}
//           >
//             <SearchOverlay />
//           </OverlayMotion>
//         )}
//       </AnimatePresence>
//     </PageWrapper>
//   );
// };

// export default MainPage;

// const PageWrapper = styled.div`
//   position: relative;
//   width: 100%;
//   height: 100%;
// `;

// const PageContainer = styled.div`
//   display: flex;
//   flex-direction: column;
// `;

// const OverlayMotion = styled(motion.div)`
//   position: fixed;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100vh;
//   background: white;
//   z-index: 9999;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// `;

//zustand로 변경
import React, { useEffect } from 'react';
import MainBanner from './components/MainBanner';
import Header from '../../components/common/Header';
import styled from 'styled-components';
import useSearchStore from '../../store/useSearchStore';
import { AnimatePresence, motion } from 'framer-motion';
import SearchOverlay from './components/SearchOverlay';
import OnboardingFlow from '../../components/common/OnboardingFlow';

const MainPage = () => {
  //const { showOnboarding, isAuthenticated } = useAuthStore();
  const { isSearching, setKeyword } = useSearchStore();

  // 🔥 메인페이지에서 검색창이 열릴 때만 검색어 초기화
  useEffect(() => {
    if (isSearching) {
      setKeyword(''); // ⭐ 이전 검색어 싹 비워줌!
    }
  }, [isSearching, setKeyword]);
  return (
    <PageWrapper>
      <PageContainer>
        <Header showLogo showAlarm />
        <MainBanner />
      </PageContainer>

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
        {/* {isAuthenticated && showOnboarding && <OnboardingFlow />} */}
      </AnimatePresence>
    </PageWrapper>
  );
};

export default MainPage;

const PageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
`;

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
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
