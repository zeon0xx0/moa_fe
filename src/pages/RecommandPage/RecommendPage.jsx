//스타일 수정 전
// import React, { useState, useEffect, useCallback } from 'react';
// import styled from 'styled-components';
// import WelfareCardList from './components/WelfareCardList';
// // import FilterBar from './components/FilterBar';
// import CommonButton from '../../components/common/CommonButton';
// import api from '../../apis/axiosInstance';

// const BASE_URL = api.defaults.baseURL;
// // const API_RECOMMENDATION_URL = 'http://localhost:8080/policy/user-recommendation';
// const API_RECOMMENDATION_URL = 'http://localhost:8080/policy/recommendation';

// // const API_RECOMMENDATION_URL = BASE_URL + '/api/v1/policy/user-recommendation';

// const RecommandPage = () => {
//   // ⭐️ 1. 필터링 상태 추가
//   const [selectedCategory, setSelectedCategory] = useState('전체');

//   const [recommendation, setRecommendation] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const categories = ['전체', '일자리', '복지문화', '주거', '참여권리', '교육'];

//   // ⭐️ 2. 카테고리 클릭 핸들러 정의
//   const handleCategoryClick = useCallback(category => {
//     setSelectedCategory(category);
//     console.log(`✅ ${category} category selected for filtering.`);
//   }, []); // useCallback으로 감싸 성능 최적화

//   const fetchRecommendation = useCallback(async () => {
//     const jwtToken = localStorage.getItem('jwtToken');

//     if (jwtToken) {
//       try {
//         const base64Url = jwtToken.split('.')[1];
//         const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//         const payload = JSON.parse(
//           decodeURIComponent(
//             atob(base64)
//               .split('')
//               .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
//               .join('')
//           )
//         );
//         console.log('📌 현재 토큰의 페이로드(유저정보):', payload);
//         // 여기서 payload.sub 가 1인지 61인지 확인하세요.
//       } catch (e) {
//         console.error('토큰 파싱 실패:', e);
//       }
//     }
//     if (!jwtToken) {
//       setError('추천 복지를 보려면 로그인이 필요합니다.');
//       setIsLoading(false);
//       setRecommendation([]);
//       return;
//     }

//     setIsLoading(true);
//     setError(null);

//     try {
//       const response = await fetch(API_RECOMMENDATION_URL, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${jwtToken}`,
//         },
//       });

//       if (response.status === 204) {
//         setRecommendation([]);
//       } else if (!response.ok) {
//         throw new Error(`API 오류: ${response.status}`);
//       } else {
//         const data = await response.json();

//         // 🚨 데이터가 정렬되지 않았다면 여기서 정렬 로직을 추가해야 합니다.
//         // 현재는 백엔드에서 정렬되어 온다고 가정하고, 'sortedData' 변수를 'data'로 대체합니다.
//         setRecommendation(data);
//         console.log(`✅ 추천 정책 ${data.length}개 로드 성공`);
//         if (data.length > 0) {
//           console.log('📌 정책 데이터의 실제 카테고리 필드 (lclsfNm):', data[0].lclsfNm);
//         }
//       }
//     } catch (err) {
//       console.error('추천 목록 조회 중 오류 발생:', err);
//       setError('추천 복지를 불러오는 중 오류가 발생했습니다: ' + err.message);
//       setRecommendation([]);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchRecommendation();
//   }, [fetchRecommendation]);

//   // ⭐️ 3. 필터링 로직 적용
//   const filteredPolicies = recommendation.filter(policy => {
//     // 필터링 기준: policy.lclsfNm (대분류 이름)
//     // const policyCategory = policy.lclsfNm || '';
//     // // const policyCategory = policy.W;

//     // if (selectedCategory === '전체') {
//     //   return true; // '전체' 선택 시 모든 정책 반환
//     // }

//     // // 정책의 lclsfNm 필드(대분류 이름)에 선택된 카테고리 문자열이 포함되는지 확인
//     // // return policyCategory.includes(selectedCategory);
//     // return policyCategory === selectedCategory;
//     // 💡 양 끝 공백을 제거하여 비교 안정성 확보
//     const policyCategory = (policy.lclsfNm || '').trim();
//     const selected = selectedCategory.trim();

//     if (selected === '전체') {
//       return true; // '전체' 선택 시 모든 정책 반환
//     }

//     // 💡 LikeWelfarePage처럼 includes()를 사용하여 유연하게 필터링
//     // return policyCategory.includes(selected);
//     return policyCategory === selected;
//   });

//   console.log('📌 최종 렌더링 될 filteredPolicies 개수:', filteredPolicies.length);

