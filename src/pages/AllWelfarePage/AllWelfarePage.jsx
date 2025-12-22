// import React, { useEffect, useState } from 'react';
// import { useLocation, useNavigationType } from 'react-router-dom';
// import styled from 'styled-components';

// // 공통 컴포넌트 및 아이콘
// import FilterBar from './components/FilterBar';
// import AllWelfareCardList from './components/AllWelfareCardList';
// import Pagenation from '../../components/common/Pagenation';
// import BottomSheet from '../../components/common/BottomSheet';
// import CommonButton from '../../components/common/CommonButton';
// import CloseIcon from '../../assets/ic-closed.svg';
// import CheckIcon from '../../assets/ic-check.svg';

// // 스토어
// import { useWelfareStore } from '../../store/welfareStore';

// const AllWelfarePage = () => {
//   const location = useLocation();
//   const navigationType = useNavigationType();

//   // 1. openSheet 사용: 경고 해결 및 BottomSheet 제어
//   const [openSheet, setOpenSheet] = useState(null);

//   const { filterParams, setFilterParams, welfareData, currentPage, setCurrentPage, fetchPolicies } =
//     useWelfareStore();

//   const title = location.state?.title || '';
//   const region = location.state?.region || '';

//   // 초기 유입 시 검색어/지역 동기화
//   useEffect(() => {
//     if (navigationType !== 'POP' && (title || region)) {
//       setFilterParams({ title: title, region: region });
//     }
//   }, [title, region, navigationType, setFilterParams]);

//   // 🌟 핵심: 필터 파라미터나 페이지가 바뀌면 자동으로 fetchPolicies 호출
//   // Postman 테스트 시의 4가지 파라미터를 백엔드로 전송하는 시점입니다.
//   useEffect(() => {
//     fetchPolicies(currentPage, filterParams);
//   }, [filterParams, currentPage, fetchPolicies]);

//   const handlePageChange = page => {
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleOpen = type => setOpenSheet(type);
//   const handleClose = () => setOpenSheet(null);

//   // 2. handleSelectOption 사용: 옵션 선택 시 스토어 값을 바꾸고 시트를 닫음
//   const handleSelectOption = (type, option) => {
//     const nextParams = { ...filterParams };

//     if (type === 'region') nextParams.region = option === '전국' ? '' : option;
//     if (type === 'feild') nextParams.feild = option;
//     if (type === 'array') {
//       const mapping = {
//         최신순: 'frstRegDt_desc',
//         마감일순: 'aplyYmd_asc',
//         인기순: 'viewCntDiff_desc',
//       };
//       nextParams.array = mapping[option];
//     }

//     setFilterParams(nextParams);
//     handleClose();
//   };

//   // UI용 정렬 라벨 변환
//   const getActiveOptionLabel = type => {
//     if (type === 'array') {
//       const mapping = {
//         frstRegDt_desc: '최신순',
//         aplyYmd_asc: '마감일순',
//         viewCntDiff_desc: '인기순',
//       };
//       return mapping[filterParams.array] || '최신순';
//     }
//     if (type === 'region') return filterParams.region || '전국';
//     if (type === 'feild') return filterParams.feild || '분야';
//     return '';
//   };

//   const getOptions = () => {
//     if (openSheet === 'region')
//       return ['전국', '서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산'];
//     if (openSheet === 'feild') return ['일자리', '주거', '교육', '복지문화', '참여권리'];
//     if (openSheet === 'array') return ['최신순', '인기순', '마감일순'];
//     return [];
//   };

//   return (
//     <AllWelfarePageContainer>
//       <Title>
//         {filterParams.title
//           ? `"${filterParams.title}" 검색 결과 ✨`
//           : '모든 복지 정책을 찾아보세요! 🔍'}
//       </Title>

//       <FilterBar
//         handleOpen={handleOpen}
//         region={filterParams.region ? [filterParams.region] : []}
//         field={filterParams.feild ? [filterParams.feild] : []}
//         array={[getActiveOptionLabel('array')]}
//       />

//       <AllWelfareCardList welfareData={welfareData} />

//       {welfareData.totalPages > 1 && (
//         <Pagenation
//           currentPage={currentPage}
//           totalPages={welfareData.totalPages}
//           onPageChange={handlePageChange}
//         />
//       )}

