import React from 'react';
import styled from 'styled-components';
import Input from './Input';

export default function TopLabelInput({ label, ...rest }) {
  return (
    <Wrapper>
      <Label>{label}</Label>
      <StyledInput
        {...rest}
        style={{
          paddingTop: '34px',
          paddingBottom: '18px',
        }}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  position: relative;
  width: 100%;
`;

const Label = styled.div`
  position: absolute;
  top: 7px;
  left: 16px;
  font-size: var(--font-size-13);
  color: #999;
  z-index: 2;
  pointer-events: none;
`;

const StyledInput = styled(Input)`
  width: 100%;
  margin-bottom: 10px;
  font-size: var(--font-size-12);

  input {
    border: none;
    border-radius: 15px;
    width: 100%;
    background-color: var(--color-bg-secondary);
  }
`;
