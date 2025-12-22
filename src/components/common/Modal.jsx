// import React from 'react';
// import LoginPage from '../../pages/LoginPage';
// import styled from 'styled-components';

// const Modal = ({ isVisible, onClose, children }) => {
//   if (!isVisible) return null;

//   return (
//     <ModalOverlay>
//       <ModalContent>
//         {children}
//         <CloseButton onClick={onClose}>둘러보기</CloseButton>
//       </ModalContent>
//     </ModalOverlay>
//   );
// };

// export default Modal;

// const ModalOverlay = styled.div`
//   position: fixed;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100vh;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   z-index: 1000;
// `;

// const ModalContent = styled.div`
//   padding: 20px;
//   display: flex;
//   flex-direction: column;
// `;

// const CloseButton = styled.div`
//   position: absolute;
//   top: 20px;
//   right: 20px;
//   font-size: var(--font-size-12);
//   background: none;
//   border: none;
//   border: 2px solid var(--color-bg-secondary);
//   border-radius: 12px;
//   padding: 6px;
// `;

import React, { useState, useEffect } from 'react';
import Modal from '../components/common/Modal'; // Modal 컴포넌트 import
import styled from 'styled-components';
import KakaoIcon from '../assets/ic-kakao.svg';
import GoogleIcon from '../assets/ic-google.svg';
import MainIllustration from '../assets/img-robots.png'; // 일러스트 이미지

const LoginPage = () => {
  const [isModalVisible, setIsModalVisible] = useState(true); // 모달 visible 상태 관리

  const handleCloseModal = () => {
    setIsModalVisible(false); // 모달 닫기
  };

  // 모달이 열리면 스크롤을 막고, 모달이 닫히면 다시 스크롤을 허용
  useEffect(() => {
    if (isModalVisible) {
      document.body.style.overflow = 'hidden'; // 스크롤 비활성화
    } else {
      document.body.style.overflow = ''; // 스크롤 활성화
    }

    return () => {
      document.body.style.overflow = ''; // 컴포넌트 언마운트 시 스크롤 복원
    };
  }, [isModalVisible]);

  return (
    <>
      <Modal isVisible={isModalVisible} onClose={handleCloseModal}>
        <LoginContainer>
          <TextSection>
            <MainText>복지 혜택</MainText>
            <MainText>손쉽게 찾아보세요!</MainText>
          </TextSection>

          <Illustration src={MainIllustration} alt='메인 일러스트' />

          <ButtonSection>
            <KakaoButton>
              <img src={KakaoIcon} alt='카카오' />
              카카오로 시작하기
            </KakaoButton>
            <GoogleButton>
              <img src={GoogleIcon} alt='구글' />
              구글로 시작하기
            </GoogleButton>
          </ButtonSection>
        </LoginContainer>
      </Modal>
    </>
  );
};

// Styled Components
const LoginContainer = styled.div`
  padding: 20px;
  text-align: center;
`;

const TextSection = styled.div`
  margin-bottom: 20px;
`;

const MainText = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: #333;
`;

const Illustration = styled.img`
  width: 100%;
  max-width: 300px;
  margin-bottom: 20px;
`;

const ButtonSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const KakaoButton = styled.button`
  background-color: #fee500;
  color: #3e1c1c;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  gap: 10px;
  border: none;
`;

const GoogleButton = styled.button`
  background-color: #db4437;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  gap: 10px;
  border: none;
`;

export default LoginPage;
