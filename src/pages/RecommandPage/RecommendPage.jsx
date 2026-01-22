import React, { useState, useEffect, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import WelfareCardList from './components/WelfareCardList';
import CommonButton from '../../components/common/CommonButton';
import InfoIcon from '../../assets/ic-info.svg';
import CloseIcon from '../../assets/ic-close.svg';
import { getRecommendationApi } from '../../apis/recommendationApi';

const fadeInUp = keyframes`
  0% {
    opacity: 0;
    transform: translate(-50%, -10px);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
`;

const RecommandPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const [recommendation, setRecommendation] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  const categories = ['전체', '일자리', '복지문화', '주거', '참여권리', '교육'];

  const handleCategoryClick = useCallback(category => {
    setSelectedCategory(category);
    console.log(`✅ ${category} category selected for filtering.`);
  }, []);

  const fetchRecommendation = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getRecommendationApi();
      setRecommendation(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('추천 목록 조회 실패:', err);
      setError('추천 복지를 불러오는 중 오류가 발생했습니다.');
      setRecommendation([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecommendation();
  }, [fetchRecommendation]);

  const filteredPolicies = recommendation.filter(policy => {
    const policyCategory = (policy.lclsfNm || '').trim();
    const selected = selectedCategory.trim();

    if (selected === '전체') {
      return true; // '전체' 선택 시 모든 정책 반환
    }

    return policyCategory === selected;
  });
  const resultCount = filteredPolicies ? filteredPolicies.length : 0;

  // 로딩 및 오류 상태 처리
  if (isLoading)
    return (
      <PageContainer>
        <Title>로딩 중...</Title>
      </PageContainer>
    );
  if (error)
    return (
      <PageContainer>
        <Title style={{ color: 'red' }}>오류: {error}</Title>
      </PageContainer>
    );

  return (
    <PageContainer>
      <TopBanner>
        <TopRow>
          <Title>회원님을 위한 맞춤 정보 {resultCount}건</Title>

          <InfoButton onClick={() => setShowInfo(true)}>
            <img src={InfoIcon} alt='정보' />
          </InfoButton>

          {showInfo && (
            <InfoPopup>
              <PopupText>
                입력하신 나이, 지역, 학력 등 기본 조건을 기반으로 현재 고객님이 신청 자격을 충족하는
                복지 혜택을 추천드리는 서비스입니다.
                {'\n'}이 정보는 실제 복지 조건과 정확히 매칭하여 선별되었기 때문에, 목록에 포함된
                복지는 신청 시 혜택을 받을 가능성이 높습니다.
                {'\n'}
                추가 조건을 입력하시면 더욱 정교한 개인 맞춤 추천을 받으실 수 있어요.
              </PopupText>

              <CloseButton onClick={() => setShowInfo(false)}>
                <img src={CloseIcon} alt='닫기' />
              </CloseButton>
            </InfoPopup>
          )}
        </TopRow>

        <Categories>
          {categories.map(category => (
            <CommonButton
              key={category}
              onClick={() => handleCategoryClick(category)}
              // 선택된 카테고리만 'primary' 타입으로 표시
              type={selectedCategory === category ? 'default' : 'default'}
              size='large'
              shape='round'
            >
              {category}
            </CommonButton>
          ))}
        </Categories>
      </TopBanner>

      <ListWrapper>
        <ListScrollArea>
          <WelfareCardList policies={filteredPolicies} />
        </ListScrollArea>
      </ListWrapper>
    </PageContainer>
  );
};

export default RecommandPage;

const PageContainer = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  overscroll-behavior: none;
`;

const TopBanner = styled.div`
  padding-top: 50px;
  margin-top: 50px;
  width: 100%;
  padding: 24px 16px;
  padding-top: 40px;
  min-height: 200px;
  flex-shrink: 0;
  background: #9bcefa;

  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
`;

const Title = styled.div`
  margin: 0;
  padding: 10px;
  color: white;
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-20);
`;

const TopRow = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  margin-bottom: 12px;
`;

const InfoButton = styled.button`
  width: 20px;
  height: 20px;

  background: #ffffff;
  border-radius: 50%;
  border: none;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 3px;

  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 18px;
    height: 18px;
  }
`;

const InfoPopup = styled.div`
  position: absolute;
  top: 85px;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;

  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 10;

  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  opacity: 0;
  animation: ${fadeInUp} 0.35s ease-out forwards;
`;

const PopupText = styled.div`
  font-size: 12px;
  line-height: 1.5;
  color: #555;
  white-space: pre-line;
  flex: 1;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  margin-left: 8px;
  cursor: pointer;

  img {
    width: 20px;
    height: 20px;
  }

  &:active img {
    opacity: 0.6;
  }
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

const ListWrapper = styled.div`
  background: white;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;

  margin-top: -20px;
  flex: 1;

  overflow: hidden;
  position: relative;
  z-index: 1;
`;

const ListScrollArea = styled.div`
  height: 100%;
  padding: 30px 18px 60px;

  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;

  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;
