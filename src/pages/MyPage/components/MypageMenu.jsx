import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import AllWelfareIcon from '../../../assets/ic-all-welfare.svg';
import RecommandWelfareIcon from '../../../assets/ic-my-welfare.svg';
import SpaceIcon from '../../../assets/ic-space.svg';
import AlarmIcon from '../../../assets/ic-alarm.svg';
import HeartIcon from '../../../assets/ic-like.svg';
import EditIcon from '../../../assets/ic-edit.svg';

const MyPageMenu = () => {
  const navigate = useNavigate();

  return (
    <MenuContainer>
      <Divider />
      {/* 내 정보, 찜, 알림 항목 */}
      <My>
        <ShortCut>
          <Title>내 정보</Title>
          <List>
            <Item onClick={() => navigate('/mypage/info')}>
              <Left>
                <Icon src={EditIcon} />
                <Name>프로필 수정하기</Name>
              </Left>
            </Item>

            <Item onClick={() => navigate('/mypage/like')}>
              <Left>
                <Icon src={HeartIcon} />
                <Name>찜한 복지</Name>
              </Left>
            </Item>

            <Item onClick={() => navigate('/alarm')}>
              <Left>
                <Icon src={AlarmIcon} />
                <Name>알림</Name>
              </Left>
            </Item>
          </List>
        </ShortCut>
        <Divider />
      </My>
      <Go>
        <ShortCut>
          <Title>바로가기</Title>
          <List>
            <Item onClick={() => navigate('/allwelfare')}>
              <Left>
                <Icon src={AllWelfareIcon} />
                <Name>청년 복지 한눈에</Name>
              </Left>
              <SubText>생활·일자리·주거 모든 지원</SubText>
            </Item>

            <Item onClick={() => navigate('/recommand')}>
              <Left>
                <Icon src={RecommandWelfareIcon} />
                <Name>나에게 맞는 복지추천</Name>
              </Left>
              <SubText>맞춤형 혜택 큐레이션</SubText>
            </Item>

            <Item onClick={() => navigate('/space')}>
              <Left>
                <Icon src={SpaceIcon} />
                <Name>우리 동네 청년공간</Name>
              </Left>
              <SubText>소통·배움·활동 공간 탐색</SubText>
            </Item>
          </List>
        </ShortCut>
      </Go>
    </MenuContainer>
  );
};

export default MyPageMenu;

// 스타일링
const MenuContainer = styled.div`
  width: 100%;
  padding: 8px 14px;
`;

const My = styled.div`
  margin-top: 30px;
`;

const Go = styled.div`
  margin-top: 30px;
`;

const Divider = styled.div`
  border-bottom: 1px solid var(--color-bg-tertiary);
  margin: 10px 0;
`;

const ShortCut = styled.div`
  width: 100%;
`;

const Title = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-default);
  margin-top: 15px;
`;

const List = styled.div`
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  padding: 12px 0;

  &:last-child {
    border-bottom: none;
  }
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Icon = styled.img`
  width: 20px;
  height: 20px;
`;

const Name = styled.div`
  font-size: 14px;
`;

const SubText = styled.div`
  font-size: 12px;
  color: var(--color-text-default);
  text-align: right;
  max-width: 50%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`;
