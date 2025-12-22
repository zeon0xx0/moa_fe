import React from 'react';
import styled from 'styled-components';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  console.log('currentPage:', currentPage, 'totalPages:', totalPages);
  return (
    <Wrapper>
      <PageButton disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
        이전
      </PageButton>

      <PageInfo>
        <span className='page-num'>{currentPage}</span>
        <span className='slash'>/</span>
        <span className='total'>{totalPages ?? '-'}</span>
      </PageInfo>

      <PageButton
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() => onPageChange(currentPage + 1)}
      >
        다음
      </PageButton>
    </Wrapper>
  );
};

export default Pagination;

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 75px;
  padding: 20px 0;
  margin-bottom: 60px;
  margin-top: 25px;
`;

const PageButton = styled.button`
  padding: 10px 18px;
  border-radius: 10px;
  background-color: ${({ disabled }) => (disabled ? '#e6e6e6' : '#5189fa')};
  color: ${({ disabled }) => (disabled ? '#919191' : 'white')};
  border: none;
  font-size: 14px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.2s all;

  &:hover {
    background-color: ${({ disabled }) => (disabled ? '#e6e6e6' : '#3c6fdd')};
  }
`;

const PageInfo = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  gap: 6px;

  .page-num {
    color: #5189fa;
    font-size: 17px;
    font-weight: 700;
  }

  .total {
    color: #666;
  }
`;
