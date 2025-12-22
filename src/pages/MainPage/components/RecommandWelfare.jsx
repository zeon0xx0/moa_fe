// import React, { useEffect, useState, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import styled from 'styled-components';
// import WelfareCard from '../../../components/common/WelfareCard';
// import { calculateDDay } from '../../../utils/format';
// import { useWelfareStore } from '../../../store/welfareStore';
// import { useLike } from '../../../utils/userLike';

// const API_RECOMMENDATION_URL = 'http://localhost:8080/policy/recommendation';

// const getFieldTagType = field => {
//   if (!field) return 'gray';
//   if (field.includes('일자리')) return 'sky';
//   if (field.includes('복지') || field.includes('복지문화')) return 'pink';
//   if (field.includes('주거')) return 'green';
//   if (field.includes('참여')) return 'yellow';
//   if (field.includes('교육')) return 'purple';
//   return 'gray';
// };

// const RecommandWelfare = () => {
//   const { viewCounts, fetchAllViewCounts, loading, setRecommendation, getRecommendation } =
//     useWelfareStore();
//   const navigate = useNavigate();
//   const { likedItems, toggleLike, fetchInitialLikedItems } = useLike();

//   const [isRecommendationLoading, setIsRecommendationLoading] = useState(false);

//   const jwtToken = localStorage.getItem('jwtToken');
//   const COLOR_LIST = ['#E8F0FE', '#FEEFF2', '#E4F7EC', '#FFF7D6', '#EFEAFF'];

//   const fetchUserRecommendations = useCallback(async () => {
//     // 1. 토큰이 없는 경우 (비로그인 상태)
//     if (!jwtToken) {
//       console.warn('로그인 토큰(JWT)이 없습니다. 인기 정책을 표시합니다.');
//       fetchAllViewCounts();
//       if (setRecommendation) setRecommendation([]);
//       return;
//     }

//     const currentRecommendations = getRecommendation();
//     if (currentRecommendations.length > 0) {
//       return;
//     }

//     setIsRecommendationLoading(true);

//     try {
//       const response = await fetch(API_RECOMMENDATION_URL, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${jwtToken}`,
//         },
//       });

//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error(
//           `추천 정책 조회 실패: ${response.status} - ${errorText.substring(0, 100)}...`
//         );
//         setRecommendation([]);
//       } else {
//         const data = await response.json();
//         setRecommendation(data);

//         console.group('백엔드 추천 정책 응답 데이터 확인 (최신 데이터 보장) ✅✅✅');
//         console.log('백엔드에서 받은 원본 데이터:', data);
//         console.log('총 정책 개수:', data.length);
//         if (data.length > 0) {
//           console.log('첫 번째 정책의 plcyNo:', data[0].plcyNo);
//           console.log('첫 번째 정책 객체 (확장 가능):', data[0]);
//         } else {
//           console.log('추천 정책 목록이 비어 있습니다.');
//         }
//         console.groupEnd();
//       }
//     } catch (error) {
//       console.error('추천 정책 조회 중 오류 발생:', error);
//       setRecommendation([]);
//     } finally {
//       setIsRecommendationLoading(false);
//     }
//   }, [fetchAllViewCounts, setRecommendation, getRecommendation, jwtToken]);

//   // API 호출 로직은 동일하게 유지
//   // useEffect(() => {
//   //   fetchUserRecommendations();
//   //   fetchInitialLikedItems();
//   // }, [fetchUserRecommendations, fetchInitialLikedItems]);

//   useEffect(() => {
//     const alreadyHasRecom = getRecommendation().length > 0;
//     const alreadyHasViewCounts = viewCounts && viewCounts.length > 0;

//     if (isLoggedIn && !alreadyHasRecom) {
//       fetchUserRecommendations();
//     }

//     if (!isLoggedIn && !alreadyHasViewCounts) {
//       fetchAllViewCounts();
//     }

//     fetchInitialLikedItems();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   if (isRecommendationLoading || loading) return null;

//   const recommendations = getRecommendation();

//   const isLoggedIn = !!jwtToken;

//   let displayList = [];
//   let titleHighlight = 'PICK';
//   let sectionTitle = '로그인을 하면 나에게 딱 맞는 복지를 볼 수 있어요!';

//   if (isLoggedIn) {
//     // 로그인 상태: 추천 정책 사용
//     displayList = recommendations.slice(0, 5);
//     titleHighlight = '맞춤';
//     sectionTitle = '고객님을 위한 맞춤 추천 복지예요!';
//   } else {
//     // 비로그인 상태: 인기 정책 사용 (기존 로직 유지)
//     displayList = (viewCounts || [])
//       .filter(item => (item.region || '').includes('전국'))
//       .slice(0, 5);
//     titleHighlight = 'PICK';
//     sectionTitle = '로그인을 하면 나에게 딱 맞는 복지를 볼 수 있어요!';
//   }