//   // 로딩 및 오류 상태 처리
//   if (isLoading)
//     return (
//       <PageContainer>
//         <Title>로딩 중...</Title>
//       </PageContainer>
//     );
//   if (error)
//     return (
//       <PageContainer>
//         <Title style={{ color: 'red' }}>오류: {error}</Title>
//       </PageContainer>
//     );

//   // 사용자 이름은 JWT payload나 localStorage에서 가져와야 하지만, 현재는 'OOO'으로 유지
//   const userName = localStorage.getItem('userName') || '회원';

//   return (
//     <PageContainer>
//       <Title>📢 {userName}님을 위한 맞춤 정보</Title>

//       <Categories>
//         {/* ✅ 3. 카테고리 버튼을 배열로 맵핑하고, onClick 핸들러 연결 및 선택 상태 표시 */}
//         {categories.map(category => (
//           <CommonButton
//             key={category}
//             onClick={() => handleCategoryClick(category)}
//             // 선택된 카테고리만 'primary' 타입으로 표시
//             type={selectedCategory === category ? 'default' : 'default'}
//             size='large'
//             shape='round'
//           >
//             {category}
//           </CommonButton>
//         ))}
//       </Categories>

//       {/* ⭐️ 4. FilterBar에 상태
//       및 핸들러 전달 */}
//       {/* <FilterBar
//         selectedCategory={selectedCategory}
//         onCategoryClick={handleCategoryClick}
//       />

//       <GuideText>※ 최근 이사한 지역 기준으로 최대 5곳까지 표시됩니다.</GuideText>
//        */}
//       {/* ⭐️ 5. 필터링된 정책 리스트 전달 */}
//       <WelfareCardList policies={filteredPolicies} />
//     </PageContainer>
//   );
// };

// export default RecommandPage;

// const PageContainer = styled.div`
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   min-height: 100vh;
//   margin-top: 70px;
//   padding: 16px;
//   box-sizing: border-box;
// `;

// const Title = styled.div`
//   margin-bottom: 24px;
//   font-weight: var(--font-weight-semibold);
//   font-size: var(--font-size-20);
// `;

// const GuideText = styled.div`
//   margin: 8px 0 20px 4px;
//   font-size: var(--font-size-12);
//   color: var(--color-text-secondary);
// `;

// const Categories = styled.div`
//   display: flex;
//   gap: 8px;
//   overflow-x: auto;
//   padding-bottom: 4px;
//   margin-bottom: 20px;
//   -webkit-overflow-scrolling: touch;
//   scrollbar-width: none;
//   &::-webkit-scrollbar {
//     display: none;
//   }

//   > * {
//     flex-shrink: 0;
//   }
// `;

