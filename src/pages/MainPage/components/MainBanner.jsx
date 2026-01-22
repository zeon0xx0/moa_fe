import styled from 'styled-components';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBannerStore } from '../../../store/bannerStore';

const MainBanner = () => {
  const navigate = useNavigate();
  const { banners, fetchBanners } = useBannerStore();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetchBanners();
  }, [fetchBanners]);

  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [banners]);

  const handleBannerClick = id => {
    navigate(`/content/${id}`);
  };

  return (
    <BannerWrapper>
      <BannerImageWrapper>
        {banners.map(banner => (
          <BannerImageClickWrapper key={banner.id} onClick={() => handleBannerClick(banner.id)}>
            <BannerImage
              style={{
                backgroundImage: `url(${banner.img})`,
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            />
          </BannerImageClickWrapper>
        ))}

        <IndicatorWrapper>
          {banners.map((_, index) => (
            <Dot key={index} $active={index === currentIndex} />
          ))}
        </IndicatorWrapper>
      </BannerImageWrapper>
    </BannerWrapper>
  );
};

export default MainBanner;

const BannerImageClickWrapper = styled.div`
  flex-shrink: 0;
  width: 100%;
  cursor: pointer;
`;

const BannerWrapper = styled.div`
  display: flex;
  flex-direction: column;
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
