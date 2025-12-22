import React, { useState, useEffect, useCallback } from 'react';
import SpaceMap from './components/SpaceMap';
import SpaceBottomSheet from './components/SpaceBottomSheet';
import WelfareCard from '../../components/common/WelfareCard';
import styled from 'styled-components';
import SearchIcon from '../../assets/ic-search-gray.svg';
import Input from '../../components/common/Input';
import useSearch from '../../hooks/useSearch';
import CommonButton from '../../components/common/CommonButton';

const SpacePage = () => {
  const [selectedSpace, setSelectedSpace] = useState(null);

  const [allSpaces, setAllSpaces] = useState([]);
  const [selectedProvince, setSelectedProvince] = useState('전체');

  const [selectedCity, setSelectedCity] = useState('전체');

  const [citiesInProvince, setCitiesInProvince] = useState([]);

  const [map, setMap] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  const [expandLevel, setExpandLevel] = useState('medium');
  const [isSheetOpen, setIsSheetOpen] = useState(true);
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = useCallback(
    keyword => {
      if (!keyword.trim()) {
        setSearchResults([]);
        setSelectedSpace(null);
        return;
      }
      const filtered = allSpaces.filter(space =>
        space.centerName.toLowerCase().includes(keyword.toLowerCase())
      );
      setSearchResults(filtered);
      setSelectedSpace(null);

      if (filtered.length > 0 && map) {
        const first = filtered[0];
        const { kakao } = window;
        map.panTo(new kakao.maps.LatLng(first.latitude, first.longitude));
      }
    },
    [allSpaces, map, setSearchResults, setSelectedSpace]
  );

  const {
    keyword: searchKeyword,
    handleChange,
    handleKeyDown,
    handleClickSearch,
  } = useSearch(handleSearch);

  useEffect(() => {
    if (selectedProvince === '전체') {
      setCitiesInProvince([]);
      setSelectedCity('전체');
      return;
    }
    const cities = allSpaces
      .filter(space => space.province === selectedProvince)
      .map(space => space.city)
      .filter((city, index, self) => self.indexOf(city) === index);

    setCitiesInProvince(['전체', ...cities]);
    setSelectedCity('전체');
  }, [selectedProvince, allSpaces]);

  useEffect(() => {
    if (!searchKeyword.trim()) {
      handleSearch(''); // 내부에서 searchResults=[], selectedSpace=null 처리됨
    }
  }, [searchKeyword, handleSearch]);
  return (
    <SpaceWrapper>
      <SpaceContainer>
        <SearchBarWrapper
          onClick={e => e.stopPropagation()}
          onMouseDown={e => e.stopPropagation()}
          onTouchMove={e => e.stopPropagation()}
          onTouchStart={e => e.stopPropagation()}
          onTouchEnd={e => e.stopPropagation()}
        >
          <StyledInput
            type='text'
            placeholder='찾고 싶은 공간을 검색하세요'
            icon={<img src={SearchIcon} alt='검색' />}
            value={searchKeyword}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onClick={e => {
              e.stopPropagation(); // 지도 클릭 막기
              handleClickSearch();
            }}
            onMouseDown={e => e.stopPropagation()}
          />
        </SearchBarWrapper>
        <SpaceMap
          setSelectedSpace={setSelectedSpace}
          setAllSpaces={setAllSpaces}
          setMap={setMap}
          map={map}
          expandLevel={expandLevel}
          isSheetOpen={isSheetOpen}
          userLocation={userLocation}
          setUserLocation={setUserLocation}
          onMarkerClick={space => {
            setSelectedSpace(space);
            setIsSheetOpen(false);
          }}
          onEmptyClick={() => {
            setSelectedSpace(null);
            setExpandLevel('medium');
            setTimeout(() => setIsSheetOpen(true), 0);
          }}
        />

        {selectedSpace ? (
          <BottomCardContainer>
            <WelfareCard
              title={selectedSpace.centerName}
              description={`${selectedSpace.roadAddress} (${selectedSpace.detailAddress})`}
              width='100%'
              height='200px'
              showLikeButton={false}
            >
              {selectedSpace.homepageUrl && (
                <CommonButton
                  type='primary'
                  size='large'
                  block
                  onClick={e => {
                    e.stopPropagation();
                    window.open(selectedSpace.homepageUrl, '_blank');
                  }}
                  style={{
                    width: '100%',
                    marginTop: '12px',
                    borderRadius: '10px',
                    height: '44px',
                  }}
                >
                  홈페이지 바로가기
                </CommonButton>
              )}
            </WelfareCard>
          </BottomCardContainer>
        ) : (
          <SpaceBottomSheet
            allSpaces={allSpaces}
            selectedProvince={selectedProvince}
            setSelectedProvince={setSelectedProvince}
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
            citiesInProvince={citiesInProvince}
            setSelectedSpace={setSelectedSpace}
            map={map}
            expandLevel={expandLevel}
            setExpandLevel={setExpandLevel}
            isOpen={isSheetOpen}
            setIsOpen={setIsSheetOpen}
            searchResults={searchResults}
          />
        )}
      </SpaceContainer>
    </SpaceWrapper>
  );
};

export default SpacePage;

const SpaceWrapper = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  height: 100vh;
  box-sizing: border-box;
  background-color: var(--color-bg-tertiary);
  overflow: hidden;
`;

const SpaceContainer = styled.div`
  position: relative;
  width: 100%;
  // height: 100vh;
  flex: 1;
  overflow: hidden;
`;

const BottomCardContainer = styled.div`
  position: fixed;
  bottom: 80px;
  left: 0;
  right: 0;
  margin: 0 auto;
  width: 100%;
  max-width: 480px;
  padding: 16px;
  box-sizing: border-box;
  z-index: 1000;
  animation: slideUp 0.3s ease-out;

  @keyframs slideUp {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;

const SearchBarWrapper = styled.div`
  position: absolute;
  margin-top: 60px;
  top: 20px;
  left: 16px;
  right: 16px;
  z-index: 2000;
  pointer-events: auto;
`;

const StyledInput = styled(Input)`
  width: 100%;
  margin-bottm: 10px;
  font-size: var(--font-size-14);

  input {
    border: none;
    border-radius: 15px;
    width: 100%;
    background-color: white;
    border: 2px solid #e0e0e0;
  }
`;
