// import React, { useEffect } from 'react';
// import WelfareCard from '../../../components/common/WelfareCard';
// import styled from 'styled-components';
// import { calculateDDay } from '../../../utils/format';
// import { useNavigate } from 'react-router-dom';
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

// const WelfareCardList = ({ policies }) => {
//   const navigate = useNavigate();
//   const recommendationList = policies;
//   const { likedItems, toggleLike, fetchInitialLikedItems } = useLike();

//   useEffect(() => {
//     fetchInitialLikedItems();
//   }, [fetchInitialLikedItems]);

//   // 비로그인 상태이거나 추천 목록이 비어 있는 경우
//   if (!recommendationList || recommendationList.length === 0) {
//     return <NoDataMessage>선택하신 카테고리에 해당하는 정책이 없습니다.</NoDataMessage>;
//   }
//   return (
//     <ListContainer>
//       {recommendationList.map(item => {
//         const oneLineExplanation = (item.plcyExplnCn || '').split('\n')[0];

//         const renderFieldLabel = arr => {
//           if (!arr || arr.length === 0) return null;
//           if (arr.length === 1) return arr[0];
//           return `${arr.slice(0, 1).join(', ')}${arr.length > 1 ? ` 외 ${arr.length - 1}개` : ''}`;
//         };

//         const fieldLabel = renderFieldLabel(item.lclsfNm ? item.lclsfNm.split(',') : []);
//         return (
//           <WelfareCard
//             key={item.plcyNo}
//             title={item.plcyNm}
//             // description={explanation}
//             description={
//               <div style={{ maxWidth: '400px' }}>
//                 <p
//                   style={{
//                     whiteSpace: 'nowrap',
//                     overflow: 'hidden',
//                     textOverflow: 'ellipsis',
//                   }}
//                 >
//                   {oneLineExplanation}
//                 </p>
//               </div>
//             }
//             dDay={calculateDDay(item.aplyYmd)}
//             applyDate={item.aplyYmd || '없음'}
//             tags={[
//               {
//                 type: 'blue',
//                 label: (() => {
//                   if (!item.region) return '';

//                   const regionList = Array.isArray(item.region)
//                     ? item.region
//                     : item.region.split(',').map(r => r.trim());

//                   return regionList.length > 1
//                     ? `${regionList[0]} 외 ${regionList.length - 1}개`
//                     : regionList[0];
//                 })(),
//               },
//               {
//                 type: getFieldTagType(fieldLabel),
//                 label: fieldLabel,
//               },
//             ]}
//             width='100%'
//             height='auto'
//             layout='vertical'
//             showLikeButton={true}
//             onClick={() => navigate(`/policy/${item.plcyNo}`)}
//             showDivider={true}
//             isLiked={likedItems[item.plcyNo]}
//             onLikeToggle={() => toggleLike(item.plcyNo)}
//           />
//         );
//       })}
//     </ListContainer>
//   );
// };

// export default WelfareCardList;

// const ListContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 16px;
//   padding-bottom: 40px;
// `;

// const NoDataMessage = styled.p`
//   text-align: center;
//   margin-top: 50px;
//   font-size: var(--font-size-16);
//   color: var(--color-text-secondary);
// `;


//zustand로 변경
import React from 'react';
import WelfareCard from '../../../components/common/WelfareCard';
import styled from 'styled-components';
import { calculateDDay } from '../../../utils/format';
import { useNavigate } from 'react-router-dom';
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

const WelfareCardList = ({ policies }) => {
  const navigate = useNavigate();
  const recommendationList = policies;
  const { likedItems, toggleLike } = useLikeStore();

  // 비로그인 상태이거나 추천 목록이 비어 있는 경우
  if (!recommendationList || recommendationList.length === 0) {
    return <NoDataMessage>선택하신 카테고리에 해당하는 정책이 없습니다.</NoDataMessage>;
  }
  return (
    <ListContainer>
      {recommendationList.map(item => {
        const oneLineExplanation = (item.plcyExplnCn || '').split('\n')[0];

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
            // description={explanation}
            description={
              <div style={{ maxWidth: '400px' }}>
                <p
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {oneLineExplanation}
                </p>
              </div>
            }
            dDay={calculateDDay(item.aplyYmd)}
            applyDate={item.aplyYmd || '없음'}
            tags={[
              {
                type: 'blue',
                label: (() => {
                  if (!item.region) return '';

                  const regionList = Array.isArray(item.region)
                    ? item.region
                    : item.region.split(',').map(r => r.trim());

                  return regionList.length > 1
                    ? `${regionList[0]} 외 ${regionList.length - 1}개`
                    : regionList[0];
                })(),
              },
              {
                type: getFieldTagType(fieldLabel),
                label: fieldLabel,
              },
            ]}
            width='100%'
            height='auto'
            layout='vertical'
            showLikeButton={true}
            onClick={() => navigate(`/policy/${item.plcyNo}`)}
            showDivider={true}
            isLiked={likedItems[item.plcyNo]}
            onLikeToggle={() => toggleLike(item.plcyNo)}
          />
        );
      })}
    </ListContainer>
  );
};

export default WelfareCardList;

const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding-bottom: 40px;
`;

const NoDataMessage = styled.p`
  text-align: center;
  margin-top: 50px;
  font-size: var(--font-size-16);
  color: var(--color-text-secondary);
`;