//스타일 수정
import React, { useState, useEffect, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import WelfareCardList from './components/WelfareCardList';
import CommonButton from '../../components/common/CommonButton';
import api from '../../apis/axiosInstance';
import InfoIcon from '../../assets/ic-info.svg';
import CloseIcon from '../../assets/ic-close.svg';

const BASE_URL = api.defaults.baseURL;
const API_RECOMMENDATION_URL = 'http://localhost:8080/policy/recommendation';

const fadeInUp = keyframes`
  0% {
    opacity: 0;
    transform: translate(-50%, -10px);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`;

const RecommandPage = () => {
  // ⭐️ 1. 필터링 상태 추가
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const [recommendation, setRecommendation] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  const categories = ['전체', '일자리', '복지문화', '주거', '참여권리', '교육'];

  // ⭐️ 2. 카테고리 클릭 핸들러 정의
  const handleCategoryClick = useCallback(category => {
    setSelectedCategory(category);
    console.log(`✅ ${category} category selected for filtering.`);
  }, []);

  const fetchRecommendation = useCallback(async () => {
    const jwtToken = localStorage.getItem('jwtToken');

    if (jwtToken) {
      try {
        const base64Url = jwtToken.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(
          decodeURIComponent(
            atob(base64)
              .split('')
              .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
              .join('')
          )
        );
        console.log('📌 현재 토큰의 페이로드(유저정보):', payload);
      } catch (e) {
        console.error('토큰 파싱 실패:', e);
      }
    }
    if (!jwtToken) {
      setError('추천 복지를 보려면 로그인이 필요합니다.');
      setIsLoading(false);
      setRecommendation([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(API_RECOMMENDATION_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
      });

      if (response.status === 204) {
        setRecommendation([]);
      } else if (!response.ok) {
        throw new Error(`API 오류: ${response.status}`);
      } else {
        const data = await response.json();

        setRecommendation(data);
        if (data.length > 0) {
          console.log('📌 정책 데이터의 실제 카테고리 필드 (lclsfNm):', data[0].lclsfNm);
        }
      }
    } catch (err) {
      console.error('추천 목록 조회 중 오류 발생:', err);
      setError('추천 복지를 불러오는 중 오류가 발생했습니다: ' + err.message);
      setRecommendation([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecommendation();
  }, [fetchRecommendation]);

  // ⭐️ 3. 필터링 로직 적용
  const filteredPolicies = recommendation.filter(policy => {
    const policyCategory = (policy.lclsfNm || '').trim();
    const selected = selectedCategory.trim();

    if (selected === '전체') {
      return true; // '전체' 선택 시 모든 정책 반환
    }

    return policyCategory === selected;
  });
  const resultCount = filteredPolicies ? filteredPolicies.length : 0;

  // 로딩 및 오류 상태 처리
  if (isLoading)
    return (
      <PageContainer>
        <Title>로딩 중...</Title>
      </PageContainer>
    );
  if (error)
    return (
      <PageContainer>
        <Title style={{ color: 'red' }}>오류: {error}</Title>
      </PageContainer>
    );

  // 사용자 이름은 JWT payload나 localStorage에서 가져와야 하지만, 현재는 'OOO'으로 유지
  const userName = localStorage.getItem('userName') || '회원';

  return (
    <PageContainer>
      <TopBanner>
        <TopRow>
          <Title>
            {userName}님을 위한 맞춤 정보 {resultCount}건
          </Title>

          <InfoButton onClick={() => setShowInfo(true)}>
            <img src={InfoIcon} alt='정보' />
          </InfoButton>

          {showInfo && (
            <InfoPopup>
              <PopupText>
                입력하신 나이, 지역, 학력 등 기본 조건을 기반으로 현재 고객님이 신청 자격을 충족하는
                복지 혜택을 추천드리는 서비스입니다.
                {'\n'}이 정보는 실제 복지 조건과 정확히 매칭하여 선별되었기 때문에, 목록에 포함된
                복지는 신청 시 혜택을 받을 가능성이 높습니다.
                {'\n'}
                추가 조건을 입력하시면 더욱 정교한 개인 맞춤 추천을 받으실 수 있어요.
              </PopupText>

              <CloseButton onClick={() => setShowInfo(false)}>
                <img src={CloseIcon} alt='닫기' />
              </CloseButton>
            </InfoPopup>
          )}
        </TopRow>

        <Categories>
          {categories.map(category => (
            <CommonButton
              key={category}
              onClick={() => handleCategoryClick(category)}
              // 선택된 카테고리만 'primary' 타입으로 표시
              type={selectedCategory === category ? 'default' : 'default'}
              size='large'
              shape='round'
            >
              {category}
            </CommonButton>
          ))}
        </Categories>
      </TopBanner>

      <ListWrapper>
        <ListScrollArea>
          <WelfareCardList policies={filteredPolicies} />
        </ListScrollArea>
      </ListWrapper>
    </PageContainer>
  );
};

export default RecommandPage;

const PageContainer = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  overscroll-behavior: none;
`;

const TopBanner = styled.div`
  padding-top: 50px;
  margin-top: 50px;
  width: 100%;
  padding: 24px 16px;
  padding-top: 40px;
  min-height: 200px;
  flex-shrink: 0;
  background: #9bcefa;

  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
`;

const Title = styled.div`
  margin: 0;
  padding: 10px;
  color: white;
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-20);
`;

const TopRow = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  margin-bottom: 12px;
`;

const InfoButton = styled.button`
  width: 20px;
  height: 20px;

  background: #ffffff;
  border-radius: 50%;
  border: none;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 3px;

  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 18px;
    height: 18px;
  }
`;

const InfoPopup = styled.div`
  position: absolute;
  top: 85px;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;

  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 10;

  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  opacity: 0;
  animation: ${fadeInUp} 0.35s ease-out forwards;
`;

const PopupText = styled.div`
  font-size: 12px;
  line-height: 1.5;
  color: #555;
  white-space: pre-line;
  flex: 1;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  margin-left: 8px;
  cursor: pointer;

  img {
    width: 20px;
    height: 20px;
  }

  &:active img {
    opacity: 0.6;
  }
`;

const Categories = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  margin-bottom: 20px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    flex-shrink: 0;
  }
`;

const ListWrapper = styled.div`
  background: white;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;

  margin-top: -20px;
  flex: 1;

  overflow: hidden;
  position: relative;
  z-index: 1;
`;

const ListScrollArea = styled.div`
  height: 100%;
  padding: 30px 18px 60px;

  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;

  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;