//   if (displayList.length === 0) return null;

//   return (
//     <RecommandWelfareSection>
//       <RecommandWelfareTitle>
//         🌈 모아 <Highlight>{titleHighlight}</Highlight> 추천 복지
//       </RecommandWelfareTitle>

//       <RecommandWelfareSectionTitle>
//         {sectionTitle}
//         {isLoggedIn && (
//           <MoreButton onClick={() => navigate('/recommand')}>
//             더보기 <span>&gt;</span>
//           </MoreButton>
//         )}
//       </RecommandWelfareSectionTitle>
//       <SliderContainer>
//         {displayList.map((item, index) => {
//           const cardColor = COLOR_LIST[index % COLOR_LIST.length];
//           const explanation =
//             item?.detail?.plcyExplnCn?.split('\n')[0] ?? item?.plcyExplnCn?.split('\n')[0] ?? '';

//           const renderFieldLabel = arr => {
//             if (!arr || arr.length === 0) return null;
//             if (arr.length === 1) return arr[0];
//             return `${arr.slice(0, 1).join(', ')}${arr.length > 1 ? ` 외 ${arr.length - 1}개` : ''}`;
//           };

//           const fieldLabel = renderFieldLabel(item.lclsfNm ? item.lclsfNm.split(',') : []);

//           return (
//             <div style={{ position: 'relative', width: '264px', height: '300px' }}>
//               <WelfareCard
//                 headerColor={cardColor}
//                 key={item.plcyNo}
//                 layout='vertical'
//                 width='264px'
//                 dDay={calculateDDay(item.aplyYmd)}
//                 title={<div>{item.plcyNm}</div>}
//                 description={
//                   <div
//                     style={{
//                       display: '-webkit-box',
//                       WebkitLineClamp: 2,
//                       WebkitBoxOrient: 'vertical',
//                       overflow: 'hidden',
//                       textOverflow: 'ellipsis',
//                       whiteSpace: 'normal',
//                     }}
//                   >
//                     {explanation}
//                   </div>
//                 }
//                 applyDate={''} // 내부 applyDate 숨김
//                 onClick={() => navigate(`/policy/${item.plcyNo}`)}
//                 showDivider={false}
//                 isLiked={likedItems[item.plcyNo]}
//                 onLikeToggle={() => toggleLike(item.plcyNo)}
//                 showLikeButton={true}
//                 tags={[
//                   {
//                     type: 'blue',
//                     label: (() => {
//                       if (!item.region) return '';

//                       // 문자열인 경우 "서울, 경기" → ["서울","경기"]
//                       const regionList = Array.isArray(item.region)
//                         ? item.region
//                         : item.region.split(',').map(r => r.trim());

//                       return regionList.length > 1
//                         ? `${regionList[0]} 외 ${regionList.length - 1}개`
//                         : regionList[0];
//                     })(),
//                   },
//                   { type: getFieldTagType(fieldLabel), label: fieldLabel },
//                 ]}
//               />
//               {/* 우리가 원하는 위치(카드 맨 아래)에 표시하는 신청일 */}
//               <div
//                 style={{
//                   position: 'absolute',
//                   bottom: '12px',
//                   left: '16px',
//                   fontSize: '12px',
//                   fontWeight: '600',
//                   color: '#000000A6',
//                 }}
//               >
//                 신청일 {item.aplyYmd || '없음'}
//               </div>
//             </div>
//           );
//         })}
//       </SliderContainer>
//     </RecommandWelfareSection>
//   );
// };

// export default RecommandWelfare;

// // ⭐️ 스타일은 변경하지 않고 그대로 유지
// const RecommandWelfareSection = styled.div`
//   width: 100%;
//   box-sizing: border-box;
//   margin: 0 auto;
// `;

// const RecommandWelfareTitle = styled.div`
//   font-size: var(--font-size-20);
//   font-weight: var(--font-weight-semibold);
//   margin-bottom: 19px;
// `;

// const Highlight = styled.div`
//   color: var(--color-brand-primary);
//   font-size: var(--font-size-20);
//   font-weight: var(--font-weight-semibold);
//   display: inline;
// `;

// const RecommandWelfareSectionTitle = styled.p`
//   font-size: var(--font-size-14);
//   margin-bottom: 23px;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
// `;

// const MoreButton = styled.div`
//   background: none;
//   border: none;
//   color: #888;
//   font-size: 11px;
//   text-decoration: underline;
//   text-underline-offset: 2px;
// `;

// const SliderContainer = styled.div`
//   display: flex;
//   gap: 16px;
//   overflow-x: scroll;
//   margin-bottom: 30px;
//   scroll-snap-type: x mandatory;
//   -webkit-overflow-scrolling: touch;
//   scrollbar-width: none;
//   -ms-overflow-style: none;

