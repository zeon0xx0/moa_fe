//사용자 현재 위치 원으로
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import DotIcon from '../../../assets/ic-dot.svg';
import LocationIcon from '../../../assets/ic-location.svg';
import api from '../../../apis/axiosInstance';
const BASE_URL = api.defaults.baseURL;
const SpaceMap = ({
  setAllSpaces,
  setMap,
  map,
  expandLevel,
  isSheetOpen,
  userLocation,
  setUserLocation,
  onMarkerClick,
  onEmptyClick,
}) => {
  const [_spaces, setSpaces] = useState([]);
  const [userMarker, setUserMarker] = useState(null);

  useEffect(() => {
    const KAKAO_MAP_API_KEY = import.meta.env.VITE_KAKAO_MAP_API_KEY;
    if (!KAKAO_MAP_API_KEY) {
      console.error('kakao map api key 설정되지 않음');
      return;
    }

    if (window.kakao && window.kakao.maps) {
      initMap(); // 지도 초기화
    } else {
      const script = document.createElement('script');
      script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_MAP_API_KEY}&autoload=false&libraries=services`;
      script.async = true;
      script.onload = () => window.kakao.maps.load(initMap);
      document.head.appendChild(script);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initMap = () => {
    const { kakao } = window;
    const container = document.getElementById('map');
    if (!container) return;

    const options = {
      center: new kakao.maps.LatLng(37.5665, 126.978),
      level: 5,
    };
    const mapInstance = new kakao.maps.Map(container, options);
    setMap(mapInstance);

    requestUserLocation(mapInstance);
    fetchSpaces(mapInstance);

    // 지도 빈 공간 클릭 이벤트 추가
    kakao.maps.event.addListener(mapInstance, 'click', () => {
      if (onEmptyClick) onEmptyClick();
    });
  };

  const blueDotHtml = `
  <div style="
    width: 12px;
    height: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
  ">
    <img 
      src="${DotIcon}" 
      style="
        width: 100%;
        height: 100%;
        object-fit: contain;
        animation: pulse 1.5s infinite;
      "
    />
  </div>
`;

  const initUserMarker = (mapInstance, lat, lng) => {
    const { kakao } = window;

    const overlay = new kakao.maps.CustomOverlay({
      position: new kakao.maps.LatLng(lat, lng),
      content: blueDotHtml,
      xAnchor: 0.5,
      yAnchor: 0.5,
      zIndex: 9999,
    });

    overlay.setMap(mapInstance);
    setUserMarker(overlay);
  };

  const updateUserMarker = (lat, lng) => {
    if (!userMarker) return;

    const { kakao } = window;
    userMarker.setPosition(new kakao.maps.LatLng(lat, lng));
  };

  const requestUserLocation = mapInstance => {
    if (!navigator.geolocation) {
      alert('현재 위치를 사용할 수 없습니다.');
      return;
    }

    navigator.geolocation.watchPosition(
      pos => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        const { kakao } = window;
        const coords = new kakao.maps.LatLng(lat, lng);

        setUserLocation({ lat, lng });
        // mapInstance.panTo(coords);

        if (!userMarker) {
          initUserMarker(mapInstance, lat, lng);
          mapInstance.panTo(coords);
        } else {
          updateUserMarker(lat, lng);
        }
        // mapInstance.panTo(new kakao.maps.LatLng(lat, lng));
      },
      err => {
        console.error(err);
        alert('위치 정보를 가져오지 못했습니다.');
      },
      { enableHighAccuracy: true } // GPS 기반으로 더 정확하게
    );
  };

  const fetchSpaces = async mapInstance => {
    const { kakao } = window;
    try {
      // const response = await fetch('http://localhost:8080/api/youth-centers');
      const response = await fetch(BASE_URL + '/api/youth-centers');

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      setSpaces(data);
      setAllSpaces(data);

      data.forEach(space => {
        console.log(`공간 ${space.centerName}의 위도/경도: ${space.latitude}, ${space.longitude}`);
        if (space.latitude && space.longitude) {
          const coords = new kakao.maps.LatLng(space.latitude, space.longitude);
          const marker = new kakao.maps.Marker({ map: mapInstance, position: coords });

          kakao.maps.event.addListener(marker, 'click', () => {
            if (onMarkerClick) onMarkerClick(space);
            mapInstance.panTo(coords);
          });
        }
      });
    } catch (error) {
      console.error('공간 정보를 가져오는 데 실패했습니다:', error);
      setSpaces([]);
    }
  };

  // 현재 위치 버튼 클릭 -> 지도 이동
  const goToCurrentLocation = () => {
    if (!map || !userLocation) return;

    const { kakao } = window;
    const coords = new kakao.maps.LatLng(userLocation.lat, userLocation.lng);
    map.panTo(coords);
  };

  return (
    <>
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.3); opacity: 0.7; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}
      </style>
      <MapWrapper>
        <div id='map' />

        <FloatingButton
          onClick={goToCurrentLocation}
          expandLevel={expandLevel}
          isSheetOpen={isSheetOpen}
        >
          <img src={LocationIcon} alt='내 위치' />
        </FloatingButton>
      </MapWrapper>
    </>
  );
};

export default SpaceMap;

const MapWrapper = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  height: 100vh;
  overflow: hidden;
  position: relative;
  touch-action: auto;

  #map {
    width: 100%;
    height: 100%;
  }
`;

const FloatingButton = styled.button`
  position: absolute;
  right: 14px;
  z-index: 2000;
  bottom: ${({ expandLevel, isSheetOpen }) => {
    if (!isSheetOpen) return '55px';
    if (expandLevel === 'small') return '115px';
    if (expandLevel === 'medium') return '306px';
    return '9999px';
  }};

  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: white;
  border: 2px solid #b3b3b3;

  display: flex;
  justify-content: center;
  align-items: center;

  transition: bottom 0.25s ease;
`;