//       {/* 🌟 BottomSheet 구현: openSheet 및 handleSelectOption 경고 해결 🌟 */}
//       <BottomSheet isOpen={!!openSheet} onClose={handleClose} height='400px'>
//         <SheetHeader>
//           <CloseButton onClick={handleClose}>
//             <img src={CloseIcon} alt='닫기' />
//           </CloseButton>
//           <SheetTitle>
//             {openSheet === 'region' && '지역 선택'}
//             {openSheet === 'feild' && '분야 선택'}
//             {openSheet === 'array' && '정렬 기준'}
//           </SheetTitle>
//         </SheetHeader>
//         <OptionList>
//           {getOptions().map((option, index) => (
//             <Option
//               key={index}
//               $active={
//                 getActiveOptionLabel(openSheet) === option || filterParams[openSheet] === option
//               }
//               onClick={() => handleSelectOption(openSheet, option)}
//             >
//               <span>{option}</span>
//               {(getActiveOptionLabel(openSheet) === option ||
//                 filterParams[openSheet] === option) && <img src={CheckIcon} alt='선택됨' />}
//             </Option>
//           ))}
//         </OptionList>
//       </BottomSheet>
//     </AllWelfarePageContainer>
//   );
// };

// export default AllWelfarePage;

// /** * Styled Components
//  */
// const AllWelfarePageContainer = styled.div`
//   max-width: 480px;
//   margin: 70px auto;
//   padding: 16px;
//   min-height: 100vh;
// `;

// const Title = styled.h2`
//   margin-bottom: 24px;
//   margin-top: 15px;
//   font-size: 20px;
//   font-weight: 600;
// `;

// const SheetHeader = styled.div`
//   display: flex;
//   padding: 16px;
//   border-bottom: 1px solid #eee;
//   position: relative;
// `;

// const CloseButton = styled.div`
//   position: absolute;
//   right: 16px;
//   cursor: pointer;
// `;

// const SheetTitle = styled.span`
//   margin: 0 auto;
//   font-weight: 600;
//   font-size: 18px;
// `;

// const OptionList = styled.div`
//   padding: 16px;
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
// `;

// const Option = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   padding: 14px;
//   border-radius: 8px;
//   cursor: pointer;
//   background: ${props => (props.$active ? '#eef4ff' : '#f8f9fa')};
//   color: ${props => (props.$active ? '#3b82f6' : '#333')};
//   font-weight: ${props => (props.$active ? '600' : '400')};

//   img {
//     width: 18px;
//   }
// `;

//지민님 코드
// import React, { useEffect, useState } from 'react';
// import { Navigate, useLocation, useNavigationType } from 'react-router-dom';
// import styled from 'styled-components';

// // 공통 컴포넌트 및 아이콘
// import FilterBar from './components/FilterBar';
// import AllWelfareCardList from './components/AllWelfareCardList';
// import Pagenation from '../../components/common/Pagenation';
// import BottomSheet from '../../components/common/BottomSheet';
// import CommonButton from '../../components/common/CommonButton';
// import CloseIcon from '../../assets/ic-closed.svg';
// import CheckIcon from '../../assets/ic-check.svg';
// import SearchIcon from '../../assets/ic-search.svg';
// // 스토어
// import { useWelfareStore } from '../../store/welfareStore';

// const AllWelfarePage = () => {
//   const location = useLocation();
//   const navigationType = useNavigationType();

//   // 1. openSheet 사용: 경고 해결 및 BottomSheet 제어
//   const [openSheet, setOpenSheet] = useState(null);

//   const {
//     filterParams,
//     setFilterParams,
//     welfareData,
//     currentPage,
//     setCurrentPage,
//     fetchPolicies,
//     resetFilters,
//   } = useWelfareStore();

//   //   const title = location.state?.title || '';
//   //   const region = location.state?.region || '';

//   //   // 초기 유입 시 검색어/지역 동기화
//   //   useEffect(() => {
//   //     if (navigationType !== 'POP' && (title || region)) {
//   //       setFilterParams({ title: title, region: region });
//   //     }
//   //   }, [title, region, navigationType, setFilterParams]);
//   const title = location.state?.title || '';
//   const region = location.state?.region || '';
//   const feild = location.state?.feild || '';
//   // 🌟 location.state에서 상세 페이지 복귀 플래그 확인 (상세 페이지에서 설정해야 함)
//   const fromDetail = location.state?.fromDetail === true;

//   // 🌟 [수정된 로직] 초기 유입 시 검색어/지역 동기화 및 조건부 필터 초기화
//   useEffect(() => {
//     // ----------------------------------------------------
//     // Case 1: 상세 페이지 → 뒤로 가기 (POP + fromDetail 플래그가 있는 경우)
//     // ----------------------------------------------------
//     // 필터 상태를 스토어에 의해 그대로 유지합니다.
//     if (navigationType === 'POP' && fromDetail) {
//       return;
//     }

