import React from 'react';
import styled from 'styled-components';
import EmptyImage from '../../assets/img-empty.png';

const EmptyState = ({ message = '텅' }) => {
  return (
    <EmptyStateContainer>
      <EmptyImageContainer src={EmptyImage} alt='텅' />
      <Message>{message}</Message>
    </EmptyStateContainer>
  );
};

export default EmptyState;

const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 20px;
`;

const EmptyImageContainer = styled.img`
  width: 100px;
  height: auto;
  margin-bottom: 20px;
`;

const Message = styled.p`
  color: var(--color-text-default);
  font-size: var(--font-size-14);
  text-align: center;
`;
