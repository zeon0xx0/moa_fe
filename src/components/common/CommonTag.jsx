import React from 'react';
import { Tag } from 'antd';
import styled from 'styled-components';

const CommonTag = ({ type, closable = false, onClose, children, ...rest }) => {
  const tagColors = {
    sky: '#A6C8FF',
    pink: '#FFD6E8',
    green: '#BAE6D5',
    yellow: '#FFE8A3',
    purple: '#E3D7FF',
    blue: '#76a1c2',
    gray: '#d2d5d9',
  };

  const textColors = {
    default: 'var(--color-bg-secondary)',
    gray: 'var(--color-text-secondary)',
  };

  const backgroundColor = tagColors[type] || tagColors.gray;
  const textColor = type === 'gray' ? textColors.gray : textColors.default;

  return (
    <StyledTag
      color={backgroundColor}
      closable={closable}
      onClose={onClose}
      bordered={false}
      $textColor={textColor}
      {...rest}
    >
      {children}
    </StyledTag>
  );
};

export default CommonTag;

const StyledTag = styled(Tag)`
  right: 5px;
  width: 80px;
  border-radius: 30px;
  display: flex;
  padding: 4px 10px;
  justify-content: center;
  align-items: center;
  font-size: var(--font-size-12);
  color: ${({ $textColor }) => $textColor};

  .ant-tag-close-icon {
    color: ${({ $textColor }) => $textColor};
    font-size: 10px;
    &:hover {
      opacity: 0.8;
    }
  }
`;
