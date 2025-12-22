// //카카오 공유하기
// import React, { useEffect, useState } from 'react';
// import CommonTag from '../../../components/common/CommonTag';
// import styled from 'styled-components';
// import ShareIcon from '../../../assets/ic-share.svg';
// import HeartIcon from '../../../assets/ic-heart.svg';
// import HeartFillIcon from '../../../assets/ic-heart-fill.svg';
// import getData from '../../../../api';
// import { useParams } from 'react-router-dom';

// const getFieldTagType = field => {
//   if (!field) return 'gray';

//   if (field.includes('일자리')) return 'sky';
//   if (field.includes('복지') || field.includes('복지문화')) return 'pink';
//   if (field.includes('주거')) return 'green';
//   if (field.includes('참여')) return 'yellow';
//   if (field.includes('교육')) return 'purple';

//   return 'gray';
// };

// const summarizeLabel = value => {
//   if (!value) return '';

//   const list = Array.isArray(value) ? value : value.split(',').map(v => v.trim());

//   return list.length > 1 ? `${list[0]} 외 ${list.length - 1}개` : list[0];
// };

// const WelfareTitleSection = ({ isLiked, onLikeToggle }) => {
//   const isLoggedIn = !!localStorage.getItem('jwtToken');
//   const { plcyNo } = useParams();
//   const [welfareData, setWelfareData] = useState({
//     title: '',
//     lclsfNm: '',
//     description: '',
//     imageUrl: null,
//   });

//   useEffect(() => {
//     const fetchWelfareData = async () => {
//       try {
//         const data = await getData(`/policy/${plcyNo}`);
//         setWelfareData({
//           title: data.plcyNm,
//           lclsfNm: data.lclsfNm,
//           description: data.detail?.plcyExplnCn || '',
//           imageUrl: data.imgUrl || null,
//         });
//       } catch (error) {
//         console.error('복지 상세 데이터 로딩 오류: ', error);
//       }
//     };
//     if (plcyNo) {
//       fetchWelfareData();
//     }
//   }, [plcyNo]);

//   const handleShare = () => {
//     if (!window.Kakao) return;

//     if (!window.Kakao.isInitialized()) {
//       window.Kakao.init(import.meta.env.VITE_KAKAO_JAVASCRIPT_KEY);
//     }
//     const shareUrl = window.location.href;
//     //const isLocal = window.location.origin.includes('localhost');

//     // // 로컬에서 공유하기 눌러도 배포 주소로 보내게 강제
//     // const baseUrl = isLocal ? 'https://youthmoa.site' : window.location.origin;

//     // const shareUrl = `${baseUrl}/policy/${plcyNo}`;

//     const thumbnailUrl =
//       'https://raw.githubusercontent.com/zeon0xx0/moa/develop/src/assets/img-logo.png';

//     const safeTitle = welfareData.title
//       ? String(welfareData.title).replace(/\n/g, ' ')
//       : 'MOA 정책 정보';

//     const safeDescription = welfareData.description
//       ? String(welfareData.description).replace(/\n/g, ' ').slice(0, 200)
//       : `[MOA] ${safeTitle}`;

//     window.Kakao.Link.sendDefault({
//       objectType: 'feed',
//       content: {
//         title: safeTitle,
//         description: safeDescription,
//         imageUrl: thumbnailUrl,
//         link: {
//           mobileWebUrl: shareUrl,
//           webUrl: shareUrl,
//         },
//       },
//       buttons: [
//         {
//           title: '자세히 보기',
//           link: {
//             mobileWebUrl: shareUrl,
//             webUrl: shareUrl,
//           },
//         },
//       ],
//     });
//   };

//   return (
//     <TitleWrapper>
//       <Top>
//         {summarizeLabel(welfareData.lclsfNm) && (
//           <CommonTag type={getFieldTagType(welfareData.lclsfNm)}>
//             {summarizeLabel(welfareData.lclsfNm)}
//           </CommonTag>
//         )}

//         <RightButtons>
//           {isLoggedIn && (
//             <>
//               <ShareButton onClick={handleShare}>
//                 <img src={ShareIcon} alt='공유하기' />
//               </ShareButton>
//               <LikeButton
//                 onClick={e => {
//                   e.stopPropagation();
//                   onLikeToggle && onLikeToggle();
//                 }}
//               >
//                 <img src={isLiked ? HeartFillIcon : HeartIcon} alt='찜하기' />
//               </LikeButton>
//             </>
//           )}
//         </RightButtons>
//       </Top>
//       <Title>{welfareData.title}</Title>
//     </TitleWrapper>
//   );
// };

// export default WelfareTitleSection;

// const TitleWrapper = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
//   width: 100%;
//   padding: 20px;
//   margin-top: 70px;
// `;

// const Top = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
// `;

// const Title = styled.div`
//   font-size: var(--font-size-24);
//   font-weight: var(--font-weight-semibold);
//   line-height: var(--line-height-28);
//   margin-top: 4px;
// `;

// const RightButtons = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 6px;
// `;

// const LikeButton = styled.button`
//   background: none;
//   border: none;
//   padding: 4px;

//   img {
//     width: 20px;
//     height: 20px;

//     transition:
//       transform 0.15s ease,
//       opacity 0.15s ease;

//     &:active {
//       transform: scale(0.9);
//       opacity: 0.8;
//     }
//   }
// `;

