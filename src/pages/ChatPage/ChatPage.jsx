import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import ChatBody from './components/ChatBody';
import Input from '../../components/common/Input';
import SendIcon from '../../assets/ic-send.svg';
import { useChatStore } from '../../store/chatStore';

const ChatPage = () => {
  const [input, setInput] = useState('');
  const [userMessage, setUserMessage] = useState('');
  const { resetMessages, isInternalNavigation, setInternalNavigation } = useChatStore();

  const handleSend = () => {
    if (!input.trim()) return;
    setUserMessage(input);
    setInput('');
  };

  useEffect(() => {
    // 내부 이동이면 초기화 금지
    if (isInternalNavigation) {
      setInternalNavigation(false); // 다음 이동을 위해 리셋
      return;
    }

    // 내부 이동이 아니라면 (외부에서 들어온 경우) 초기화
    resetMessages();
  }, []);

  return (
    <ChatWrapper>
      <ChatBodyContainer>
        <ChatBody userMessage={userMessage} />
      </ChatBodyContainer>

      <InputArea>
        <ChatInput
          multiline
          placeholder='무엇이든 물어보세요.'
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              if (!e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }
          }}
        />
        <SendButton onClick={handleSend}>
          <img src={SendIcon} alt='보내기' />
        </SendButton>
      </InputArea>
    </ChatWrapper>
  );
};

export default ChatPage;

const ChatWrapper = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  margin-top: 80px;
  box-sizing: border-box;
  overflow: hidden;
`;

const ChatBodyContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  background-color: #fff;

  &::-webkit-scrollbar {
    display: none;
  }

  padding-bottom: 80px;
`;

const InputArea = styled.div`
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 74px;
  max-width: 480px;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background-color: #fff;
  border-top: 1px solid #e5e5e5;
  gap: 10px;
  z-index: 1000;
`;

const ChatInput = styled(Input)`
  width: 100%;
  margin-bottm: 10px;
`;

const SendButton = styled.div`
  width: 37px;
  height: 35px;
  border-radius: 50%;
  background-color: var(--color-bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }
`;
