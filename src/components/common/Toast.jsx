import { useEffect, useState } from 'react';
import styled from 'styled-components';

const Toast = ({
  icon = null,
  isVisible,
  setIsVisible,
  message,
  duration = 3000,
  bgColor = 'white',
  width = '340px',
  top = '90px',
  iconBg = 'var(--color-brand-primary)',
}) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true); // 트랜지션 시작

      const timer = setTimeout(() => {
        setShow(false); // 사라지기 트랜지션
        setTimeout(() => setIsVisible(false), 300); // 트랜지션 끝난 후 언마운트
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, setIsVisible]);

  if (!isVisible) return null;

  return (
    <Wrapper bgColor={bgColor} width={width} top={top} show={show}>
      {icon && (
        <IconCircle iconBg={iconBg}>
          <IconImage src={icon} alt='아이콘' />
        </IconCircle>
      )}
      <Message>{message}</Message>
    </Wrapper>
  );
};

export default Toast;

const Wrapper = styled.div`
  position: fixed;
  left: 50%;
  top: ${({ top }) => top};
  transform: translateX(-50%) ${({ show }) => (show ? 'translateY(0)' : 'translateY(-12px)')};

  display: flex;
  align-items: center;
  gap: 12px;

  width: ${({ width }) => width};
  max-width: 90%;
  padding: 16px 20px;

  border-radius: 12px;
  background: ${({ bgColor }) => bgColor};
  color: white;
  z-index: 9999;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.25);

  opacity: ${({ show }) => (show ? 1 : 0)};
  transition:
    opacity 0.35s ease,
    transform 0.35s ease;
`;

const IconCircle = styled.div`
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 50%;
  background-color: ${({ iconBg }) => iconBg};

  display: flex;
  justify-content: center;
  align-items: center;
`;

const IconImage = styled.img`
  width: 16px;
  height: 16px;
`;

const Message = styled.div`
  flex: 1;
  font-size: var(--font-size-14);
  color: black;
  line-height: 1.35;
  white-space: pre-line;
`;
