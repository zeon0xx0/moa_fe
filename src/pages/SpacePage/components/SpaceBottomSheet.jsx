// //사용자 현재 위치
// import React, { useRef, useState } from 'react';
// import CommonButton from '../../../components/common/CommonButton';
// import BottomSheet from '../../../components/common/BottomSheet';
// import styled from 'styled-components';
// import Dropdown from '../../../components/common/DropDown';

// const SpaceBottomSheet = ({
//   allSpaces,
//   selectedProvince,
//   setSelectedProvince,
//   selectedCity,
//   setSelectedCity,
//   citiesInProvince,
//   setSelectedSpace,
//   expandLevel,
//   setExpandLevel,
//   isOpen,
//   setIsOpen,
//   map,
// }) => {
//   const [provinceOpen, setProvinceOpen] = useState(false);
//   const [cityOpen, setCityOpen] = useState(false);
//   const PROVINCES = [
//     '전체',
//     '서울',
//     '부산',
//     '대구',
//     '인천',
//     '광주',
//     '대전',
//     '울산',
//     '세종',
//     '경기',
//     '강원',
//     '충북',
//     '충남',
//     '전북',
//     '전남',
//     '경북',
//     '경남',
//     '제주',
//   ];
//   const handleSpaceClick = space => {
//     console.log('클릭된 공간 정보:', space);
//     if (map && space.latitude && space.longitude) {
//       const { kakao } = window;
//       const coords = new kakao.maps.LatLng(space.latitude, space.longitude);
//       map.panTo(coords);
//       setSelectedSpace(space);
//     } else {
//       console.warn('이 공간은 위도/경도 정보가 없습니다.');
//     }
//   };

//   const filteredSpaces = allSpaces.filter(space => {
//     const isProvinceMatch = selectedProvince === '전체' || space.province === selectedProvince;

//     const isCityMatch = selectedCity === '전체' || space.city === selectedCity;

//     return isProvinceMatch && isCityMatch;
//   });

//   const spaceList = filteredSpaces.map(space => ({
//     // name: space.centerName,
//     // address: space.roadAddress,
//     // contact: space.contact,
//     // homepageUrl: space.homepageUrl,
//     ...space,
//   }));
//   const startY = useRef(0);
//   const currentY = useRef(0);
//   const sheetRef = useRef(null);

//   const handleTouchStart = e => (startY.current = e.touches[0].clientY);
//   const handleTouchMove = e => (currentY.current = e.touches[0].clientY);
//   const handleTouchEnd = () => {
//     const deltaY = currentY.current - startY.current;

//     // 위로 드래그
//     if (deltaY < -30) {
//       setExpandLevel(prev => {
//         if (prev === 'small') return 'medium';
//         if (prev === 'medium') return 'large';
//         return 'large';
//       });
//     }

//     // 아래로 드래그
//     if (deltaY > 30) {
//       setExpandLevel(prev => {
//         if (prev === 'large') return 'medium';
//         if (prev === 'medium') return 'small';
//         return 'small';
//       });
//     }
//   };
//   const isDropdownOpen = provinceOpen || cityOpen;

//   return (
//     <SheetWrapper ref={sheetRef}>
//       <BottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)} expandLevel={expandLevel}>
//         <SheetContainer>
//           <DragArea
//             onTouchStart={handleTouchStart}
//             onTouchMove={handleTouchMove}
//             onTouchEnd={handleTouchEnd}
//           >
//             <Handle />
//           </DragArea>

//           {/* 시/도 드롭다운 UI 추가 */}
//           <FilterWrapper
//             onTouchStart={e => e.stopPropagation()}
//             onTouchMove={e => e.stopPropagation()}
//             onTouchEnd={e => e.stopPropagation()}
//           >
//             <Dropdown
//               value={selectedProvince}
//               onChange={setSelectedProvince}
//               options={PROVINCES}
//               expandLevel={expandLevel}
//               portalTarget={sheetRef}
//               setOpenState={setProvinceOpen}
//             />

//             <Dropdown
//               value={selectedCity}
//               onChange={setSelectedCity}
//               options={citiesInProvince}
//               disabled={selectedProvince === '전체'}
//               expandLevel={expandLevel}
//               portalTarget={sheetRef}
//               setOpenState={setCityOpen}
//             />
//             <SpaceCount>청년 공간 ({filteredSpaces.length}개)</SpaceCount>
//           </FilterWrapper>
//           <SpaceListContainer
//             onTouchStart={e => e.stopPropagation()}
//             onTouchMove={e => e.stopPropagation()}
//             onTouchEnd={e => e.stopPropagation()}
//             style={{ pointerEvents: isDropdownOpen ? 'none' : 'auto' }}
//           >
//             <ul>
//               {spaceList.map((space, index) => (
//                 <ListItem key={index} onClick={() => handleSpaceClick(space)}>
//                   <strong>{space.centerName}</strong>
//                   <br />
//                   <span>
//                     {space.roadAddress} {space.detailAddress}
//                   </span>
//                   {space.contact && (
//                     <>
//                       <br />
//                       <span className='contact'>📞 {space.contact}</span>
//                     </>
//                   )}
//                 </ListItem>
//               ))}
//             </ul>
//           </SpaceListContainer>
//         </SheetContainer>
//       </BottomSheet>
//     </SheetWrapper>
//   );
// };

// export default SpaceBottomSheet;
// const ListItem = styled.li`
//   padding: 12px 0;
//   border-bottom: 1px solid #eee;
//   cursor: pointer;
//   line-height: 1.4;

