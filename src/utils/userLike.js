import { useState, useCallback } from 'react';
import api from '../apis/axiosInstance';
const BASE_URL = api.defaults.baseURL;
// const API_FAVORITES_URL = 'http://localhost:8080/api/v1/favorites';
const API_FAVORITES_URL = BASE_URL + '/api/v1/favorites';

const API_INITIAL_LIKES_URL = API_FAVORITES_URL;

/**
 * 찜 (좋아요) 상태를 관리하고, 찜 조회 및 토글 기능을 제공하는 커스텀 훅
 * @returns {{likedItems: Object, toggleLike: Function, fetchInitialLikedItems: Function}}
 */
export const useLike = () => {
  // 찜 상태: { 'plcyNo': true, 'plcyNo': true, ... }
  const [likedItems, setLikedItems] = useState({});

  // 1. 찜 목록 초기 로드 함수 (이전과 동일)
  const fetchInitialLikedItems = useCallback(async () => {
    const jwtToken = localStorage.getItem('jwtToken');
    if (!jwtToken) {
      setLikedItems({});
      return;
    }

    try {
      const response = await fetch(API_INITIAL_LIKES_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
      });

      if (response.status === 204) {
        setLikedItems({});
      } else if (!response.ok) {
        throw new Error(`찜 목록 초기 로드 실패: ${response.status}`);
      } else {
        const data = await response.json();

        const initialLikes = data.reduce((acc, policy) => {
          acc[policy.plcyNo] = true;
          return acc;
        }, {});

        setLikedItems(initialLikes);
        console.log(`✅ [useLike] 찜 목록 ${Object.keys(initialLikes).length}개 초기 로드 성공`);
      }
    } catch (error) {
      console.error('❌ [useLike] 찜 목록 초기 로드 중 오류 발생:', error);
    }
  }, []);

  /**
   * 푸시 알림 권한을 요청하는 함수
   * @returns {Promise<void>}
   */
  const requestNotificationPermission = async () => {
    // Notification API를 지원하지 않는 경우
    if (!('Notification' in window)) {
      console.warn('이 브라우저는 알림을 지원하지 않습니다.');
      return;
    }

    // 권한 상태가 'default' (아직 묻지 않은 상태)인 경우에만 요청
    if (Notification.permission === 'default') {
      console.log('🔔 알림 권한을 요청합니다.');
      try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          console.log('✅ 알림 권한이 승인되었습니다.');
        } else if (permission === 'denied') {
          console.warn('🚫 알림 권한이 거부되었습니다.');
        }
      } catch (error) {
        console.error('❌ 알림 권한 요청 중 오류 발생:', error);
      }
    } else {
      console.log(`🔔 알림 권한 상태: ${Notification.permission}`);
    }
  };

  // 2. 찜 토글 함수
  const toggleLike = useCallback(
    async plcyNo => {
      const isCurrentlyLiked = !!likedItems[plcyNo];
      const actionType = isCurrentlyLiked ? 'DELETE' : 'POST';
      const actionText = isCurrentlyLiked ? '찜 해지' : '찜 선택';

      const jwtToken = localStorage.getItem('jwtToken');

      if (!localStorage.getItem('userId') || !jwtToken) {
        console.error('찜 기능을 사용하려면 로그인해야 합니다.');
        return;
      }

      if (!isCurrentlyLiked) {
        await requestNotificationPermission();
      }

      try {
        const response = await fetch(API_FAVORITES_URL, {
          method: actionType,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${jwtToken}`,
          },
          body: JSON.stringify({ plcyNo }),
        });

        if (!response.ok) {
          const errorBody = await response.text();
          throw new Error(
            `DB ${actionText} 실패: ${response.status} - ${errorBody.substring(0, 100)}...`
          );
        }

        console.log(`✅ [useLike] DB 작업 성공: ${actionText}`);
        setLikedItems(prev => ({
          ...prev,
          [plcyNo]: !prev[plcyNo],
        }));
      } catch (error) {
        console.error(`❌ [useLike] 찜 기능 오류 발생: ${error.message}`);
      }
    },
    [likedItems]
  );

  return { likedItems, toggleLike, fetchInitialLikedItems };
};
