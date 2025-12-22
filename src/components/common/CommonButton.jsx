import React from 'react';
import { Button } from 'antd';
import styled from 'styled-components';

const CommonButton = ({
  type = 'primary',
  size = 'large',
  shape,
  block = false,
  icon,
  danger = false,
  disabled = false,
  onClick,
  children,
  ...rest
}) => {
  return (
    <StyledButton
      type={type}
      size={size}
      shape={shape}
      block={block}
      icon={icon}
      danger={danger}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </StyledButton>
  );
};

export default CommonButton;

const StyledButton = styled(Button)`
  border-radius: ${({ shape }) => (shape === 'round' ? '30px' : '16px')};
  // width: 80px;
  // height: 35px;
  width: 82px;
  //height: 32px;
  height: ${({ type }) => (type === 'primary' ? '42px' : '32px')};
  font-size: var(--font-size-12);
  font-weight: var(--font-weight-500);
  &.ant-btn-primary {
    background-color: var(--color-brand-primary);
    border: none;
    color: var(--color-text-inverse);

    &:hover {
      background-color: var(--color-interaction-hover);
    }

    &:active {
      background-color: var(--color-brand-primary);
      border: none;
      color: var(--color-text-inverse);
    }

    &:focus {
      background-color: var(--color-brand-primary);
      border: none;
      color: var(--color-text-inverse);
    }

    &:disabled,
    &.ant-btn-disabled {
      background-color: var(--color-bg-tertiary);
      border: none;
      cursor: not-allowed;
      color: var(--color-text-disabled);
      opacity: 0.7;
    }
  }

  &.ant-btn-default {
    background-color: var(--color-bg-primary);

    &:hover {
      background-color: var(--color-brand-primary);
    }

    &:active {
      background-color: var(--color-bg-primary);
      border: 1px solid var(--color-brand-primary);
    }

    &:focus {
      background-color: var(--color-bg-primary);
      border: 1px solid var(--color-brand-primary);
    }
  }

  &:disabled,
  &.ant-btn-disabled {
    background-color: var(--color-bg-tertiary);
    cursor: not-allowed;
    color: var(--color-text-disabled);
    opacity: 0.7;
  }
`;