//   &:hover {
//     background-color: #f9f9f9;
//   }

//   .contact {
//     color: #007bff;
//     font-size: 0.9em;
//   }
// `;
// const SheetWrapper = styled.div`
//   position: fixed;
//   bottom: 0;
//   width: 100%;
//   max-width: 480px;
//   z-index: 1000;
//   left: 50%;
//   transform: translateX(-50%);
//   pointer-events: auto;
// `;

// const SheetContainer = styled.div`
//   width: 100%;
//   max-width: 480px;
//   display: flex;
//   flex-direction: column;
//   pointer-events: auto;
//   border-radius: 16px 16px 0 0;
// `;

// const DragArea = styled.div`
//   padding: 10px 0;
//   margin-top: 8px;
//   width: 100%;
//   cursor: grab;
//   touch-action: none;
// `;

// const Handle = styled.div`
//   width: 40px;
//   height: 4px;
//   border-radius: 2px;
//   background-color: #ccc;
//   margin: 8px auto;
//   margin-bottom: 10px;
//   pointer-events: auto;
//   cursor: grab;
// `;

// const SpaceListContainer = styled.div`
//   padding: 16px;
//   overflow-y: auto;
//   max-height: 400px;

//   h3 {
//     margin-bottom: 10px;
//     font-size: 16px;
//   }

//   ul {
//     list-style: none;
//     padding: 0;
//   }

//   li {
//     padding: 8px 0;
//     border-bottom: 1px solid #eee;
//   }
// `;

// const FilterWrapper = styled.div`
//   display: flex;
//   gap: 12px;
//   padding: 16px;
//   padding-bottom: 0;

//   background-color: white;
//   position: relative;
//   z-index: 10;
// `;

// const SpaceCount = styled.span`
//   font-size: 14px;
//   color: #666;
//   margin-left: auto;
//   white-space: nowrap;
//   margin-top: 10px;
// `;

//검색 구현
import React, { useRef, useState } from 'react';
import CommonButton from '../../../components/common/CommonButton';
import BottomSheet from '../../../components/common/BottomSheet';
import styled from 'styled-components';
import Dropdown from '../../../components/common/DropDown';

const SpaceBottomSheet = ({
  allSpaces,
  selectedProvince,
  setSelectedProvince,
  selectedCity,
  setSelectedCity,
  citiesInProvince,
  setSelectedSpace,
  expandLevel,
  setExpandLevel,
  isOpen,
  setIsOpen,
  map,
  searchResults,
}) => {
  const [provinceOpen, setProvinceOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const PROVINCES = [
    '전체',
    '서울',
    '부산',
    '대구',
    '인천',
    '광주',
    '대전',
    '울산',
    '세종',
    '경기',
    '강원',
    '충북',
    '충남',
    '전북',
    '전남',
    '경북',
    '경남',
    '제주',
  ];
  const handleSpaceClick = space => {
    console.log('클릭된 공간 정보:', space);
    if (map && space.latitude && space.longitude) {
      const { kakao } = window;
      const coords = new kakao.maps.LatLng(space.latitude, space.longitude);
      map.panTo(coords);
      setSelectedSpace(space);
    } else {
      console.warn('이 공간은 위도/경도 정보가 없습니다.');
    }
  };

  //검색 결과가 있다면 그것 사용
  let finalSpaces = [];
  if (searchResults && searchResults.length > 0) {
    finalSpaces = searchResults;
  } else {
    //검색 결과 없으면 기존 필터 적용
    const filteredSpaces = allSpaces.filter(space => {
      const isProvinceMatch = selectedProvince === '전체' || space.province === selectedProvince;

      const isCityMatch = selectedCity === '전체' || space.city === selectedCity;

      return isProvinceMatch && isCityMatch;
    });
    finalSpaces = filteredSpaces;
  }

  // const spaceList = filteredSpaces.map(space => ({
  //   // name: space.centerName,
  //   // address: space.roadAddress,
  //   // contact: space.contact,
  //   // homepageUrl: space.homepageUrl,
  //   ...space,
  // }));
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

          {/* 시/도 드롭다운 UI 추가 */}
          <Top>
            <FilterWrapper
              onTouchStart={e => e.stopPropagation()}
              onTouchMove={e => e.stopPropagation()}
              onTouchEnd={e => e.stopPropagation()}
              onClick={e => e.stopPropagation()}
              onMouseDown={e => e.stopPropagation()}
              disabled={searchResults.length > 0}
            >
              <Dropdown
                value={selectedProvince}
                onChange={setSelectedProvince}
                options={PROVINCES}
                expandLevel={expandLevel}
                portalTarget={sheetRef}
                setOpenState={setProvinceOpen}
                disabled={searchResults && searchResults.length > 0}
              />

              <Dropdown
                value={selectedCity}
                onChange={setSelectedCity}
                options={citiesInProvince}
                expandLevel={expandLevel}
                portalTarget={sheetRef}
                setOpenState={setCityOpen}
                disabled={selectedProvince === '전체' || searchResults.length > 0}
              />
            </FilterWrapper>
            <SpaceCount>청년 공간 ({finalSpaces.length}개)</SpaceCount>
          </Top>
          <SpaceListContainer
            onTouchStart={e => e.stopPropagation()}
            onTouchMove={e => e.stopPropagation()}
            onTouchEnd={e => e.stopPropagation()}
            style={{ pointerEvents: isDropdownOpen ? 'none' : 'auto' }}
          >
            <ul>
              {finalSpaces.map((space, index) => (
                <ListItem key={index} onClick={() => handleSpaceClick(space)}>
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