//     // ----------------------------------------------------
//     // Case 2: 모든 다른 경우 (새로운 진입, 다른 페이지 → 뒤로 가기 등)
//     // ----------------------------------------------------

//     // 1. 먼저 필터 상태를 초기화
//     resetFilters();

//     // 2. 초기화 후, location.state에 검색어/지역이 있다면 (검색 결과 페이지로 진입하는 경우) 다시 세팅
//     if (title || region || feild) {
//       setFilterParams({ title: title, region: region, feild: feild });
//     }
//   }, [navigationType, fromDetail, title, region, feild, setFilterParams, resetFilters]);
//   // 🌟 핵심: 필터 파라미터나 페이지가 바뀌면 자동으로 fetchPolicies 호출
//   // Postman 테스트 시의 4가지 파라미터를 백엔드로 전송하는 시점입니다.
//   useEffect(() => {
//     fetchPolicies(currentPage, filterParams);
//   }, [filterParams, currentPage, fetchPolicies]);

//   const handlePageChange = page => {
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleOpen = type => setOpenSheet(type);
//   const handleClose = () => setOpenSheet(null);

//   // 2. handleSelectOption 사용: 옵션 선택 시 스토어 값을 바꾸고 시트를 닫음
//   const handleSelectOption = (type, option) => {
//     const nextParams = { ...filterParams };

//     if (type === 'region') nextParams.region = option === '전국' ? '' : option;
//     if (type === 'feild') nextParams.feild = option;
//     if (type === 'array') {
//       const mapping = {
//         최신순: 'frstRegDt_desc',
//         마감일순: 'aplyYmd_asc',
//         인기순: 'viewCntDiff_desc',
//       };
//       nextParams.array = mapping[option];
//     }

//     setFilterParams(nextParams);
//     handleClose();
//   };

//   // UI용 정렬 라벨 변환
//   const getActiveOptionLabel = type => {
//     if (type === 'array') {
//       const mapping = {
//         frstRegDt_desc: '최신순',
//         aplyYmd_asc: '마감일순',
//         viewCntDiff_desc: '인기순',
//       };
//       return mapping[filterParams.array] || '최신순';
//     }
//     if (type === 'region') return filterParams.region || '전국';
//     if (type === 'feild') return filterParams.feild || '분야';
//     return '';
//   };

//   const getOptions = () => {
//     if (openSheet === 'region')
//       return ['전국', '서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산'];
//     if (openSheet === 'feild') return ['일자리', '주거', '교육', '복지문화', '참여권리'];
//     if (openSheet === 'array') return ['최신순', '인기순', '마감일순'];
//     return [];
//   };

//   return (
//     <AllWelfarePageContainer>
//       <Title>
//         {filterParams.title
//           ? `"${filterParams.title}" 검색 결과 ✨`
//           : '모든 복지 정책을 찾아보세요! 🔍'}
//       </Title>

//       <FilterBar
//         handleOpen={handleOpen}
//         region={filterParams.region ? [filterParams.region] : []}
//         field={filterParams.feild ? [filterParams.feild] : []}
//         array={[getActiveOptionLabel('array')]}
//       />

//       <AllWelfareCardList welfareData={welfareData} />

//       {welfareData.totalPages > 1 && (
//         <Pagenation
//           currentPage={currentPage}
//           totalPages={welfareData.totalPages}
//           onPageChange={handlePageChange}
//         />
//       )}

//       {/* 🌟 BottomSheet 구현: openSheet 및 handleSelectOption 경고 해결 🌟 */}
//       <BottomSheet isOpen={!!openSheet} onClose={handleClose} height='400px'>
//         <SheetHeader>
//           <CloseButton onClick={handleClose}>
//             <img src={CloseIcon} alt='닫기' />
//           </CloseButton>
//           <SheetTitle>
//             {openSheet === 'region' && '지역 선택'}
//             {openSheet === 'feild' && '분야 선택'}
//             {openSheet === 'array' && '정렬 기준'}
//           </SheetTitle>
//         </SheetHeader>
//         <OptionList>
//           {getOptions().map((option, index) => (
//             <Option
//               key={index}
//               $active={
//                 getActiveOptionLabel(openSheet) === option || filterParams[openSheet] === option
//               }
//               onClick={() => handleSelectOption(openSheet, option)}
//             >
//               <span>{option}</span>
//               {(getActiveOptionLabel(openSheet) === option ||
//                 filterParams[openSheet] === option) && <img src={CheckIcon} alt='선택됨' />}
//             </Option>
//           ))}
//         </OptionList>
//       </BottomSheet>
//     </AllWelfarePageContainer>
//   );
// };

