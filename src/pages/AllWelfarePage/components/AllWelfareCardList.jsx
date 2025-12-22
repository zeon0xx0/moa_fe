// import React, { useState } from 'react';
// import LogoImage from '../../../assets/img-logo.png';
// import WelfareCard from '../../../components/common/WelfareCard';
// import styled from 'styled-components';
// import { useNavigate } from 'react-router-dom';
// import { calculateDDay } from '../../../utils/format';
// import api from '../../../apis/axiosInstance';
// const BASE_URL = api.defaults.baseURL;

// const getFieldTagType = field => {
//   if (!field) return 'gray';

//   if (field.includes('일자리')) return 'sky';
//   if (field.includes('복지') || field.includes('복지문화')) return 'pink';
//   if (field.includes('주거')) return 'green';
//   if (field.includes('참여')) return 'yellow';
//   if (field.includes('교육')) return 'purple';

//   return 'gray';
// };
// const AllWelfareCardList = ({ welfareData }) => {
//   const [likedItems, setLikedItems] = useState({});

//   const navigate = useNavigate();
//   const toggleLike = async plcyNo => {
//     const isCurrentlyLiked = !!likedItems[plcyNo];
//     const actionType = isCurrentlyLiked ? 'DELETE' : 'POST';
//     const actionText = isCurrentlyLiked ? '찜 해지' : '찜 선택';

//     const currentUserId = localStorage.getItem('userId');
//     const jwtToken = localStorage.getItem('jwtToken');

//     console.log('-----------------------------------------');
//     console.log(`[ACTION] ${actionText}`);
//     console.log(`👤 현재 사용자 ID (userId): ${currentUserId || '로그인 필요'}`);
//     console.log(`📌 정책 번호 (plcyNo): ${plcyNo}`);
//     console.log(`📡 요청 방식: ${actionType}`);
//     console.log('-----------------------------------------');

//     const API_FAVORITES_URL = BASE_URL + '/api/v1/favorites';
//     // 로그인 및 토큰 확인
//     if (!currentUserId || !jwtToken) {
//       alert('찜 기능을 사용하려면 로그인해주세요.');
//       return;
//     }

//     try {
//       const response = await fetch(API_FAVORITES_URL, {
//         method: actionType,
//         headers: {
//           'Content-Type': 'application/json',
//           // ⭐️ JWT 인증 헤더 사용
//           Authorization: `Bearer ${jwtToken}`,
//         },
//         // 💡 [중요] 백엔드와 약속한 대로 plcyNo만 전송합니다.
//         // userId는 서버(JWT)에서 추출합니다.
//         body: JSON.stringify({
//           plcyNo: plcyNo,
//         }),
//       });

//       // 200번대 상태 코드(POST: 201, DELETE: 204)가 아니면 오류 처리
//       if (!response.ok) {
//         const errorBody = await response.text();
//         throw new Error(
//           `DB ${actionText} 실패: ${response.status} - ${errorBody.substring(0, 100)}...`
//         );
//       }

//       // 2. DB 작업 성공 시에만 UI 상태 업데이트 (하트 색상 변경)
//       console.log(`✅ DB 작업 성공: ${actionText}`);
//       setLikedItems(prev => ({
//         ...prev,
//         [plcyNo]: !prev[plcyNo],
//       }));
//     } catch (error) {
//       console.error(`❌ 찜 기능 오류 발생: ${error.message}`);
//       alert(`찜 기능 처리에 실패했습니다. 오류: ${error.message}`);
//     }
//   };

//   return (
//     <>
//       <AllWelfareCardListWrapper>
//         {welfareData.content.map(item => {
//           const oneLineExplanation = (item.detail?.plcyExplnCn || '').split('\n')[0];
//           const uniqueRegions = Array.from(new Set(item.region));
//           const regionLabel =
//             uniqueRegions.length > 1
//               ? `${uniqueRegions.slice(0, 2).join('')} ${uniqueRegions.length - 2 > 0 ? `외 ${uniqueRegions.length - 2}개` : ''}`
//               : uniqueRegions[0];

//           const renderFieldLabel = arr => {
//             if (!arr || arr.length === 0) return null;
//             if (arr.length === 1) return arr[0];
//             return `${arr.slice(0, 1).join(', ')}${arr.length > 1 ? ` 외 ${arr.length - 1}개` : ''}`;
//           };

//           const fieldLabel = renderFieldLabel(item.lclsfNm ? item.lclsfNm.split(',') : []);
//           return (
//             <WelfareCard
//               key={item.plcyNo}
//               layout='vertical'
//               width='100%'
//               height='auto'
//               dDay={calculateDDay(item.aplyYmd)}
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
//               applyDate={item.aplyYmd || '없음'}
//               onClick={() => navigate(`/policy/${item.plcyNo}`)}
//               showDivider={true}
//               isLiked={likedItems[item.plcyNo]}
//               onLikeToggle={() => toggleLike(item.plcyNo)}
//               showLikeButton={true}
//               tags={[
//                 { type: 'blue', label: regionLabel },
//                 { type: getFieldTagType(fieldLabel), label: fieldLabel },
//               ]}
//             />
//           );
//         })}
//       </AllWelfareCardListWrapper>
//     </>
//   );
// };

// export default AllWelfareCardList;

