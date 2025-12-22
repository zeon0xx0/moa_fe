// import React, { useState, useEffect, useMemo } from 'react';
// import styled from 'styled-components';
// import WelfareCard from '../../components/common/WelfareCard';
// import CommonButton from '../../components/common/CommonButton';
// import { useNavigate } from 'react-router-dom';
// import { calculateDDay } from '../../utils/format';
// import { useLikeStore } from '../../store/likeStore';
// import { useAuthStore } from '../../store/authStore';

// const getFieldTagType = field => {
//   if (!field) return 'gray';
//   if (field.includes('일자리')) return 'sky';
//   if (field.includes('복지') || field.includes('복지문화')) return 'pink';
//   if (field.includes('주거')) return 'green';
//   if (field.includes('참여')) return 'yellow';
//   if (field.includes('교육')) return 'purple';
//   return 'gray';
// };

// const LikeWelfarePage = () => {
//   const navigate = useNavigate();

//   /* 🔑 모든 Hook은 무조건 최상단 */
//   const isLoggedIn = useAuthStore(state => state.isAuthenticated);
//   const { likedItems, fetchInitialLikes, toggleLike } = useLikeStore();
//   const [selectedCategory, setSelectedCategory] = useState('전체');

//   /* 🔥 Hook은 조건 없이 항상 호출 */
//   const likedPolicies = useMemo(() => {
//     return Object.values(likedItems);
//   }, [likedItems]);

//   const filteredPolicies = useMemo(() => {
//     if (selectedCategory === '전체') return likedPolicies;
//     return likedPolicies.filter(policy => policy?.lclsfNm?.includes(selectedCategory));
//   }, [likedPolicies, selectedCategory]);

//   /* ✅ effect도 조건 없이 선언 */
//   useEffect(() => {
//     if (isLoggedIn) {
//       fetchInitialLikes();
//     }
//   }, [isLoggedIn, fetchInitialLikes]);

//   const categories = ['전체', '일자리', '복지·문화', '주거', '참여권리', '교육'];

//   // /* 🔒 여기서부터 조건부 렌더링 */
//   // if (!isLoggedIn) {
//   //   return (
//   //     <LikeWelfareContainer>
//   //       <Title>관심 복지를 한눈에 👀</Title>
//   //       <p>찜 목록을 보려면 로그인이 필요합니다.</p>
//   //     </LikeWelfareContainer>
//   //   );
//   // }

//   return (
//     <LikeWelfareContainer>
//       <Title>관심 복지를 한눈에 👀</Title>

//       <Categories>
//         {categories.map(category => (
//           <CommonButton
//             key={category}
//             onClick={() => setSelectedCategory(category)}
//             size='large'
//             shape='round'
//             type={selectedCategory === category ? 'default' : 'default'}
//           >
//             {category}
//           </CommonButton>
//         ))}
//       </Categories>

//       <CardSection>
//         {filteredPolicies.length === 0 && <p>찜한 정책이 없습니다.</p>}

//         {filteredPolicies.map(item => {
//           const oneLineExplanation =
//             item?.detail?.plcyExplnCn?.split('\n')[0] ||
//             item?.plcyExplnCn?.split('\n')[0] ||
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
//               applyDate={item.aplyYmd || '없음'}
//               dDay={calculateDDay(item.aplyYmd)}
//               onClick={() => navigate(`/policy/${item.plcyNo}`)}
//               title={item.plcyNm}
//               description={
//                 <p
//                   style={{
//                     whiteSpace: 'nowrap',
//                     overflow: 'hidden',
//                     textOverflow: 'ellipsis',
//                   }}
//                 >
//                   {oneLineExplanation}
//                 </p>
//               }
//               tags={[
//                 {
//                   type: 'blue',
//                   label: (() => {
//                     if (!item.region) return '';

//                     const regionList = Array.isArray(item.region)
//                       ? item.region
//                       : item.region.split(',').map(r => r.trim());

//                     return regionList.length > 1
//                       ? `${regionList[0]} 외 ${regionList.length - 1}개`
//                       : regionList[0];
//                   })(),
//                 },
//                 {
//                   type: getFieldTagType(fieldLabel),
//                   label: fieldLabel,
//                 },
//               ]}
//               showDivider={true}
//               width='100%'
//               height='auto'
//               layout='vertical'
//               isLiked={!!likedItems[item.plcyNo]}
//               onLikeToggle={() => toggleLike(item.plcyNo)}
//               showLikeButton={true}
//             />
//           );
//         })}
//       </CardSection>
//     </LikeWelfareContainer>
//   );
// };

