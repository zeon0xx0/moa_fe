import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import WelfareCard from '../../../components/common/WelfareCard';
import { fetchYouthSpaces } from '../../../apis/spaceApi';

const YouthSpace = () => {
  const [youthCenters, setYouthCenters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadYouthCenters = async () => {
      try {
        const data = await fetchYouthSpaces();
        setYouthCenters(data);
      } catch (e) {
        console.error('청년 공간 로드 실패:', e);
      }
    };

    loadYouthCenters();
  }, []);

  const random = useMemo(() => {
    if (!youthCenters) return [];

    const shuffled = [...youthCenters].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 7);
  }, [youthCenters]);

  return (
    <YouthSpaceSection>
      <TitleRow>
        <YouthSpaceTitle>🏠 청년 ON 공간</YouthSpaceTitle>
        <MoreButton onClick={() => navigate('/space')}>
          더보기 <span>&gt;</span>
        </MoreButton>
      </TitleRow>
      <SliderContainer>
        {random.map(center => (
          <WelfareCard
            showLikeButton={false}
            key={center.id}
            title={center.centerName}
            description={
              <DescWrapper>
                <div>{center.roadAddress}</div>
                <div>☎ 문의: {center.contact || '정보 없음'}</div>
                <div>✪ 홈페이지: {center.homepageUrl || '정보 없음'}</div>
              </DescWrapper>
            }
            width='323px'
            height='170px'
            layout='horizontal'
            onClick={() => {
              if (center.homepageUrl) {
                window.open(center.homepageUrl, '_blank');
              }
            }}
          />
        ))}
      </SliderContainer>
    </YouthSpaceSection>
  );
};

export default YouthSpace;

const YouthSpaceSection = styled.div`
  width: 100%;
  box-sizing: border-box;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

const MoreButton = styled.button`
  background: none;
  border: none;
  color: #888;
  margin-top: 5px;
  font-size: 11px;
  text-decoration: underline;
  text-underline-offset: 2px;
`;

const YouthSpaceTitle = styled.div`
  font-size: var(--font-size-20);
  font-weight: var(--font-weight-semibold);
`;

const SliderContainer = styled.div`
  display: flex;
  overflow-x: scroll;
  margin-bottom: 30px;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
  gap: 16px;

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

const DescWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
