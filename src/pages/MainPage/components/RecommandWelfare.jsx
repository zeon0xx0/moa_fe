import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import WelfareCard from '../../../components/common/WelfareCard';
import { calculateDDay } from '../../../utils/format';
import { useWelfareStore } from '../../../store/welfareStore';
import { useAuthStore } from '../../../store/authStore';
import { useLikeStore } from '../../../store/likeStore';
import {
  formatLabel,
  formatRegionLabel,
  getFieldTagType,
  getOneLineDescription,
} from '../../../utils/welfareFormatter';
import { getRecommendationApi } from '../../../apis/recommendationApi';

const COLOR_LIST = ['#E8F0FE', '#FEEFF2', '#E4F7EC', '#FFF7D6', '#EFEAFF'];

const RecommandWelfare = () => {
  const {
    setRecommendation,
    getRecommendation,
    recommendationLoading,
    setRecommendationLoading,
    fetchTopViewCounts,
    topViewCounts,
  } = useWelfareStore();

  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { likedItems, toggleLike } = useLikeStore();

  useEffect(() => {
    const load = async () => {
      try {
        if (isAuthenticated) {
          setRecommendationLoading(true);
          const data = await getRecommendationApi();
          setRecommendation(data);
        } else {
          await fetchTopViewCounts();
        }
      } catch (e) {
        console.error('추천 조회 실패', e);
      }
    };

    load();
  }, [fetchTopViewCounts, isAuthenticated, setRecommendation, setRecommendationLoading]);

  const recommendationList = getRecommendation();
  const displayList = isAuthenticated
    ? recommendationList.slice(0, 5)
    : (topViewCounts || []).slice(0, 5);

  if (isAuthenticated && recommendationLoading && displayList.length === 0) {
    return null;
  }

  if (!displayList.length) return null;

  const isLoggedIn = isAuthenticated;

  return (
    <RecommandWelfareSection>
      <RecommandWelfareTitle>
        🌈 모아 <Highlight>{isLoggedIn ? '맞춤' : 'PICK'}</Highlight> 추천 복지
      </RecommandWelfareTitle>

      <RecommandWelfareSectionTitle>
        {isLoggedIn
          ? '고객님을 위한 맞춤 추천 복지예요!'
          : '로그인하면 나에게 딱 맞는 복지를 볼 수 있어요!'}
        {isLoggedIn && (
          <MoreButton onClick={() => navigate('/recommand')}>
            더보기 <span>&gt;</span>
          </MoreButton>
        )}
      </RecommandWelfareSectionTitle>
      <SliderContainer>
        {displayList.map((item, index) => {
          const cardColor = COLOR_LIST[index % COLOR_LIST.length];
          const explanation = getOneLineDescription(item);
          const fieldLabel = formatLabel(item.lclsfNm?.split(','));
          const regionLabel = formatRegionLabel(item.region);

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
                  { type: 'blue', label: regionLabel },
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
