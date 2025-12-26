// // src/hooks/useNotificationCount.js

// import { useState, useEffect, useCallback } from 'react';

// const API_NOTIFICATION_URL = 'http://localhost:8080/notification/user';

// const useNotificationCount = () => {
//   const [count, setCount] = useState(0);
//   const [isLoading, setIsLoading] = useState(false);

//   const fetchNotificationCount = useCallback(async () => {
//     const jwtToken = localStorage.getItem('jwtToken');

//     if (!jwtToken) {
//       setCount(0);
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const response = await fetch(API_NOTIFICATION_URL, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${jwtToken}`,
//         },
//       });

//       if (response.status === 204) {
//         setCount(0);
//       } else if (!response.ok) {
//         console.error('알림 개수 조회 API 오류:', response.status);
//         setCount(0);
//       } else {
//         const data = await response.json();

//         const unreadCount = data.filter(notification => !notification.isRead).length;

//         setCount(unreadCount);
//       }
//     } catch (err) {
//       console.error('알림 개수 조회 중 오류 발생:', err);
//       setCount(0);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchNotificationCount();
//   }, [fetchNotificationCount]);

//   return { count, isLoading, fetchNotificationCount };
// };

// export default useNotificationCount;

//zustand로 변경
// src/hooks/useNotificationCount.js

import { useState, useEffect, useCallback } from 'react';
import { useAuthStore } from '../store/authStore';

const API_NOTIFICATION_URL = 'http://localhost:8080/notification/user';

const useNotificationCount = () => {
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated, jwtToken } = useAuthStore();

  const fetchNotificationCount = useCallback(async () => {
    if (!isAuthenticated || !jwtToken) return;

    setIsLoading(true);

    try {
      const response = await fetch(API_NOTIFICATION_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
      });

      if (response.status === 204) {
        setCount(0);
      } else if (!response.ok) {
        console.error('알림 개수 조회 API 오류:', response.status);
        setCount(0);
      } else {
        const data = await response.json();

        const unreadCount = data.filter(notification => !notification.isRead).length;

        setCount(unreadCount);
      }
    } catch (err) {
      console.error('알림 개수 조회 중 오류 발생:', err);
      setCount(0);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, jwtToken]);

  useEffect(() => {
    fetchNotificationCount();
  }, [fetchNotificationCount]);

  return { count, isLoading, fetchNotificationCount };
};

export default useNotificationCount;
