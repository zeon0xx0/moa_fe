// import React, { useState, useEffect, useCallback } from 'react';
// import styled from 'styled-components';
// import { useNavigate } from 'react-router-dom';
// import api from '../../apis/axiosInstance';
// import { useAuthStore } from '../../store/authStore';

// const BASE_URL = api.defaults.baseURL;
// const API_NOTIFICATION_URL = BASE_URL + '/notification/user';

// const AlarmPage = () => {
//   const { isAuthenticated, jwtToken } = useAuthStore();
//   const navigate = useNavigate();
//   const [notifications, setNotifications] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchNotifications = useCallback(async () => {
//     if (!isAuthenticated) {
//       setError('로그인이 필요합니다.');
//       return;
//     }

//     setIsLoading(true);
//     setError(null);

//     try {
//       const response = await fetch(API_NOTIFICATION_URL, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${jwtToken}`,
//         },
//       });

//       if (response.status === 204) {
//         setNotifications([]);
//       } else if (!response.ok) {
//         throw new Error(`API 오류: ${response.status}`);
//       } else {
//         const data = await response.json();
//         const sortedData = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

//         setNotifications(sortedData);
//         console.log(`✅ 알림 ${data.length}개 로드 성공`);
//       }
//     } catch (err) {
//       console.error('알림 목록 조회 중 오류 발생:', err);
//       setError('알림을 불러오는 중 오류가 발생했습니다: ' + err.message);
//       setNotifications([]);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchNotifications();
//   }, [fetchNotifications]);

//   return (
//     <AlarmContainer>
//       <Title>내 알림 목록 🔔</Title>

//       {isLoading && <p>알림을 불러오는 중...</p>}
//       {error && <ErrorMessage>{error}</ErrorMessage>}

//       {!isLoading && !error && notifications.length === 0 && (
//         <NoDataMessage>새로운 알림이 없습니다.</NoDataMessage>
//       )}

//       <NotificationList>
//         {notifications.map(notification => (
//           <NotificationCard
//             key={notification.id}
//             onClick={() => {
//               if (notification.plcyNo) {
//                 navigate(`/policy/${notification.plcyNo}`);
//               }
//             }}
//           >
//             <MessageText>{notification.message}</MessageText>
//             <DateText>{new Date(notification.createdAt).toLocaleDateString()}</DateText>
//           </NotificationCard>
//         ))}
//       </NotificationList>
//     </AlarmContainer>
//   );
// };

// export default AlarmPage;

// const AlarmContainer = styled.div`
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   min-height: 100vh;
//   margin-top: 70px;
//   padding: 16px;
//   box-sizing: border-box;
// `;

// const Title = styled.div`
//   margin-bottom: 24px;
//   font-weight: var(--font-weight-semibold);
//   font-size: var(--font-size-20);
// `;

// const NotificationList = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 16px;
//   padding-bottom: 40px;
// `;

// const NotificationCard = styled.div`
//   background-color: var(--color-bg-secondary);
//   border-radius: 10px;
//   padding: 16px;
//   display: flex;
//   flex-direction: column;
//   box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
//   cursor: pointer;
//   transition: background-color 0.2s;

//   &:hover {
//     background-color: var(--color-bg-hover);
//   }
// `;

// const MessageText = styled.p`
//   font-size: var(--font-size-16);
//   font-weight: var(--font-weight-medium);
//   margin-bottom: 8px;
//   color: var(--color-text-primary);
// `;

// const DateText = styled.span`
//   font-size: var(--font-size-12);
//   color: var(--color-text-secondary);
//   align-self: flex-end;
// `;

// const ErrorMessage = styled.p`
//   color: #e53935;
//   font-weight: var(--font-weight-semibold);
//   margin-top: 20px;
// `;

// const NoDataMessage = styled.p`
//   color: var(--color-text-secondary);
//   text-align: center;
//   margin-top: 40px;
// `;

//api 분리
import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { getNotifications } from '../../apis/notificationApi';

const AlarmPage = () => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) {
      setError('로그인이 필요합니다.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await getNotifications();

      const sortedData = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setNotifications(sortedData);
    } catch (err) {
      console.error('알림 목록 조회 실패:', err);
      setError('알림을 불러오는 중 오류가 발생했습니다.');
      setNotifications([]);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <AlarmContainer>
      <Title>알림🔔</Title>

      {isLoading && <p>알림을 불러오는 중...</p>}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      {!isLoading && !error && notifications.length === 0 && (
        <NoDataMessage>새로운 알림이 없습니다.</NoDataMessage>
      )}

      <NotificationList>
        {notifications.map(notification => (
          <NotificationCard
            key={notification.id}
            onClick={() => {
              if (notification.plcyNo) {
                navigate(`/policy/${notification.plcyNo}`);
              }
            }}
          >
            <MessageText>{notification.message}</MessageText>
            <DateText>{new Date(notification.createdAt).toLocaleDateString()}</DateText>
          </NotificationCard>
        ))}
      </NotificationList>
    </AlarmContainer>
  );
};

export default AlarmPage;

const AlarmContainer = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  margin-top: 70px;
  padding: 16px;
  box-sizing: border-box;
`;

const Title = styled.div`
  margin-bottom: 24px;
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-20);
`;

const NotificationList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding-bottom: 40px;
`;

const NotificationCard = styled.div`
  background-color: var(--color-bg-secondary);
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--color-bg-hover);
  }
`;

const MessageText = styled.p`
  font-size: var(--font-size-16);
  font-weight: var(--font-weight-medium);
  margin-bottom: 8px;
  color: var(--color-text-primary);
`;

const DateText = styled.span`
  font-size: var(--font-size-12);
  color: var(--color-text-secondary);
  align-self: flex-end;
`;

const ErrorMessage = styled.p`
  color: #e53935;
  font-weight: var(--font-weight-semibold);
  margin-top: 20px;
`;

const NoDataMessage = styled.p`
  color: var(--color-text-secondary);
  text-align: center;
  margin-top: 40px;
`;
