import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const BottomSheet = ({
  isOpen,
  onClose,
  expandLevel = 'small',
  animation = 'ease',
  duration = '0.3s',
  height,
  children,
}) => {
  const sheetRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = e => {
      if (sheetRef.current && !sheetRef.current.contains(e.target)) {
        onClose?.();
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <Overlay isOpen={isOpen}>
      <Sheet
        ref={sheetRef}
        expandLevel={expandLevel}
        animation={animation}
        duration={duration}
        isOpen={isOpen}
        height={height}
      >
        <Content>{children}</Content>
      </Sheet>
    </Overlay>
  );
};

export default BottomSheet;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  z-index: 999;
  pointer-events: auto;
`;

const Sheet = styled.div`
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translate(-50%, ${({ isOpen }) => (isOpen ? '0%' : '100%')});
  width: 100%;
  max-width: 480px;
  background-color: white;
  height: ${({ height, expandLevel }) =>
    height
      ? height
      : expandLevel === 'large'
        ? '580px'
        : expandLevel === 'medium'
          ? '300px'
          : '110px'};
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  box-shadow: 0 -2px 6px rgba(0, 0, 0, 0.1);
  //transition: height 0.3s ease;
  transition: transform ${({ duration }) => duration} ${({ animation }) => animation};
  display: flex;
  z-index: 1000;
  flex-direction: column;
  overflow: visible;
`;

const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0px;
  -webkit-overflow-scrolling: touch;
  // padding: 16px;
  box-sizing: border-box;
  height: 100%;
  pointer-events: auto;

  scrollbar-width: none;
  -ms-overflow-style: none;
  ::-webkit-scrollbar {
    display: none;
  }
`;