// export default AllWelfarePage;

// /** * Styled Components
//  */
// const AllWelfarePageContainer = styled.div`
//   max-width: 480px;
//   margin: 70px auto;
//   padding: 16px;
//   min-height: 100vh;
// `;

// const Title = styled.h2`
//   margin-bottom: 24px;
//   margin-top: 15px;
//   font-size: 20px;
//   font-weight: 600;
// `;

// const SheetHeader = styled.div`
//   display: flex;
//   padding: 16px;
//   border-bottom: 1px solid #eee;
//   position: relative;
// `;

// const CloseButton = styled.div`
//   position: absolute;
//   right: 16px;
//   cursor: pointer;
// `;

// const SheetTitle = styled.span`
//   margin: 0 auto;
//   font-weight: 600;
//   font-size: 18px;
// `;

// const OptionList = styled.div`
//   padding: 16px;
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
// `;

// const Option = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   padding: 14px;
//   border-radius: 8px;
//   cursor: pointer;
//   background: ${props => (props.$active ? '#eef4ff' : '#f8f9fa')};
//   color: ${props => (props.$active ? '#3b82f6' : '#333')};
//   font-weight: ${props => (props.$active ? '600' : '400')};

//   img {
//     width: 18px;
//   }
// `;

//검색 상태관리 수정
import React, { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigationType } from 'react-router-dom';
import styled from 'styled-components';

// 공통 컴포넌트 및 아이콘
import FilterBar from './components/FilterBar';
import AllWelfareCardList from './components/AllWelfareCardList';
import Pagenation from '../../components/common/Pagenation';
import BottomSheet from '../../components/common/BottomSheet';
import CommonButton from '../../components/common/CommonButton';
import CloseIcon from '../../assets/ic-closed.svg';
import CheckIcon from '../../assets/ic-check.svg';
import SearchIcon from '../../assets/ic-search.svg';
// 스토어
import { useWelfareStore } from '../../store/welfareStore';
import useSearchStore from '../../store/useSearchStore';

