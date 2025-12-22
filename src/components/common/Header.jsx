import React from 'react';
import LogoImage from '../../assets/img-logo.png';
import AlarmIcon from '../../assets/ic-alarm.svg'; // 알림 아이콘 이미지 경로
import BackIcon from '../../assets/ic-back.svg';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import useNotificationCount from '../../hooks/useNotificationCount';

const Header = ({
  title,
  showLogo = false,
  showBack = false,
  showAlarm = false,
  onBack,
  onLogoClick,
  onAlarmClick,
  children,
}) => {
  const navigate = useNavigate();
  const handleBack = () => (onBack ? onBack() : navigate(-1));
  const handleLogo = () => (onLogoClick ? onLogoClick() : navigate('/'));
  const handleAlarm = () => (onAlarmClick ? onAlarmClick() : navigate('/alarm'));

  // 알림 개수 훅 사용
  const { count: notificationCount, isLoading } = useNotificationCount();

  return (
    <HeaderContainer hasChildren={!!children}>
      <LeftSection>
        {showBack && (
          <IconButton onClick={handleBack}>
            <img src={BackIcon} alt='뒤로가기' />
          </IconButton>
        )}

        {/* 1. 로고 렌더링 로직 추가 (LeftSection의 첫 번째 요소로) */}
        {showLogo && (
          <Logo onClick={handleLogo}>
            <img src={LogoImage} alt='로고' />
          </Logo>
        )}
      </LeftSection>

      {/* children이 있으면 children 렌더링, 없으면 title 렌더링 */}
      {children ? <div style={{ width: '100%' }}>{children}</div> : title && <Title>{title}</Title>}

      <RightSection>
        {showAlarm && (
          <AlarmIconWrapper onClick={handleAlarm}>
            <img src={AlarmIcon} alt='알림' />
            {!isLoading && notificationCount > 0 && (
              <NotificationBadge>{notificationCount}</NotificationBadge>
            )}
          </AlarmIconWrapper>
        )}
      </RightSection>
    </HeaderContainer>
  );
};

export default Header;

const HeaderContainer = styled.div`
  width: 100%;
  max-width: 480px;
  height: ${({ hasChildren }) => (hasChildren ? '75px' : '60px')}; /* ⭐ 조건부 높이 */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5px;
  border-bottom: 1px solid var(--color-bg-tertiary);
  background-color: var(--color-bg-primary);
  position: fixed;
  top: 0;
  z-index: 1000;
`;

const LeftSection = styled.div`
  gap: 8px;
  display: flex;
  align-items: center;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  margin-right: 12px;
`;

const Logo = styled.div`
  cursor: pointer;
  align-items: center;
  justify-content: center;
  display: flex;
  margin-top: 5px;
  // 기존 로고 스타일을 유지합니다.
  img {
    width: 85px; // 실제 로고 크기에 맞게 조정하세요.
    height: 85px; // 실제 로고 크기에 맞게 조정하세요.
  }
`;

const Title = styled.div`
  text-align: center;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: calc(100% - 150px);
`;

const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  margin-left: 7px;
  img {
    width: 24px;
    height: 24px;
  }
`;

// ⭐️ 알림 개수를 표시할 뱃지 스타일
const NotificationBadge = styled.span`
  position: absolute;
  /* RightSection의 IconButton을 기준으로 오른쪽 위에 위치하도록 조정 */
  top: -2px;
  right: -2px;
  background-color: #ff4d4f;
  color: white;
  border-radius: 50%;
  font-size: 10px;
  font-weight: bold;
  min-width: 16px; /* 최소 너비 */
  height: 16px;
  line-height: 16px;
  text-align: center;
  padding: 0 4px; /* 내부 여백으로 모양 조정 */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
`;

// ⭐️ 알림 아이콘을 감싸서 뱃지 위치를 잡기 위한 Wrapper
// 이 Wrapper를 IconButton 대신 사용하여 뱃지의 position: absolute 기준점을 제공합니다.
const AlarmIconWrapper = styled.div`
  position: relative;
  cursor: pointer;

  // 기존 IconButton의 스타일을 상속받도록 조정
  margin-left: 7px;

  img {
    width: 24px;
    height: 24px;
  }
`;