//   min-width: 100%;
//   width: 100%;
//   justify-content: flex-start;
//   flex-wrap: nowrap;

//   ::-webkit-scrollbar {
//     display: none;
//   }

//   & > * {
//     flex-shrink: 0;
//     flex-grow: 0;
//   }
// `;

//zustand로 변경
import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import WelfareCard from '../../../components/common/WelfareCard';
import { calculateDDay } from '../../../utils/format';
import { useWelfareStore } from '../../../store/welfareStore';
import { useAuthStore } from '../../../store/authStore';
import { useLikeStore } from '../../../store/likeStore';

const API_RECOMMENDATION_URL = 'http://localhost:8080/policy/recommendation';

const getFieldTagType = field => {
  if (!field) return 'gray';
  if (field.includes('일자리')) return 'sky';
  if (field.includes('복지') || field.includes('복지문화')) return 'pink';
  if (field.includes('주거')) return 'green';
  if (field.includes('참여')) return 'yellow';
  if (field.includes('교육')) return 'purple';
  return 'gray';
};

const RecommandWelfare = () => {
  const { viewCounts, fetchAllViewCounts, loading, setRecommendation, getRecommendation } =
    useWelfareStore();
  const navigate = useNavigate();
  const { isAuthenticated, jwtToken, user } = useAuthStore();
  const { likedItems, toggleLike } = useLikeStore();

  const [isRecommendationLoading, setIsRecommendationLoading] = useState(false);

  const isLoggedIn = isAuthenticated;
  const COLOR_LIST = ['#E8F0FE', '#FEEFF2', '#E4F7EC', '#FFF7D6', '#EFEAFF'];

  const fetchUserRecommendations = useCallback(async () => {
    // 1. 토큰이 없는 경우 (비로그인 상태)
    if (!jwtToken) {
      console.warn('로그인 토큰(JWT)이 없습니다. 인기 정책을 표시합니다.');
      fetchAllViewCounts();
      if (setRecommendation) setRecommendation([]);
      return;
    }

    const currentRecommendations = getRecommendation();
    if (currentRecommendations.length > 0) {
      return;
    }

    setIsRecommendationLoading(true);

    try {
      const response = await fetch(API_RECOMMENDATION_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(
          `추천 정책 조회 실패: ${response.status} - ${errorText.substring(0, 100)}...`
        );
        setRecommendation([]);
      } else {
        const data = await response.json();
        setRecommendation(data);

        console.group('백엔드 추천 정책 응답 데이터 확인 (최신 데이터 보장) ✅✅✅');
        console.log('백엔드에서 받은 원본 데이터:', data);
        console.log('총 정책 개수:', data.length);
        if (data.length > 0) {
          console.log('첫 번째 정책의 plcyNo:', data[0].plcyNo);
          console.log('첫 번째 정책 객체 (확장 가능):', data[0]);
        } else {
          console.log('추천 정책 목록이 비어 있습니다.');
        }
        console.groupEnd();
      }
    } catch (error) {
      console.error('추천 정책 조회 중 오류 발생:', error);
      setRecommendation([]);
    } finally {
      setIsRecommendationLoading(false);
    }
  }, [fetchAllViewCounts, setRecommendation, getRecommendation, jwtToken]);

  // API 호출 로직은 동일하게 유지
  // useEffect(() => {
  //   fetchUserRecommendations();
  //   fetchInitialLikedItems();
  // }, [fetchUserRecommendations, fetchInitialLikedItems]);

  // useEffect(() => {
  //   const alreadyHasRecom = getRecommendation().length > 0;
  //   const alreadyHasViewCounts = viewCounts && viewCounts.length > 0;

  //   if (isLoggedIn && !alreadyHasRecom) {
  //     fetchUserRecommendations();
  //   }

  //   if (!isLoggedIn && !alreadyHasViewCounts) {
  //     fetchAllViewCounts();
  //   }
  // }, []);

  useEffect(() => {
    const alreadyHasRecom = getRecommendation().length > 0;
    const alreadyHasViewCounts = viewCounts && viewCounts.length > 0;

    // 🔥 로그인 + 온보딩 완료
    if (isAuthenticated && user && !alreadyHasRecom) {
      fetchUserRecommendations();
    }

    // 🔥 비로그인
    if (!isAuthenticated && !alreadyHasViewCounts) {
      fetchAllViewCounts();
    }
  }, [
    fetchAllViewCounts,
    fetchUserRecommendations,
    getRecommendation,
    isAuthenticated,
    user,
    viewCounts,
  ]);

  if (isRecommendationLoading || loading) return null;

  const recommendations = getRecommendation();

  // const isLoggedIn = !!jwtToken;

  let displayList = [];
  let titleHighlight = 'PICK';
  let sectionTitle = '로그인을 하면 나에게 딱 맞는 복지를 볼 수 있어요!';

  if (isLoggedIn) {
    // 로그인 상태: 추천 정책 사용
    displayList = recommendations.slice(0, 5);
    titleHighlight = '맞춤';
    sectionTitle = '고객님을 위한 맞춤 추천 복지예요!';
  } else {
    // 비로그인 상태: 인기 정책 사용 (기존 로직 유지)
    displayList = (viewCounts || [])
      .filter(item => (item.region || '').includes('전국'))
      .slice(0, 5);
    titleHighlight = 'PICK';
    sectionTitle = '로그인을 하면 나에게 딱 맞는 복지를 볼 수 있어요!';
  }

  if (displayList.length === 0) return null;

  return (
    <RecommandWelfareSection>
      <RecommandWelfareTitle>
        🌈 모아 <Highlight>{titleHighlight}</Highlight> 추천 복지
      </RecommandWelfareTitle>

      <RecommandWelfareSectionTitle>
        {sectionTitle}
        {isLoggedIn && (
          <MoreButton onClick={() => navigate('/recommand')}>
            더보기 <span>&gt;</span>
          </MoreButton>
        )}
      </RecommandWelfareSectionTitle>
      <SliderContainer>
        {displayList.map((item, index) => {
          const cardColor = COLOR_LIST[index % COLOR_LIST.length];
          const explanation =
            item?.detail?.plcyExplnCn?.split('\n')[0] ?? item?.plcyExplnCn?.split('\n')[0] ?? '';

          const renderFieldLabel = arr => {
            if (!arr || arr.length === 0) return null;
            if (arr.length === 1) return arr[0];
            return `${arr.slice(0, 1).join(', ')}${arr.length > 1 ? ` 외 ${arr.length - 1}개` : ''}`;
          };

          const fieldLabel = renderFieldLabel(item.lclsfNm ? item.lclsfNm.split(',') : []);

          return (
            <div style={{ position: 'relative', width: '264px', height: '300px' }}>
              <WelfareCard
                headerColor={cardColor}
                key={item.plcyNo}
                layout='vertical'
                width='264px'
                dDay={calculateDDay(item.aplyYmd)}
                title={<div>{item.plcyNm}</div>}
                description={
                  <div
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'normal',
                    }}
                  >
                    {explanation}
                  </div>
                }
                applyDate={''} // 내부 applyDate 숨김
                onClick={() => navigate(`/policy/${item.plcyNo}`)}
                showDivider={false}
                isLiked={likedItems[item.plcyNo]}
                onLikeToggle={() => toggleLike(item.plcyNo)}
                showLikeButton={true}
                tags={[
                  {
                    type: 'blue',
                    label: (() => {
                      if (!item.region) return '';

                      // 문자열인 경우 "서울, 경기" → ["서울","경기"]
                      const regionList = Array.isArray(item.region)
                        ? item.region
                        : item.region.split(',').map(r => r.trim());

                      return regionList.length > 1
                        ? `${regionList[0]} 외 ${regionList.length - 1}개`
                        : regionList[0];
                    })(),
                  },
                  { type: getFieldTagType(fieldLabel), label: fieldLabel },
                ]}
              />
              {/* 우리가 원하는 위치(카드 맨 아래)에 표시하는 신청일 */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '16px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#000000A6',
                }}
              >
                신청일 {item.aplyYmd || '없음'}
              </div>
            </div>
          );
        })}
      </SliderContainer>
    </RecommandWelfareSection>
  );
};

export default RecommandWelfare;

// ⭐️ 스타일은 변경하지 않고 그대로 유지
const RecommandWelfareSection = styled.div`
  width: 100%;
  box-sizing: border-box;
  margin: 0 auto;
`;

const RecommandWelfareTitle = styled.div`
  font-size: var(--font-size-20);
  font-weight: var(--font-weight-semibold);
  margin-bottom: 19px;
`;

const Highlight = styled.div`
  color: var(--color-brand-primary);
  font-size: var(--font-size-20);
  font-weight: var(--font-weight-semibold);
  display: inline;
`;

const RecommandWelfareSectionTitle = styled.p`
  font-size: var(--font-size-14);
  margin-bottom: 23px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MoreButton = styled.div`
  background: none;
  border: none;
  color: #888;
  font-size: 11px;
  text-decoration: underline;
  text-underline-offset: 2px;
`;

const SliderContainer = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: scroll;
  margin-bottom: 30px;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;

  min-width: 100%;
  width: 100%;
  justify-content: flex-start;
  flex-wrap: nowrap;

  ::-webkit-scrollbar {
    display: none;
  }

  & > * {
    flex-shrink: 0;
    flex-grow: 0;
  }
`;
