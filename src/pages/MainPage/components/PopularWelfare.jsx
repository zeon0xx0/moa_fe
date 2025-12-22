// import React, { useEffect } from 'react';
// import styled from 'styled-components';
// import WelfareCard from '../../../components/common/WelfareCard';
// import { calculateDDay } from '../../../utils/format';
// import { useNavigate } from 'react-router-dom';
// import { useWelfareStore } from '../../../store/welfareStore';
// import { useLike } from '../../../utils/userLike';

// const getFieldTagType = field => {
//   if (!field) return 'gray';

//   if (field.includes('일자리')) return 'sky';
//   if (field.includes('복지') || field.includes('복지문화')) return 'pink';
//   if (field.includes('주거')) return 'green';
//   if (field.includes('참여')) return 'yellow';
//   if (field.includes('교육')) return 'purple';

//   return 'gray';
// };

// const PopularWelfare = () => {
//   const navigate = useNavigate();

//   const { topViewCounts, fetchTopViewCounts, loading } = useWelfareStore();

//   const { likedItems, toggleLike, fetchInitialLikedItems } = useLike();

//   useEffect(() => {
//     // // 1. 인기 복지 목록 조회
//     // fetchTopViewCounts();
//     if (!topViewCounts || topViewCounts.length === 0) fetchTopViewCounts();
//     // 2. 찜 목록 초기 로드 (useLike 훅의 함수 사용)
//     fetchInitialLikedItems();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   if (loading || !topViewCounts) return null;

//   const filtered = topViewCounts.filter(item => item.region === '전국');
//   const topWelfare = filtered.slice(0, 10);

//   return (
//     <PopularWelfareSection>
//       <TitleRow>
//         <PopularWelfareTitle>🔥 실시간 HOT 복지</PopularWelfareTitle>
//       </TitleRow>
//       <SliderContainer>
//         {topWelfare.map(item => {
//           const explanation =
//             item?.detail?.plcyExplnCn?.split('\n')[0] ||
//             item.plcyExplnCn?.split('\n')[0] ||
//             '설명 없음';

//           const renderFieldLabel = arr => {
//             if (!arr || arr.length === 0) return null;
//             if (arr.length === 1) return arr[0];
//             return `${arr.slice(0, 1).join(', ')}${arr.length > 1 ? ` 외 ${arr.length - 1}개` : ''}`;
//           };

//           const fieldLabel = renderFieldLabel(item.lclsfNm ? item.lclsfNm.split(',') : []);

//           return (
//             <WelfareCard
//               key={item.plcyNo}
//               title={item.plcyNm}
//               dDay={calculateDDay(item.aplyYmd)}
//               description={
//                 <p
//                   style={{
//                     whiteSpace: 'nowrap',
//                     overflow: 'hidden',
//                     textOverflow: 'ellipsis',
//                   }}
//                 >
//                   {explanation}
//                 </p>
//               }
//               applyDate={item.aplyYmd || '없음'}
//               views={item.viewCntDiff}
//               width='200px'
//               height='200px'
//               layout='vertical'
//               tags={[{ type: getFieldTagType(fieldLabel), label: fieldLabel }]}
//               onClick={() => navigate(`/policy/${item.plcyNo}`)}
//               isLiked={likedItems[item.plcyNo]}
//               onLikeToggle={() => toggleLike(item.plcyNo)}
//               showLikeButton={true}
//               showDivider={true}
//             />
//           );
//         })}
//       </SliderContainer>
//     </PopularWelfareSection>
//   );
// };

// export default PopularWelfare;

// const PopularWelfareSection = styled.div`
//   width: 100%;
//   box-sizing: border-box;
//   margin: 0 auto;
// `;

// const TitleRow = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 16px;
// `;

// const PopularWelfareTitle = styled.div`
//   font-size: var(--font-size-20);
//   font-weight: var(--font-weight-semibold);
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
import React, { useEffect } from 'react';
import styled from 'styled-components';
import WelfareCard from '../../../components/common/WelfareCard';
import { calculateDDay } from '../../../utils/format';
import { useNavigate } from 'react-router-dom';
import { useWelfareStore } from '../../../store/welfareStore';
import { useLikeStore } from '../../../store/likeStore';

const getFieldTagType = field => {
  if (!field) return 'gray';

  if (field.includes('일자리')) return 'sky';
  if (field.includes('복지') || field.includes('복지문화')) return 'pink';
  if (field.includes('주거')) return 'green';
  if (field.includes('참여')) return 'yellow';
  if (field.includes('교육')) return 'purple';

  return 'gray';
};

const PopularWelfare = () => {
  const navigate = useNavigate();

  const { topViewCounts, fetchTopViewCounts, loading } = useWelfareStore();

  const { likedItems, toggleLike } = useLikeStore();
  useEffect(() => {
    // // 1. 인기 복지 목록 조회
    // fetchTopViewCounts();
    if (!topViewCounts || topViewCounts.length === 0) fetchTopViewCounts();
  }, [fetchTopViewCounts, topViewCounts]);

  if (loading || !topViewCounts) return null;

  const filtered = topViewCounts.filter(item => item.region === '전국');
  const topWelfare = filtered.slice(0, 10);

  return (
    <PopularWelfareSection>
      <TitleRow>
        <PopularWelfareTitle>🔥 실시간 HOT 복지</PopularWelfareTitle>
      </TitleRow>
      <SliderContainer>
        {topWelfare.map(item => {
          const explanation =
            item?.detail?.plcyExplnCn?.split('\n')[0] ||
            item.plcyExplnCn?.split('\n')[0] ||
            '설명 없음';

          const renderFieldLabel = arr => {
            if (!arr || arr.length === 0) return null;
            if (arr.length === 1) return arr[0];
            return `${arr.slice(0, 1).join(', ')}${arr.length > 1 ? ` 외 ${arr.length - 1}개` : ''}`;
          };

          const fieldLabel = renderFieldLabel(item.lclsfNm ? item.lclsfNm.split(',') : []);

          return (
            <WelfareCard
              key={item.plcyNo}
              title={item.plcyNm}
              dDay={calculateDDay(item.aplyYmd)}
              description={
                <p
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {explanation}
                </p>
              }
              applyDate={item.aplyYmd || '없음'}
              views={item.viewCntDiff}
              width='200px'
              height='200px'
              layout='vertical'
              tags={[{ type: getFieldTagType(fieldLabel), label: fieldLabel }]}
              onClick={() => navigate(`/policy/${item.plcyNo}`)}
              isLiked={likedItems[item.plcyNo]}
              onLikeToggle={() => toggleLike(item.plcyNo)}
              showLikeButton={true}
              showDivider={true}
            />
          );
        })}
      </SliderContainer>
    </PopularWelfareSection>
  );
};

export default PopularWelfare;

const PopularWelfareSection = styled.div`
  width: 100%;
  box-sizing: border-box;
  margin: 0 auto;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

const PopularWelfareTitle = styled.div`
  font-size: var(--font-size-20);
  font-weight: var(--font-weight-semibold);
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
