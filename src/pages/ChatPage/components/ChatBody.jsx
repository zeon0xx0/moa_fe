import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import RobotIcon from '../../../assets/img-robots.png';
import WelfareCard from '../../../components/common/WelfareCard';
import { useNavigate } from 'react-router-dom';
import { useChatStore } from '../../../store/chatStore';
import { calculateDDay } from '../../../utils/format';

const getFieldTagType = field => {
  if (!field) return 'gray';
  if (field.includes('일자리')) return 'sky';
  if (field.includes('복지') || field.includes('복지문화')) return 'pink';
  if (field.includes('주거')) return 'green';
  if (field.includes('참여')) return 'yellow';
  if (field.includes('교육')) return 'purple';
  return 'gray';
};

function parsePolicyListForCard(text) {
  const blocks = text.split('## ').slice(1);

  return blocks.map(block => {
    const lines = block.split('\n').map(l => l.trim());

    const name = lines[0]?.replace(/^\d+\.\s*/, '');
    const summary = lines
      .find(l => l.startsWith('- **요약**'))
      ?.split(':')[1]
      ?.trim();
    const support = lines
      .find(l => l.startsWith('- **지원내용**'))
      ?.split(':')[1]
      ?.trim();
    const period = lines
      .find(l => l.startsWith('- **신청기간**'))
      ?.split(':')[1]
      ?.trim();
    const views = lines
      .find(l => l.startsWith('- **조회수**'))
      ?.split(':')[1]
      ?.trim();
    const url = lines
      .find(l => l.startsWith('- **신청 URL**'))
      ?.split(':')[1]
      ?.trim();

    const lclsfLine = lines.find(l => l.includes('대분류'));
    const lclsf = lclsfLine ? lclsfLine.split(':')[1].trim() : null;
    const idLine = lines.find(l => l.includes('**ID**'));
    const plcyNo = idLine ? idLine.split(':')[1].trim() : null;

    const renderFieldLabel = arr => {
      if (!arr || arr.length === 0) return null;
      if (arr.length === 1) return arr[0];
      return `${arr.slice(0, 1).join(', ')}${arr.length > 1 ? ` 외 ${arr.length - 1}개` : ''}`;
    };

    const fieldLabel = renderFieldLabel(lclsf ? lclsf.split(',') : []);

    return {
      plcyNo,
      title: name,
      description: summary || support || '정책 정보',
      applyDate: period,
      views: views ? Number(views.replace(/[^0-9]/g, '')) : undefined,
      url,
      tags: lclsf ? [{ type: getFieldTagType(fieldLabel), label: fieldLabel }] : [],
    };
  });
}

const ChatBody = ({ userMessage }) => {
  const navigate = useNavigate();
  const { messages, addMessage } = useChatStore();
  const { setInternalNavigation } = useChatStore();
  const chatEndRef = useRef(null);

  const [loading, setLoading] = useState(false);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // 첫 진입(인사 메시지 1개만 있을 때)은 스크롤 내리지 않음
    if (messages.length <= 1) return;

    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!userMessage) return;

    const sendMessage = async () => {
      addMessage({ role: 'user', content: userMessage });
      setLoading(true);

      //FastAPI 서버에 요청
      try {
        const res = await fetch('http://localhost:8000/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message: userMessage }),
        });

        const data = await res.json();

        //챗봇 응답 추가
        addMessage({ role: 'assistant', content: data.response });
      } catch (error) {
        console.error('서버 연결 실패: ', error);
      } finally {
        setLoading(false);
      }
    };
    sendMessage();
  }, [addMessage, userMessage]);

  return (
    <ChatArea>
      {messages.map((msg, i) => {
        const isAssistant = msg.role === 'assistant';
        const isPolicyList = isAssistant && msg.content.startsWith('##');

        return (
          <ChatItem key={i} $isUser={msg.role === 'user'}>
            {msg.role === 'assistant' && (
              <ProfileCircle>
                <img src={RobotIcon} alt='모아봇' />
              </ProfileCircle>
            )}
            <ChatBubble $isUser={msg.role === 'user'}>
              {isAssistant && <Name>모봇</Name>}
              <Message $isUser={msg.role === 'user'}>
                {isPolicyList ? (
                  <HorizontalScroll>
                    {parsePolicyListForCard(msg.content).map((policy, idx) => {
                      const oneLineExplanation = (policy.description || '').split('\n')[0];
                      return (
                        <CardWrapper key={idx}>
                          <WelfareCard
                            key={idx}
                            dDay={calculateDDay(policy.aplyYmd)}
                            title={policy.title}
                            description={
                              <p
                                style={{
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                }}
                              >
                                {oneLineExplanation}
                              </p>
                            }
                            showDivider={true}
                            applyDate={policy.applyDate || '없음'}
                            views={policy.views}
                            tags={policy.tags}
                            layout='vertical'
                            width='100%'
                            height='185px'
                            showLikeButton={false}
                            onClick={() => {
                              setInternalNavigation(true);
                              navigate(`/policy/${policy.plcyNo}`);
                            }}
                          />
                        </CardWrapper>
                      );
                    })}
                  </HorizontalScroll>
                ) : (
                  msg.content.split('\n').map((line, j) => <div key={j}>{line}</div>)
                )}
              </Message>
            </ChatBubble>
          </ChatItem>
        );
      })}
      <div ref={chatEndRef} />
      {loading && <Message style={{ color: '#999', marginTop: '8px' }}>답변 생성 중...</Message>}
    </ChatArea>
  );
};

export default ChatBody;

const ChatArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  padding-top: 5px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;

  ::-webkit-scrollbar {
    display: none;
  }
`;

const ChatItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  justify-content: ${({ $isUser }) => ($isUser ? 'flex-end' : 'flex-start')};
`;

const ProfileCircle = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: var(--color-bg-secondary);
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ChatBubble = styled.div`
  background-color: ${({ $isUser }) => ($isUser ? '#74a1fb' : '#f1f3f6')};
  padding: 12px 14px;
  border-radius: 12px;
  max-width: 80%;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Name = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #444;
`;

const Message = styled.div`
  font-size: 14px;
  line-height: 1.5;
  color: ${({ $isUser }) => ($isUser ? '#ffffff' : '#1e293b')};
`;

const HorizontalScroll = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  overflow-x: auto;
  padding: 4px 0;

  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const CardWrapper = styled.div`
  width: 200px;
  min-width: 200px;
  max-width: 200px;
  flex-shrink: 0;
`;