// export default LikeWelfarePage;

// const LikeWelfareContainer = styled.div`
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

// const CardSection = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 16px;
//   padding-bottom: 40px;
// `;

// 중복 코드 정리
import React, { useState, useEffect, useMemo } from 'react';
import styled from 'styled-components';
import WelfareCard from '../../components/common/WelfareCard';
import CommonButton from '../../components/common/CommonButton';
import { useNavigate } from 'react-router-dom';
import { calculateDDay } from '../../utils/format';
import { useLikeStore } from '../../store/likeStore';
import { useAuthStore } from '../../store/authStore';
import {
  formatLabel,
  formatRegionLabel,
  getFieldTagType,
  getOneLineDescription,
} from '../../utils/welfareFormatter';

const LikeWelfarePage = () => {
  const navigate = useNavigate();

  /* 🔑 모든 Hook은 무조건 최상단 */
  const isLoggedIn = useAuthStore(state => state.isAuthenticated);
  const { likedItems, fetchInitialLikes, toggleLike } = useLikeStore();
  const [selectedCategory, setSelectedCategory] = useState('전체');

  /* 🔥 Hook은 조건 없이 항상 호출 */
  const likedPolicies = useMemo(() => {
    return Object.values(likedItems);
  }, [likedItems]);

  const filteredPolicies = useMemo(() => {
    if (selectedCategory === '전체') return likedPolicies;
    return likedPolicies.filter(policy => policy?.lclsfNm?.includes(selectedCategory));
  }, [likedPolicies, selectedCategory]);

  /* ✅ effect도 조건 없이 선언 */
  useEffect(() => {
    if (isLoggedIn) {
      fetchInitialLikes();
    }
  }, [isLoggedIn, fetchInitialLikes]);

  const categories = ['전체', '일자리', '복지·문화', '주거', '참여권리', '교육'];

  // /* 🔒 여기서부터 조건부 렌더링 */
  // if (!isLoggedIn) {
  //   return (
  //     <LikeWelfareContainer>
  //       <Title>관심 복지를 한눈에 👀</Title>
  //       <p>찜 목록을 보려면 로그인이 필요합니다.</p>
  //     </LikeWelfareContainer>
  //   );
  // }

  return (
    <LikeWelfareContainer>
      <Title>관심 복지를 한눈에 👀</Title>

      <Categories>
        {categories.map(category => (
          <CommonButton
            key={category}
            onClick={() => setSelectedCategory(category)}
            size='large'
            shape='round'
            type={selectedCategory === category ? 'default' : 'default'}
          >
            {category}
          </CommonButton>
        ))}
      </Categories>

      <CardSection>
        {filteredPolicies.length === 0 && <p>찜한 정책이 없습니다.</p>}

        {filteredPolicies.map(item => {
          const explanation = getOneLineDescription(item);
          const fieldLabel = formatLabel(item.lclsfNm?.split(','));
          const regionLabel = formatRegionLabel(item.region);

          return (
            <WelfareCard
              key={item.plcyNo}
              applyDate={item.aplyYmd || '없음'}
              dDay={calculateDDay(item.aplyYmd)}
              onClick={() => navigate(`/policy/${item.plcyNo}`)}
              title={item.plcyNm}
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
              tags={[
                { type: 'blue', label: regionLabel },
                { type: getFieldTagType(fieldLabel), label: fieldLabel },
              ]}
              showDivider={true}
              width='100%'
              height='auto'
              layout='vertical'
              isLiked={!!likedItems[item.plcyNo]}
              onLikeToggle={() => toggleLike(item.plcyNo)}
              showLikeButton={true}
            />
          );
        })}
      </CardSection>
    </LikeWelfareContainer>
  );
};

export default LikeWelfarePage;

const LikeWelfareContainer = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  margin-top: 70px;
  padding: 16px;
  box-sizing: border-box;
`;

const Title = styled.div`
  margin-bottom: 24px;
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-20);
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

const CardSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding-bottom: 40px;
`;
