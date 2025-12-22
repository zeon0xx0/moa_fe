// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import CommonButton from '../../components/common/CommonButton';
// import WelfareTitleSection from './components/WelfareTitleSection';
// import WelfareContentSection from './components/WelfareContentSection';
// import { useParams } from 'react-router-dom';
// import getData from '../../../api';
// import { useLike } from '../../utils/userLike';

// const WelfareDetailPage = () => {
//   // const [isLiked, setIsLiked] = useState(false);
//   const [applyUrl, setApplyUrl] = useState('');
//   const { plcyNo } = useParams();

//   const { likedItems, toggleLike, fetchInitialLikedItems } = useLike();

//   const isCurrentlyLiked = !!likedItems[plcyNo];

//   // ⭐️ useLike 훅 사용
//   useEffect(() => {
//     const fetchWelfareData = async () => {
//       try {
//         const data = await getData(`/policy/${plcyNo}`);
//         setApplyUrl(data.applyUrl);
//       } catch (error) {
//         console.error('복지 상세 데이터 로딩 오류: ', error);
//       }
//     };
//     if (plcyNo) {
//       fetchWelfareData();
//       fetchInitialLikedItems();
//     }
//   }, [plcyNo, fetchInitialLikedItems]);

//   // const handleLikeToggle = () => {
//   //   setIsLiked(prev => !prev);
//   // };

//   const handleLikeToggleClick = () => {
//     if (plcyNo) {
//       toggleLike(plcyNo);
//     }
//   };

//   const handleApplyClick = () => {
//     if (applyUrl) {
//       window.open(applyUrl.applyUrl, '_blank');
//     } else {
//       alert('신청 URL 정보가 없습니다.');
//     }
//   };
//   return (
//     <div>
//       <WelfareTitleSection
//         // isLiked={isLiked} onLikeToggle={handleLikeToggle}
//         isLiked={isCurrentlyLiked}
//         onLikeToggle={handleLikeToggleClick}
//       />
//       <WelfareContentSection />
//       <DetailWrapper>
//         <Bottom>
//           <CommonButton type='primary' size='large' block onClick={handleApplyClick}>
//             담당기관 바로가기
//           </CommonButton>
//         </Bottom>
//       </DetailWrapper>
//     </div>
//   );
// };

// export default WelfareDetailPage;

// const DetailWrapper = styled.div`
//   display: flex;
//   flex-direction: column;
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   padding: 20px;
//   gap: 15px;
//   justify-content: center;
//   align-items: center;
//   margin-top: 70px;
// `;

// const Bottom = styled.div`
//   width: 100%;
//   max-width: 480px;
//   height: 74px;
//   display: flex;
//   padding: 0 12px;
//   z-index: 2000;
//   justify-content: space-around;
//   align-items: center;
//   border-top: 1px solid var(--color-border-primary);
//   background-color: var(--color-bg-primary);
//   position: fixed;
//   bottom: 0;
//   justify-content: center;
//   align-items: center;
// `;


//zustand로 변경
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import CommonButton from '../../components/common/CommonButton';
import WelfareTitleSection from './components/WelfareTitleSection';
import WelfareContentSection from './components/WelfareContentSection';
import { useParams } from 'react-router-dom';
import getData from '../../../api';
import { useLikeStore } from '../../store/likeStore';

const WelfareDetailPage = () => {
  // const [isLiked, setIsLiked] = useState(false);
  const [applyUrl, setApplyUrl] = useState('');
  const { plcyNo } = useParams();

  const { likedItems, toggleLike } = useLikeStore();

  const isCurrentlyLiked = !!likedItems[plcyNo];

  // ⭐️ useLike 훅 사용
  useEffect(() => {
    const fetchWelfareData = async () => {
      try {
        const data = await getData(`/policy/${plcyNo}`);
        setApplyUrl(data.applyUrl);
      } catch (error) {
        console.error('복지 상세 데이터 로딩 오류: ', error);
      }
    };
    if (plcyNo) {
      fetchWelfareData();
    }
  }, [plcyNo]);

  // const handleLikeToggle = () => {
  //   setIsLiked(prev => !prev);
  // };

  const handleLikeToggleClick = () => {
    if (plcyNo) {
      toggleLike(plcyNo);
    }
  };

  const handleApplyClick = () => {
    if (applyUrl) {
      window.open(applyUrl.applyUrl, '_blank');
    } else {
      alert('신청 URL 정보가 없습니다.');
    }
  };
  return (
    <div>
      <WelfareTitleSection
        // isLiked={isLiked} onLikeToggle={handleLikeToggle}
        isLiked={isCurrentlyLiked}
        onLikeToggle={handleLikeToggleClick}
      />
      <WelfareContentSection />
      <DetailWrapper>
        <Bottom>
          <CommonButton type='primary' size='large' block onClick={handleApplyClick}>
            담당기관 바로가기
          </CommonButton>
        </Bottom>
      </DetailWrapper>
    </div>
  );
};

export default WelfareDetailPage;

const DetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
  gap: 15px;
  justify-content: center;
  align-items: center;
  margin-top: 70px;
`;

const Bottom = styled.div`
  width: 100%;
  max-width: 480px;
  height: 74px;
  display: flex;
  padding: 0 12px;
  z-index: 2000;
  justify-content: space-around;
  align-items: center;
  border-top: 1px solid var(--color-border-primary);
  background-color: var(--color-bg-primary);
  position: fixed;
  bottom: 0;
  justify-content: center;
  align-items: center;
`;
