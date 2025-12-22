import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import UnderArrowIcon from '../../assets/ic-under-arrow.svg';
import CheckIcon from '../../assets/ic-check.svg';
import CommonButton from '../common/CommonButton';

const MENU_MAX_HEIGHT = 240;

const Dropdown = ({ options = [], value, onChange, disabled, style }) => {
  const [open, setOpen] = useState(false);
  const [buttonWidth, setButtonWidth] = useState('200px');

  const buttonRef = useRef();
  const wrapperRef = useRef();

  const handleSelect = v => {
    onChange(v);
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = e => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (buttonRef.current) {
      setButtonWidth(buttonRef.current.offsetWidth + 'px');
    }
  }, [open]);

  return (
    <>
      <Wrapper ref={wrapperRef}>
        <StyledCommonButton
          type='default'
          size='large'
          onClick={() => {
            if (disabled) return;
            setOpen(prev => !prev);
          }}
          ref={buttonRef}
          style={style}
        >
          <span>{value}</span>
          <img src={UnderArrowIcon} alt='아래 화살표' />
        </StyledCommonButton>

        {/* 드롭다운이 열렸을 때 */}
        {open && (
          <MenuBox
            style={{
              maxHeight: MENU_MAX_HEIGHT,
              zIndex: 9999,
              width: buttonWidth,
              ...style,
            }}
          >
            {options.map(opt => (
              <MenuItem key={opt} onClick={() => handleSelect(opt)} isSelected={value === opt}>
                <span>{opt}</span>
                {value === opt && <img src={CheckIcon} alt='체크' />}
              </MenuItem>
            ))}
          </MenuBox>
        )}
      </Wrapper>
    </>
  );
};

export default Dropdown;

const Wrapper = styled.div`
  position: relative;
`;

const StyledCommonButton = styled(CommonButton)`
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: #fff;
  font-size: var(--font-size-14);
  white-space: nowrap;
  width: 100%;
  margin-bottom: 8px;

  &:disabled {
    background: #f2f2f2;
    color: #aaa;
  }

  span {
    display: inline-block;
    width: 100%;
  }

  img {
    width: 12px;
    height: 12px;
    transition: transform 0.2s;
    margin-left: 8px;
  }

  img.open {
    transform: rotate(180deg);
  }
`;

const MenuBox = styled.div`
  margin-top: 5px;
  position: absolute;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #eaeaea;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
  z-index: 9999;
  overflow-y: auto;
  animation: fadeIn 0.2s ease;
  width: 100%;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateY(0px);
    }
  }
`;

const MenuItem = styled.div`
  padding: 12px 16px;
  font-size: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  background: ${({ isSelected }) => (isSelected ? '#f5f7ff' : 'white')};
  color: ${({ isSelected }) => (isSelected ? '#3059ff' : '#222')};
  font-weight: ${({ isSelected }) => (isSelected ? 600 : 400)};

  &:hover {
    background: #f4f4f4;
  }

  img {
    width: 18px;
    height: 18px;
  }
`;
