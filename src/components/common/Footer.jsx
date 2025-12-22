import React from 'react';
import HomeIcon from '../../assets/ic-home.svg';
import AiIcon from '../../assets/ic-chat.svg';
import UserIcon from '../../assets/ic-user.svg';
import AllIcon from '../../assets/ic-search.svg';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <FooterContainer>
      <FooterItem $active={location.pathname === '/main'} onClick={() => navigate('/')}>
        <img src={HomeIcon} alt='홈' />
        <span>홈</span>
      </FooterItem>

      <FooterItem $active={location.pathname === '/chat'} onClick={() => navigate('/chat')}>
        <img src={AiIcon} alt='챗봇' />
        <span>AI 챗봇</span>
      </FooterItem>

      <FooterItem $active={location.pathname === '/mypage'} onClick={() => navigate('/mypage')}>
        <img src={UserIcon} alt='MY' />
        <span>MY</span>
      </FooterItem>
    </FooterContainer>
  );
};

export default Footer;

const FooterContainer = styled.nav`
  width: 100%;
  max-width: 480px;
  height: 74px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  border-top: 1px solid var(--color-bg-tertiary);
  background-color: var(--color-bg-primary);
  position: fixed;
  bottom: 0;
`;

const FooterItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;

  img {
  width: 24px;
  height: 24px;
  filter: ${({ $active }) => ($active ? 'none' : 'grayscale(100%)')};
  }

  span {
  font-size: var(--font-size-12);
  color: ${({ $active }) => ($active ? 'var(--color-brand-primary)' : 'var(--color-interaction-inactive)')};
`;

// //푸터 props로 전달
// import React from 'react';
// import HomeIcon from '../../assets/ic-search.svg';
// import AiIcon from '../../assets/ic-search.svg';
// import UserIcon from '../../assets/ic-search.svg';
// import AllIcon from '../../assets/ic-search.svg';
// import { useLocation, useNavigate } from 'react-router-dom';
// import styled from 'styled-components';
// import CommonButton from '../../components/common/CommonButton';

// const Footer = ({ type = 'nav', hide = false, buttonText, onButtonClick }) => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   if (hide) return null;

//   if (type === 'nav') {
//     const navItems = [
//       { label: '홈', path: '/', icon: HomeIcon },
//       { label: 'AI 챗봇', path: '/chat', icon: AiIcon },
//       { label: 'MY', path: '/mypage', icon: UserIcon },
//     ];

//     return (
//       <FooterContainer>
//         {navItems.map(({ label, path, icon }) => (
//           <FooterItem
//             key={path}
//             $active={location.pathname === path}
//             onClick={() => navigate(path)}
//           >
//             <img src={icon} alt={label} />
//             <span>{label}</span>
//           </FooterItem>
//         ))}
//       </FooterContainer>
//     );
//   }

//   if (type === 'button') {
//     return (
//       <FooterContainer>
//         <CommonButton type='primary' block onClick={onButtonClick}>
//           {buttonText}
//         </CommonButton>
//       </FooterContainer>
//     );
//   }
//   return null;
// };

// export default Footer;

// const FooterContainer = styled.nav`
//   width: 100%;
//   max-width: 480px;
//   height: 74px;
//   display: flex;
//   align-items: center;
//   justify-content: space-around;
//   align-items: center;
//   border-top: 1px solid var(--color-border-primary);
//   background-color: var(--color-bg-primary);
//   position: fixed;
//   bottom: 0;
//   z-index: 1000;
//   padding: 0 12px;
// `;

// const FooterItem = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 4px;
//   cursor: pointer;

//   img {
//   width: 24px;
//   height: 24px;
//   filter: ${({ $active }) => ($active ? 'none' : 'grayscale(100%)')};
//   }

//   span {
//   font-size: var(--font-size-12);
//   font-weight: var(--font-weight-semibold);
//   color: ${({ $active }) => ($active ? 'var(--color-brand-primary)' : 'var(--color-interaction-inactive)')};
// `;