const AllWelfarePage = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const { resetKeyword } = useSearchStore();
  const { resetWelfareData } = useWelfareStore();

  // 1. openSheet 사용: 경고 해결 및 BottomSheet 제어
  const [openSheet, setOpenSheet] = useState(null);

  const {
    filterParams,
    setFilterParams,
    welfareData,
    currentPage,
    setCurrentPage,
    fetchPolicies,
    resetFilters,
  } = useWelfareStore();

  //   const title = location.state?.title || '';
  //   const region = location.state?.region || '';

  //   // 초기 유입 시 검색어/지역 동기화
  //   useEffect(() => {
  //     if (navigationType !== 'POP' && (title || region)) {
  //       setFilterParams({ title: title, region: region });
  //     }
  //   }, [title, region, navigationType, setFilterParams]);
  const title = location.state?.title || '';
  const region = location.state?.region || '';
  const feild = location.state?.feild || '';
  // 🌟 location.state에서 상세 페이지 복귀 플래그 확인 (상세 페이지에서 설정해야 함)
  const fromDetail = location.state?.fromDetail === true;

  // 🌟 [수정된 로직] 초기 유입 시 검색어/지역 동기화 및 조건부 필터 초기화
  useEffect(() => {
    // ----------------------------------------------------
    // Case 1: 상세 페이지 → 뒤로 가기 (POP + fromDetail 플래그가 있는 경우)
    // ----------------------------------------------------
    // 필터 상태를 스토어에 의해 그대로 유지합니다.
    if (navigationType === 'POP' && fromDetail) {
      return;
    }

    // ----------------------------------------------------
    // Case 2: 모든 다른 경우 (새로운 진입, 다른 페이지 → 뒤로 가기 등)
    // ----------------------------------------------------

    // 1. 먼저 필터 상태를 초기화
    resetWelfareData();
    resetFilters();
    if (!title) {
      resetKeyword(); // 검색해서 들어온 경우(keyword 유지)
    }

    // 2. 초기화 후, location.state에 검색어/지역이 있다면 (검색 결과 페이지로 진입하는 경우) 다시 세팅
    if (title || region || feild) {
      setFilterParams({ title: title, region: region, feild: feild });

      // 검색 조건으로 강제 fetch
      fetchPolicies(1, {
        title,
        region,
        feild,
        array: 'frstRegDt_desc',
      });
      return;
    }

    // 🔥 일반 첫 진입: AllWelfare 초기 리스트 강제 실행
    fetchPolicies(1, {
      region: '',
      feild: '',
      title: '',
      array: 'frstRegDt_desc',
    });
  }, [
    navigationType,
    fromDetail,
    title,
    region,
    feild,
    setFilterParams,
    resetFilters,
    resetKeyword,
    resetWelfareData,
    fetchPolicies,
  ]);
  // 🌟 핵심: 필터 파라미터나 페이지가 바뀌면 자동으로 fetchPolicies 호출
  // Postman 테스트 시의 4가지 파라미터를 백엔드로 전송하는 시점입니다.
  useEffect(() => {
    fetchPolicies(currentPage, filterParams);
  }, [filterParams, currentPage, fetchPolicies]);

  const handlePageChange = page => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpen = type => setOpenSheet(type);
  const handleClose = () => setOpenSheet(null);

  // 2. handleSelectOption 사용: 옵션 선택 시 스토어 값을 바꾸고 시트를 닫음
  const handleSelectOption = (type, option) => {
    const nextParams = { ...filterParams };

    if (type === 'region') nextParams.region = option === '전국' ? '' : option;
    if (type === 'feild') nextParams.feild = option === '전체' ? '' : option;
    if (type === 'array') {
      const mapping = {
        최신순: 'frstRegDt_desc',
        마감일순: 'aplyYmd_asc',
        인기순: 'viewCntDiff_desc',
      };
      nextParams.array = mapping[option];
    }

    setFilterParams(nextParams);
    handleClose();
  };

  // UI용 정렬 라벨 변환
  const getActiveOptionLabel = type => {
    if (type === 'array') {
      const mapping = {
        frstRegDt_desc: '최신순',
        aplyYmd_asc: '마감일순',
        viewCntDiff_desc: '인기순',
      };
      return mapping[filterParams.array] || '최신순';
    }
    if (type === 'region') return filterParams.region || '전국';
    if (type === 'feild') return filterParams.feild || '전체';
    return '';
  };

  const getOptions = () => {
    if (openSheet === 'region')
      return [
        '전국',
        '강원',
        '경기',
        '경남',
        '경북',
        '광주',
        '대구',
        '대전',
        '부산',
        '서울',
        '세종',
        '울산',
        '인천',
        '전남',
        '전북',
        '제주',
        '충남',
        '충북',
      ];
    if (openSheet === 'feild') return ['전체', '일자리', '주거', '교육', '복지문화', '참여권리'];
    if (openSheet === 'array') return ['최신순', '인기순', '마감일순'];
    return [];
  };

  const SHEET_HEIGHT = {
    region: '420px',
    feild: '410px',
    array: '250px',
  };
  return (
    <AllWelfarePageContainer>
      <Title>
        {filterParams.title
          ? `"${filterParams.title}" 검색 결과 ✨`
          : '모든 복지 정책을 찾아보세요! 🔍'}
      </Title>
      <FilterBar
        handleOpen={handleOpen}
        region={[getActiveOptionLabel('region')]}
        field={[getActiveOptionLabel('feild')]}
        array={[getActiveOptionLabel('array')]}
      />

      <AllWelfareCardList welfareData={welfareData} />

      {welfareData.totalPages > 1 && (
        <Pagenation
          currentPage={currentPage}
          totalPages={welfareData.totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {/* 🌟 BottomSheet 구현: openSheet 및 handleSelectOption 경고 해결 🌟 */}
      <BottomSheet
        isOpen={!!openSheet}
        onClose={handleClose}
        height={SHEET_HEIGHT[openSheet] || '350px'}
      >
        <SheetHeader>
          <CloseButton onClick={handleClose}>
            <img src={CloseIcon} alt='닫기' />
          </CloseButton>
          <SheetTitle>
            {openSheet === 'region' && '지역 선택'}
            {openSheet === 'feild' && '분야 선택'}
            {openSheet === 'array' && '정렬 기준'}
          </SheetTitle>
        </SheetHeader>
        <OptionList>
          {getOptions().map((option, index) => (
            <Option
              key={index}
              $active={
                getActiveOptionLabel(openSheet) === option || filterParams[openSheet] === option
              }
              onClick={() => handleSelectOption(openSheet, option)}
            >
              <span>{option}</span>
              {(getActiveOptionLabel(openSheet) === option ||
                filterParams[openSheet] === option) && <img src={CheckIcon} alt='선택됨' />}
            </Option>
          ))}
        </OptionList>
      </BottomSheet>
    </AllWelfarePageContainer>
  );
};

export default AllWelfarePage;

/** * Styled Components
 */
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
