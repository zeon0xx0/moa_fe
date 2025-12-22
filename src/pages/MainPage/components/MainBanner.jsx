import styled from 'styled-components';
import CategoryMenu from './CategoryMenu';
import PopularWelfare from './PopularWelfare';
import RecommandWelfare from './RecommandWelfare';
import YouthSpace from './YouthSpace';
import { useEffect, useState } from 'react';
import Input from '../../../components/common/Input';
import SearchIcon from '../../../assets/ic-search.svg';
import useSearchStore from '../../../store/useSearchStore';
import { useNavigate } from 'react-router-dom';

const MainBanner = () => {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { openSearch } = useSearchStore();
  const navigate = useNavigate();

  // ⭐️ 1. API 호출 및 데이터 설정 (로컬 스토리지 캐싱 로직 추가)
  useEffect(() => {
    // 캐싱을 위한 상수 정의
    const CACHE_KEY = 'cachedBanners';
    const CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24시간 (밀리초 단위)

    const fetchTopBanners = async () => {
      // 1. 로컬 스토리지에서 캐시된 데이터 확인
      const cachedData = localStorage.getItem(CACHE_KEY);

      if (cachedData) {
        try {
          const { timestamp, banners: storedBanners } = JSON.parse(cachedData);
          const now = new Date().getTime();

          // 캐시 유효성 검사 (24시간 이내인지 확인)
          if (now - timestamp < CACHE_DURATION_MS) {
            setBanners(storedBanners);
            console.log('✅ 캐시된 배너 데이터 사용');
            return; // 유효한 캐시가 있으면 API 호출을 건너뛰고 종료
          } else {
            console.log('❌ 캐시 만료. API 재호출 시작.');
          }
        } catch (e) {
          console.error('캐시 데이터 파싱 오류:', e);
          // 파싱 오류 발생 시 캐시를 무시하고 API 호출로 넘어감
        }
      }

      // 2. API 호출 (캐시가 없거나 만료된 경우)
      try {
        const response = await fetch('http://localhost:8080/api/v1/youth-contents/top5');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // API 응답 데이터를 배너 형식 { id: pstSn, img: atchFile }으로 변환
        const processedBanners = data.map((item, index) => ({
          id: item.pstSn || index,
          img: item.atchFile,
        }));

        // atchFile 데이터가 유효한 항목만 필터링 (Base64 데이터가 'data:'로 시작하는지 확인)
        const validBanners = processedBanners.filter(b => b.img && b.img.startsWith('data:'));

        if (validBanners.length > 0) {
          setBanners(validBanners);
          console.log(`API 배너 로드 성공 (${validBanners.length}개)`);

          // 3. 로컬 스토리지에 새로운 데이터와 현재 시간 저장 (캐싱)
          const dataToCache = {
            timestamp: new Date().getTime(),
            banners: validBanners,
          };
          localStorage.setItem(CACHE_KEY, JSON.stringify(dataToCache));
          console.log('📦 새 배너 데이터를 로컬 스토리지에 캐싱');
        } else {
          console.warn('API에서 유효한 Base64 이미지 데이터(atchFile)를 찾지 못했습니다.');
        }
      } catch (error) {
        console.error('API 호출 실패:', error);
      }
    };

    fetchTopBanners();
  }, []); // 컴포넌트 마운트 시 한 번만 실행

  // ⭐️ 2. 배너 자동 슬라이드 로직 (기존과 동일)
  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => {
        const next = (prev + 1) % banners.length;
        console.log(`배너 전환: ${prev} -> ${next}`);
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [banners]);

  // ⭐️ 3. 배너 클릭 시 상세 페이지 이동 함수 (기존과 동일)
  const handleBannerClick = id => {
    navigate(`/content/${id}`);
  };

  return (
    <BannerWrapper>
      <FirstSection>
        {/* 검색 인풋 */}
        <StyledInput
          type='text'
          placeholder='찾고 싶은 복지를 검색하세요'
          icon={<img src={SearchIcon} alt='검색' />}
          readOnly
          onClick={openSearch}
        />

        {/* 배너 이미지 및 슬라이드 */}
        <BannerImageWrapper>
          {banners.map(banner => (
            // ⭐️ 클릭 이벤트 핸들러 추가
            <BannerImageClickWrapper key={banner.id} onClick={() => handleBannerClick(banner.id)}>
              <BannerImage
                style={{
                  // Base64 문자열을 배경 이미지 소스로 사용
                  backgroundImage: `url(${banner.img})`,
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              />
            </BannerImageClickWrapper>
          ))}

          {/* 인디케이터 */}
          <IndicatorWrapper>
            {banners.map((_, index) => (
              <Dot key={index} $active={index === currentIndex} />
            ))}
          </IndicatorWrapper>
        </BannerImageWrapper>

        <CategoryMenu />
      </FirstSection>
      <SecondSection>
        <PopularWelfare />
      </SecondSection>
      <ThirdSection>
        <RecommandWelfare />
      </ThirdSection>
      <FourthSection>
        <YouthSpace />
      </FourthSection>
    </BannerWrapper>
  );
};

export default MainBanner;

// (아래 styled components 코드는 모두 동일하게 유지)

const BannerImageClickWrapper = styled.div`
  flex-shrink: 0;
  width: 100%;
  cursor: pointer;
`;

const BannerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 66px;
`;

const FirstSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 10px;
  padding: 15px;
`;

const BannerImageWrapper = styled.div`
  display: flex;
  width: 100%;
  overflow: hidden;
  border-radius: 10px;
  position: relative;
`;

const BannerImage = styled.div`
  flex-shrink: 0;
  width: 100%;
  height: 200px;
  background-size: cover;
  background-position: top;
  transition: transform 0.7s ease-in-out;
  position: relative;
  background-color: var(--color-bg-secondary);
`;

const IndicatorWrapper = styled.div`
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${({ $active }) =>
    $active ? 'var(--color-bg-primary)' : 'rgba(255, 255, 255, 0.6)'};
`;

const SecondSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
  background-color: var(--color-bg-secondary);
`;

const ThirdSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
`;

const FourthSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
  background-color: var(--color-bg-secondary);
`;

const StyledInput = styled(Input)`
  width: 100%;
  margin-bottm: 10px;
  font-size: var(--font-size-14);

  input {
    border: none;
    border-radius: 15px;
    width: 100%;
    background-color: var(--color-bg-secondary);
  }
`;
