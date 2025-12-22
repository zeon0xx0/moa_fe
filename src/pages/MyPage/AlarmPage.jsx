// // src/pages/AlarmPage.jsx (파일명은 AlarmPage로 통일합니다.)
// import React, { useState, useEffect, useCallback } from 'react';
// import styled from 'styled-components';
// import { useNavigate } from 'react-router-dom';
// import api from '../../apis/axiosInstance';
// const BASE_URL = api.defaults.baseURL;
// const API_NOTIFICATION_URL = BASE_URL + '/notification/user';

// const AlarmPage = () => {
//   const navigate = useNavigate();
//   const [notifications, setNotifications] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchNotifications = useCallback(async () => {
//     const jwtToken = localStorage.getItem('jwtToken');

//     if (!jwtToken) {
//       setError('알림 목록을 보려면 로그인이 필요합니다.');
//       setIsLoading(false);
//       setNotifications([]);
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

//         // ⭐️ 정렬 로직 (최근 알림이 위로):
//         // 백엔드에서 created_at 필드를 기준으로 내림차순(DESC) 정렬해서 준다고 가정합니다.
//         // 만약 정렬되어 오지 않는다면, 클라이언트에서 created_at 필드를 기준으로 정렬해야 합니다.
//         // (여기서는 응답 객체에 'createdAt' 필드가 있다고 가정하고 클라이언트 정렬을 추가합니다.)
//         const sortedData = data.sort(
//           (a, b) => new Date(b.createdAt) - new Date(a.createdAt) // 최신(b)이 먼저 오도록 DESC 정렬
//         );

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

//   // --- 렌더링 로직 ---

//   return (
//     <AlarmContainer>
//       <Title>내 알림 목록 🔔</Title>

//       {isLoading && <p>알림을 불러오는 중...</p>}
//       {error && <ErrorMessage>{error}</ErrorMessage>}

//       {!isLoading && !error && notifications.length === 0 && (
//         <NoDataMessage>새로운 알림이 없습니다.</NoDataMessage>
//       )}

//       {/* ⭐️ 알림 목록 렌더링: 최근 알림이 맨 위로 정렬되어 표시됨 */}
//       <NotificationList>
//         {notifications.map(notification => (
//           // notification 객체에는 'id', 'message', 'createdAt' 등이 있다고 가정합니다.
//           <NotificationCard
//             key={notification.id}
//             onClick={() => {
//               // ⭐️ 정책 번호(plcyNo)를 이용해 상세 페이지로 이동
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

// // --- 스타일 컴포넌트 ---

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


//zustand로 변경
// src/pages/AlarmPage.jsx (파일명은 AlarmPage로 통일합니다.)
import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import api from '../../apis/axiosInstance';
import { useAuthStore } from '../../store/authStore';
const BASE_URL = api.defaults.baseURL;
const API_NOTIFICATION_URL = BASE_URL + '/notification/user';

const AlarmPage = () => {
  const { isAuthenticated, jwtToken } = useAuthStore();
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
      const response = await fetch(API_NOTIFICATION_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
      });

      if (response.status === 204) {
        setNotifications([]);
      } else if (!response.ok) {
        throw new Error(`API 오류: ${response.status}`);
      } else {
        const data = await response.json();

        // ⭐️ 정렬 로직 (최근 알림이 위로):
        // 백엔드에서 created_at 필드를 기준으로 내림차순(DESC) 정렬해서 준다고 가정합니다.
        // 만약 정렬되어 오지 않는다면, 클라이언트에서 created_at 필드를 기준으로 정렬해야 합니다.
        // (여기서는 응답 객체에 'createdAt' 필드가 있다고 가정하고 클라이언트 정렬을 추가합니다.)
        const sortedData = data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt) // 최신(b)이 먼저 오도록 DESC 정렬
        );

        setNotifications(sortedData);
        console.log(`✅ 알림 ${data.length}개 로드 성공`);
      }
    } catch (err) {
      console.error('알림 목록 조회 중 오류 발생:', err);
      setError('알림을 불러오는 중 오류가 발생했습니다: ' + err.message);
      setNotifications([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // --- 렌더링 로직 ---

  return (
    <AlarmContainer>
      <Title>내 알림 목록 🔔</Title>

      {isLoading && <p>알림을 불러오는 중...</p>}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      {!isLoading && !error && notifications.length === 0 && (
        <NoDataMessage>새로운 알림이 없습니다.</NoDataMessage>
      )}

      {/* ⭐️ 알림 목록 렌더링: 최근 알림이 맨 위로 정렬되어 표시됨 */}
      <NotificationList>
        {notifications.map(notification => (
          // notification 객체에는 'id', 'message', 'createdAt' 등이 있다고 가정합니다.
          <NotificationCard
            key={notification.id}
            onClick={() => {
              // ⭐️ 정책 번호(plcyNo)를 이용해 상세 페이지로 이동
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

// --- 스타일 컴포넌트 ---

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