// const ShareButton = styled.button`
//   background: none;
//   border: none;
//   padding: 4px;

//   img {
//     width: 25px;
//     height: 25px;

//     transition:
//       transform 0.15s ease,
//       opacity 0.15s ease;

//     &:active {
//       transform: scale(0.9);
//       opacity: 0.8;
//     }
//   }
// `;

//zustand로 변경
import React, { useEffect, useState } from 'react';
import CommonTag from '../../../components/common/CommonTag';
import styled from 'styled-components';
import ShareIcon from '../../../assets/ic-share.svg';
import HeartIcon from '../../../assets/ic-heart.svg';
import HeartFillIcon from '../../../assets/ic-heart-fill.svg';
import getData from '../../../../api';
import { useParams } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';

const getFieldTagType = field => {
  if (!field) return 'gray';

  if (field.includes('일자리')) return 'sky';
  if (field.includes('복지') || field.includes('복지문화')) return 'pink';
  if (field.includes('주거')) return 'green';
  if (field.includes('참여')) return 'yellow';
  if (field.includes('교육')) return 'purple';

  return 'gray';
};

const summarizeLabel = value => {
  if (!value) return '';

  const list = Array.isArray(value) ? value : value.split(',').map(v => v.trim());

  return list.length > 1 ? `${list[0]} 외 ${list.length - 1}개` : list[0];
};

const WelfareTitleSection = ({ isLiked, onLikeToggle }) => {
  const isLoggedIn = useAuthStore(state => state.isAuthenticated);
  const { plcyNo } = useParams();
  const [welfareData, setWelfareData] = useState({
    title: '',
    lclsfNm: '',
    description: '',
    imageUrl: null,
  });

  useEffect(() => {
    const fetchWelfareData = async () => {
      try {
        const data = await getData(`/policy/${plcyNo}`);
        setWelfareData({
          title: data.plcyNm,
          lclsfNm: data.lclsfNm,
          description: data.detail?.plcyExplnCn || '',
          imageUrl: data.imgUrl || null,
        });
      } catch (error) {
        console.error('복지 상세 데이터 로딩 오류: ', error);
      }
    };
    if (plcyNo) {
      fetchWelfareData();
    }
  }, [plcyNo]);

  const handleShare = () => {
    if (!window.Kakao) return;

    if (!window.Kakao.isInitialized()) {
      window.Kakao.init(import.meta.env.VITE_KAKAO_JAVASCRIPT_KEY);
    }
    const shareUrl = window.location.href;
    //const isLocal = window.location.origin.includes('localhost');

    // // 로컬에서 공유하기 눌러도 배포 주소로 보내게 강제
    // const baseUrl = isLocal ? 'https://youthmoa.site' : window.location.origin;

    // const shareUrl = `${baseUrl}/policy/${plcyNo}`;

    const thumbnailUrl =
      'https://raw.githubusercontent.com/zeon0xx0/moa/develop/src/assets/img-logo.png';

    const safeTitle = welfareData.title
      ? String(welfareData.title).replace(/\n/g, ' ')
      : 'MOA 정책 정보';

    const safeDescription = welfareData.description
      ? String(welfareData.description).replace(/\n/g, ' ').slice(0, 200)
      : `[MOA] ${safeTitle}`;

    window.Kakao.Link.sendDefault({
      objectType: 'feed',
      content: {
        title: safeTitle,
        description: safeDescription,
        imageUrl: thumbnailUrl,
        link: {
          mobileWebUrl: shareUrl,
          webUrl: shareUrl,
        },
      },
      buttons: [
        {
          title: '자세히 보기',
          link: {
            mobileWebUrl: shareUrl,
            webUrl: shareUrl,
          },
        },
      ],
    });
  };

  return (
    <TitleWrapper>
      <Top>
        {summarizeLabel(welfareData.lclsfNm) && (
          <CommonTag type={getFieldTagType(welfareData.lclsfNm)}>
            {summarizeLabel(welfareData.lclsfNm)}
          </CommonTag>
        )}

        <RightButtons>
          {isLoggedIn && (
            <>
              <ShareButton onClick={handleShare}>
                <img src={ShareIcon} alt='공유하기' />
              </ShareButton>
              <LikeButton
                onClick={e => {
                  e.stopPropagation();
                  onLikeToggle && onLikeToggle();
                }}
              >
                <img src={isLiked ? HeartFillIcon : HeartIcon} alt='찜하기' />
              </LikeButton>
            </>
          )}
        </RightButtons>
      </Top>
      <Title>{welfareData.title}</Title>
    </TitleWrapper>
  );
};

export default WelfareTitleSection;

const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  padding: 20px;
  margin-top: 70px;
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.div`
  font-size: var(--font-size-24);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-28);
  margin-top: 4px;
`;

const RightButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const LikeButton = styled.button`
  background: none;
  border: none;
  padding: 4px;

  img {
    width: 20px;
    height: 20px;

    transition:
      transform 0.15s ease,
      opacity 0.15s ease;

    &:active {
      transform: scale(0.9);
      opacity: 0.8;
    }
  }
`;

const ShareButton = styled.button`
  background: none;
  border: none;
  padding: 4px;

  img {
    width: 25px;
    height: 25px;

    transition:
      transform 0.15s ease,
      opacity 0.15s ease;

    &:active {
      transform: scale(0.9);
      opacity: 0.8;
    }
  }
`;
