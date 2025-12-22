import styled from 'styled-components';
import CommonButton from '../common/CommonButton';
import { useEffect } from 'react';

const FullModalLayout = ({ title, children, onNext, disabled }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);
  return (
    <Overlay>
      <ModalContainer>
        <TextSection>
          <Title>{title}</Title>
        </TextSection>

        <Content>{children}</Content>
        <DetailWrapper>
          <Bottom>
            <CommonButton type='primary' size='large' block onClick={onNext} disabled={disabled}>
              다음
            </CommonButton>
          </Bottom>
        </DetailWrapper>
      </ModalContainer>
    </Overlay>
  );
};

export default FullModalLayout;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  z-index: 1000;
  background-color: white;
  width: 100%;
  max-width: 480px;
  height: 100vh;
  margin: 0 auto;
  z-index: 9999;
`;

const ModalContainer = styled.div`
  width: 100%;
  max-width: 480px;
  height: 100%;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  padding: 12px 20px 120px;
  box-sizing: border-box;
  align-items: center;
`;

const TextSection = styled.div`
  text-align: center;
  margin-top: 50px;
`;

const Title = styled.div`
  font-size: var(--font-size-24);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-38);
  // margin-top: 4px;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  // margin-top: 40px;
  flex: none;
  gap: 24px;
  overflow-y: visible;
`;

const DetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  gap: 15px;
  justify-content: center;
  align-items: center;
  margin-top: 70px;
`;

const Bottom = styled.div`
  width: 100%;
  max-width: 480px;
  height: 74px;
  display: flex;
  padding: 0 12px;
  z-index: 2000;
  justify-content: space-around;
  align-items: center;
  border-top: 1px solid var(--color-border-primary);
  background-color: var(--color-bg-primary);
  position: fixed;
  bottom: 0;
  justify-content: center;
  align-items: center;
`;
