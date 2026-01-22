import React, { useMemo, useRef, useState } from 'react';
import BottomSheet from '../../../components/common/BottomSheet';
import styled from 'styled-components';
import Dropdown from '../../../components/common/DropDown';

const SpaceBottomSheet = ({
  spaces,
  count,
  disableFilters,

  provinces,
  selectedProvince,
  selectedCity,
  citiesInProvince,
  onProvinceChange,
  onCityChange,

  onSelectSpace,
  map,

  expandLevel,
  setExpandLevel,
  isOpen,
  setIsOpen,
}) => {
  const [provinceOpen, setProvinceOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);

  const startY = useRef(0);
  const currentY = useRef(0);
  const sheetRef = useRef(null);

  const handleTouchStart = e => (startY.current = e.touches[0].clientY);
  const handleTouchMove = e => (currentY.current = e.touches[0].clientY);

  const handleTouchEnd = () => {
    const deltaY = currentY.current - startY.current;

    // 위로 드래그
    if (deltaY < -30) {
      setExpandLevel(prev => {
        if (prev === 'small') return 'medium';
        if (prev === 'medium') return 'large';
        return 'large';
      });
    }

    // 아래로 드래그
    if (deltaY > 30) {
      setExpandLevel(prev => {
        if (prev === 'large') return 'medium';
        if (prev === 'medium') return 'small';
        return 'small';
      });
    }
  };

  const isDropdownOpen = provinceOpen || cityOpen;

  const safeSpaces = useMemo(() => (Array.isArray(spaces) ? spaces : []), [spaces]);

  const handleSpaceClick = space => {
    if (map && space?.latitude && space?.longitude) {
      const { kakao } = window;
      const coords = new kakao.maps.LatLng(space.latitude, space.longitude);
      map.panTo(coords);
    }
    onSelectSpace?.(space);
  };

  return (
    <SheetWrapper ref={sheetRef}>
      <BottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)} expandLevel={expandLevel}>
        <SheetContainer>
          <DragArea
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <Handle />
          </DragArea>

          <Top>
            <FilterWrapper
              onTouchStart={e => e.stopPropagation()}
              onTouchMove={e => e.stopPropagation()}
              onTouchEnd={e => e.stopPropagation()}
              onClick={e => e.stopPropagation()}
              onMouseDown={e => e.stopPropagation()}
              disabled={disableFilters}
            >
              <Dropdown
                value={selectedProvince}
                onChange={onProvinceChange}
                options={provinces}
                expandLevel={expandLevel}
                portalTarget={sheetRef}
                setOpenState={setProvinceOpen}
                disabled={disableFilters}
              />

              <Dropdown
                value={selectedCity}
                onChange={onCityChange}
                options={citiesInProvince}
                expandLevel={expandLevel}
                portalTarget={sheetRef}
                setOpenState={setCityOpen}
                disabled={selectedProvince === '전체' || disableFilters}
              />
            </FilterWrapper>

            <SpaceCount>청년 공간 ({count}개)</SpaceCount>
          </Top>

          <SpaceListContainer
            onTouchStart={e => e.stopPropagation()}
            onTouchMove={e => e.stopPropagation()}
            onTouchEnd={e => e.stopPropagation()}
            style={{ pointerEvents: isDropdownOpen ? 'none' : 'auto' }}
          >
            <ul>
              {safeSpaces.map((space, index) => (
                <ListItem
                  key={`${space.centerName || 'space'}-${space.latitude || 'lat'}-${space.longitude || 'lng'}-${index}`}
                  onClick={() => handleSpaceClick(space)}
                >
                  <strong>{space.centerName}</strong>
                  <br />
                  <span>
                    {space.roadAddress} {space.detailAddress}
                  </span>
                  {space.contact && (
                    <>
                      <br />
                      <span className='contact'>📞 {space.contact}</span>
                    </>
                  )}
                </ListItem>
              ))}
            </ul>
          </SpaceListContainer>
        </SheetContainer>
      </BottomSheet>
    </SheetWrapper>
  );
};

export default SpaceBottomSheet;

const ListItem = styled.li`
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  line-height: var(--line-height-24);

  &:hover {
    background-color: #f9f9f9;
  }

  .contact {
    color: #007bff;
    font-size: 0.9em;
  }
`;
const SheetWrapper = styled.div`
  position: fixed;
  bottom: 0;
  width: 100%;
  max-width: 480px;
  z-index: 1000;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: auto;
`;

const SheetContainer = styled.div`
  width: 100%;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  pointer-events: auto;
  border-radius: 16px 16px 0 0;
`;

const DragArea = styled.div`
  padding: 10px 0;
  margin-top: 8px;
  width: 100%;
  cursor: grab;
  touch-action: none;
`;

const Handle = styled.div`
  width: 40px;
  height: 4px;
  border-radius: 2px;
  background-color: #ccc;
  margin: 8px auto;
  margin-bottom: 10px;
  pointer-events: auto;
  cursor: grab;
`;

const Top = styled.div`
  display: flex;
  flex-direction: space-between;
`;

const SpaceListContainer = styled.div`
  padding: 16px;
  overflow-y: auto;
  max-height: 400px;

  h3 {
    margin-bottom: 10px;
    font-size: 16px;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    padding: 8px 0;
    border-bottom: 1px solid #eee;
  }
`;

const FilterWrapper = styled.div`
  display: flex;
  gap: 12px;
  padding: 16px;
  padding-bottom: 0;

  background-color: white;
  position: relative;
  z-index: 10;

  ${({ disabled }) =>
    disabled &&
    `
      opacity: 0.7;
      pointer-events: none;
      cursor: not-allowed;
}
`}
`;

const SpaceCount = styled.span`
  font-size: var(--font-size-14);
  color: #666;
  margin-left: 40px;
  white-space: nowrap;
  margin-top: 25px;
`;
