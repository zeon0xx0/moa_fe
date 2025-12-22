// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import { motion, AnimatePresence } from 'framer-motion';
// import SearchDefault from './SearchDefault';
// import SearchRegion from './SearchRegion';
// import useSearchStore from '../../../store/useSearchStore';
// import { getRegionCounts } from '../../../apis/welfareAPI';

// export default function SearchOverlay() {
//   const { isSearching, closeSearch, setKeyword } = useSearchStore();
//   const [view, setView] = useState('default');

//   const [regionCounts, setRegionCounts] = useState([]);

//   useEffect(() => {
//     if (isSearching) {
//       setKeyword('');
//       getRegionCounts().then(data => {
//         console.log('regionCounts:', data);
//         setRegionCounts(data);
//       });

//       setView('default'); // 검색창 열릴 때 항상 기본 화면
//     }
//   }, [isSearching, setKeyword]);

//   // 지역 선택 처리
//   const handleSelectRegion = region => {
//     console.log('선택됨:', region);

//     setView('default');
//     closeSearch();
//   };

//   return (
//     <AnimatePresence>
//       {isSearching && (
//         <Overlay key='searchOverlay'>
//           <ContentContainer
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.35, ease: 'easeInOut' }}
//           >
//             {view === 'default' && (
//               <SearchDefault
//                 closeSearch={closeSearch}
//                 regionCounts={regionCounts}
//                 goRegion={() => setView('region')}
//               />
//             )}

//             {view === 'region' && (
//               <SearchRegion regionCounts={regionCounts} onSelectRegion={handleSelectRegion} />
//             )}
//           </ContentContainer>
//         </Overlay>
//       )}
//     </AnimatePresence>
//   );
// }

// const Overlay = styled.div`
//   position: fixed;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100vh;
//   background-color: var(--color-bg-secondary);
//   display: flex;
//   justify-content: center;
//   z-index: 1000;
// `;

// const ContentContainer = styled(motion.div)`
//   width: 100%;
//   max-width: 480px;
//   background-color: white;
//   box-sizing: border-box;
// `;

//검색 상태관리
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import SearchDefault from './SearchDefault';
import SearchRegion from './SearchRegion';
import useSearchStore from '../../../store/useSearchStore';
import { getRegionCounts } from '../../../apis/welfareAPI';

export default function SearchOverlay() {
  const { isSearching, closeSearch, setKeyword } = useSearchStore();
  const [view, setView] = useState('default');

  const [regionCounts, setRegionCounts] = useState([]);

  useEffect(() => {
    if (isSearching) {
      // setKeyword('');
      getRegionCounts().then(data => {
        console.log('regionCounts:', data);
        setRegionCounts(data);
      });

      setView('default'); // 검색창 열릴 때 항상 기본 화면
    }
  }, [isSearching, setKeyword]);

  // 지역 선택 처리
  const handleSelectRegion = region => {
    console.log('선택됨:', region);

    setView('default');
    closeSearch();
  };

  return (
    <AnimatePresence>
      {isSearching && (
        <Overlay key='searchOverlay'>
          <ContentContainer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {view === 'default' && (
              <SearchDefault
                closeSearch={closeSearch}
                regionCounts={regionCounts}
                goRegion={() => setView('region')}
              />
            )}

            {view === 'region' && (
              <SearchRegion regionCounts={regionCounts} onSelectRegion={handleSelectRegion} />
            )}
          </ContentContainer>
        </Overlay>
      )}
    </AnimatePresence>
  );
}

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--color-bg-secondary);
  display: flex;
  justify-content: center;
  z-index: 1000;
`;

const ContentContainer = styled(motion.div)`
  width: 100%;
  max-width: 480px;
  background-color: white;
  box-sizing: border-box;
`;
