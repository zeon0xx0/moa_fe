import React, { useEffect, useState } from 'react';
import CommonTag from '../../../components/common/CommonTag';
import styled from 'styled-components';
import ShareIcon from '../../../assets/ic-share.svg';
import HeartIcon from '../../../assets/ic-heart.svg';
import HeartFillIcon from '../../../assets/ic-heart-fill.svg';
import getData from '../../../../api';
import { useParams } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';
import { formatLabel, getFieldTagType } from '../../../utils/welfareFormatter';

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

  useEffect(() => {
    if (window.Kakao && !window.Kakao.isInitialized()) {
      window.Kakao.init(import.meta.env.VITE_KAKAO_JAVASCRIPT_KEY);
    }
  }, []);

  const handleShare = () => {
    const shareUrl = window.location.href;
    const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);

    // PC/localhost -> 카카오 웹 공유
    if (!isMobile) {
      const encodedUrl = encodeURIComponent(shareUrl);
      window.open(`https://share.kakao.com/?url=${encodedUrl}`, '_blank', 'noopener,noreferrer');
      return;
    }

    // 모바일 → 카카오 SDK
    if (!window.Kakao || !window.Kakao.Link) {
      console.warn('Kakao SDK not ready');
      return;
    }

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

  const fieldLabel = formatLabel(welfareData.lclsfNm?.split(','));

  return (
    <TitleWrapper>
      <Top>
        {fieldLabel && <CommonTag type={getFieldTagType(fieldLabel)}>{fieldLabel}</CommonTag>}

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