// const AllWelfareCardListWrapper = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 16px;
//   margin-bottom: 30px;
//   justify-content: flex-start;
//   overflow-x: hidden;
//   flex-shrink: 0;

//   ::-webkit-scrollbar {
//     display: none;
//   }
// `;

//zustand로 변경
import React, { useState } from 'react';
import LogoImage from '../../../assets/img-logo.png';
import WelfareCard from '../../../components/common/WelfareCard';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { calculateDDay } from '../../../utils/format';
import api from '../../../apis/axiosInstance';
import { useAuthStore } from '../../../store/authStore';
const BASE_URL = api.defaults.baseURL;

const getFieldTagType = field => {
  if (!field) return 'gray';

  if (field.includes('일자리')) return 'sky';
  if (field.includes('복지') || field.includes('복지문화')) return 'pink';
  if (field.includes('주거')) return 'green';
  if (field.includes('참여')) return 'yellow';
  if (field.includes('교육')) return 'purple';

  return 'gray';
};
const AllWelfareCardList = ({ welfareData }) => {
  const { isAuthenticated, jwtToken, user } = useAuthStore();
  const [likedItems, setLikedItems] = useState({});

  const navigate = useNavigate();
  const toggleLike = async plcyNo => {
    const isCurrentlyLiked = !!likedItems[plcyNo];
    const actionType = isCurrentlyLiked ? 'DELETE' : 'POST';
    const actionText = isCurrentlyLiked ? '찜 해지' : '찜 선택';

    console.log('-----------------------------------------');
    console.log(`[ACTION] ${actionText}`);
    console.log(`👤 현재 사용자 ID (userId): ${isAuthenticated || '로그인 필요'}`);
    console.log(`📌 정책 번호 (plcyNo): ${plcyNo}`);
    console.log(`📡 요청 방식: ${actionType}`);
    console.log('-----------------------------------------');

    const API_FAVORITES_URL = BASE_URL + '/api/v1/favorites';
    // 로그인 및 토큰 확인
    if (!isAuthenticated || !jwtToken) {
      alert('찜 기능을 사용하려면 로그인해주세요.');
      return;
    }

    try {
      const response = await fetch(API_FAVORITES_URL, {
        method: actionType,
        headers: {
          'Content-Type': 'application/json',
          // ⭐️ JWT 인증 헤더 사용
          Authorization: `Bearer ${jwtToken}`,
        },
        // 💡 [중요] 백엔드와 약속한 대로 plcyNo만 전송합니다.
        // userId는 서버(JWT)에서 추출합니다.
        body: JSON.stringify({
          plcyNo: plcyNo,
        }),
      });

      // 200번대 상태 코드(POST: 201, DELETE: 204)가 아니면 오류 처리
      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(
          `DB ${actionText} 실패: ${response.status} - ${errorBody.substring(0, 100)}...`
        );
      }

      // 2. DB 작업 성공 시에만 UI 상태 업데이트 (하트 색상 변경)
      console.log(`✅ DB 작업 성공: ${actionText}`);
      setLikedItems(prev => ({
        ...prev,
        [plcyNo]: !prev[plcyNo],
      }));
    } catch (error) {
      console.error(`❌ 찜 기능 오류 발생: ${error.message}`);
      alert(`찜 기능 처리에 실패했습니다. 오류: ${error.message}`);
    }
  };

  return (
    <>
      <AllWelfareCardListWrapper>
        {welfareData.content.map(item => {
          const oneLineExplanation = (item.detail?.plcyExplnCn || '').split('\n')[0];
          const uniqueRegions = Array.from(new Set(item.region));
          const regionLabel =
            uniqueRegions.length > 1
              ? `${uniqueRegions.slice(0, 2).join('')} ${uniqueRegions.length - 2 > 0 ? `외 ${uniqueRegions.length - 2}개` : ''}`
              : uniqueRegions[0];

          const renderFieldLabel = arr => {
            if (!arr || arr.length === 0) return null;
            if (arr.length === 1) return arr[0];
            return `${arr.slice(0, 1).join(', ')}${arr.length > 1 ? ` 외 ${arr.length - 1}개` : ''}`;
          };

          const fieldLabel = renderFieldLabel(item.lclsfNm ? item.lclsfNm.split(',') : []);
          return (
            <WelfareCard
              key={item.plcyNo}
              layout='vertical'
              width='100%'
              height='auto'
              dDay={calculateDDay(item.aplyYmd)}
              title={item.plcyNm}
              description={
                <p
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {oneLineExplanation}
                </p>
              }
              applyDate={item.aplyYmd || '없음'}
              onClick={() => navigate(`/policy/${item.plcyNo}`)}
              showDivider={true}
              isLiked={likedItems[item.plcyNo]}
              onLikeToggle={() => toggleLike(item.plcyNo)}
              showLikeButton={true}
              tags={[
                { type: 'blue', label: regionLabel },
                { type: getFieldTagType(fieldLabel), label: fieldLabel },
              ]}
            />
          );
        })}
      </AllWelfareCardListWrapper>
    </>
  );
};

export default AllWelfareCardList;

const AllWelfareCardListWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 30px;
  justify-content: flex-start;
  overflow-x: hidden;
  flex-shrink: 0;

  ::-webkit-scrollbar {
    display: none;
  }
`;
