import { useState } from 'react';
import styled from 'styled-components';
import EyeOpenIcon from '../../assets/ic-eyeopen.svg';
import EyeClosedIcon from '../../assets/ic-eyeclosed.svg';

export default function Input({
  className,
  width = '100%',
  height = '43px',
  variant = 'default',
  placeholder = '',
  type = 'text',
  readOnly = false,
  icon,
  onChange,
  onBlur,
  onFocus,
  onClick,
  errorMessage,
  successMessage,
  multiline = false,
  ...rest
}) {
  const [showPassword, setShowPassword] = useState(false);

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleReadOnlyClick = e => {
    if (readOnly) {
      onClick && onClick(e);
    }
  };

  return (
    <InputWrapper className={className}>
      {multiline ? (
        <TextArea
          className={className}
          $width={width}
          $height={height}
          $variant={variant}
          placeholder={placeholder}
          onChange={onChange}
          readOnly={readOnly}
          onFocus={onFocus}
          onBlur={onBlur}
          onClick={handleReadOnlyClick}
          {...rest}
        />
      ) : (
        <InputContainer
          className={className}
          $width={width}
          $height={height}
          $variant={variant}
          type={type === 'password' && showPassword ? 'text' : type}
          placeholder={placeholder}
          onChange={onChange}
          readOnly={readOnly}
          onFocus={onFocus}
          onBlur={onBlur}
          onClick={handleReadOnlyClick}
          {...rest}
        />
      )}
      {!multiline && type === 'password' ? (
        <Icon onClick={handleShowPassword}>
          <img src={showPassword ? EyeOpenIcon : EyeClosedIcon} alt='비밀번호 숨기기 보이기 유무' />
        </Icon>
      ) : (
        icon && <Icon onClick={onClick}>{icon}</Icon>
      )}

      {variant === 'error' && errorMessage && <ErrorText>{errorMessage}</ErrorText>}
      {variant === 'success' && successMessage && <SuccessText>{successMessage}</SuccessText>}
    </InputWrapper>
  );
}

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  width: 100%;
`;

const InputContainer = styled.input`
  width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};
  background-color: var(--color-bg-secondary);
  padding: 14px 44px 14px 20px;

  &::placeholder {
    color: var(--color-text-default);
  }

  &:focus {
    outline: 1px solid
      ${({ $variant }) =>
        $variant === 'error'
          ? 'var(--color-status-danger)'
          : $variant === 'success'
            ? 'var(--color-point-cycn)'
            : 'var(--color-brand-primary)'};
  }

  &:read-only {
    cursor: pointer;
  }
`;

const TextArea = styled.textarea`
  width: ${({ $width }) => $width};
  height: auto;
  min-height: 36px;
  background-color: var(--color-bg-secondary);
  padding: 8px 12px;
  border-radius: 12px;
  resize: none;
  line-height: 1.4;
  font-size: 14px;
  border: none;

  &:focus {
    outline: 1px solid var(--color-brand-primary);
  }
`;

const Icon = styled.span`
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;

  img {
    width: 24px;
    height: 24px;
    display: block;
  }
`;

const ErrorText = styled.span`
  color: var(--color-status-danger);
  font-size: var(--font-size-12);
`;

const SuccessText = styled.span`
  color: var(--color-point-cyan);
  font-size: var(--font-size-12);
`;
