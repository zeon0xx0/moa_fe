import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import SearchDefault from './SearchDefault';
import SearchRegion from './SearchRegion';
import useSearchStore from '../../../store/useSearchStore';
import { getRegionCounts } from '../../../apis/welfareApi';

export default function SearchOverlay() {
  const { isSearching, closeSearch } = useSearchStore();
  const [regionCounts, setRegionCounts] = useState([]);

  useEffect(() => {
    if (!isSearching) return;

    getRegionCounts()
      .then(data => setRegionCounts(data))
      .catch(() => setRegionCounts({}));
  }, [isSearching]);

  return (
    <AnimatePresence>
      {isSearching && (
        <Overlay>
          <ContentContainer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <SearchDefault closeSearch={closeSearch} regionCounts={regionCounts} />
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
