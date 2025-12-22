// import React from 'react';
// import styled from 'styled-components';
// import { Card } from 'antd';
// import HeartIcon from '../../assets/ic-heart.svg';
// import HeartFillIcon from '../../assets/ic-heart-fill.svg';
// import CommonTag from '../../components/common/CommonTag';

// const { Meta } = Card;

// const WelfareCard = ({
//   title,
//   description,
//   imgSrc,
//   width = '100%',
//   height = '100%',
//   onClick,
//   layout = 'vertical',
//   isLiked = false,
//   onLikeToggle,
//   tags = [],
//   dDay,
//   applyDate,
//   views,
//   showDivider = false,
//   showLikeButton = true,
//   children,
//   headerColor,
// }) => {
//   const isLoggedIn = !!localStorage.getItem('jwtToken');
//   return (
//     <StyledCard
//       hoverable={false}
//       $width={width}
//       $height={height}
//       $layout={layout}
//       onClick={onClick}
//       cover={
//         layout === 'vertical' && headerColor ? (
//           <ColorHeader color={headerColor}>
//             <div
//               style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: '6px',
//                 width: '100%',
//                 position: 'relative',
//               }}
//             >
//               {/* D-DAY */}
//               {dDay !== undefined && (
//                 <DDayBadge style={{ color: 'white', marginTop: '-7px' }}>
//                   {typeof dDay === 'number' ? `D-${dDay}` : dDay}
//                 </DDayBadge>
//               )}

//               {/* 태그 */}
//               <TagContainer style={{ marginTop: 0 }}>
//                 {tags.map((tag, idx) => (
//                   <CommonTag key={idx} type={tag.type}>
//                     {tag.label}
//                   </CommonTag>
//                 ))}
//               </TagContainer>

//               {/* 제목 */}
//               <HeaderTitle style={{ marginTop: '4px' }}>{title}</HeaderTitle>
//             </div>
//           </ColorHeader>
//         ) : layout === 'vertical' && imgSrc ? (
//           <ImageWrapper>
//             <img draggable={false} alt={title} src={imgSrc} />
//           </ImageWrapper>
//         ) : null
//       }
//     >
//       {showLikeButton && isLoggedIn && (
//         <LikeButton
//           onClick={e => {
//             e.stopPropagation();
//             onLikeToggle && onLikeToggle();
//           }}
//         >
//           <img src={isLiked ? HeartFillIcon : HeartIcon} alt='찜' />
//         </LikeButton>
//       )}

//       <ContentWrapper $layout={layout}>
//         <TopInfoRow>
//           {!headerColor &&
//             dDay !== undefined &&
//             (typeof dDay === 'number' ? (
//               <DDayBadge>D-{dDay}</DDayBadge>
//             ) : (
//               <DDayBadge>{dDay}</DDayBadge>
//             ))}
//         </TopInfoRow>

//         {/* 기존 태그들 유지 */}
//         {!headerColor && (
//           <TagContainer>
//             {tags.map((tag, idx) => (
//               <CommonTag key={idx} type={tag.type}>
//                 {tag.label}
//               </CommonTag>
//             ))}
//           </TagContainer>
//         )}

//         {/* 제목 + 설명 */}
//         {!headerColor && <TitleText>{title}</TitleText>}

//         {/* Description (줄바꿈 & URL 안잘림 버전) */}
//         <DescriptionText>{description}</DescriptionText>
//         {children}

//         {showDivider && <Divider />}
//         {/* 신청일 + 조회수 */}
//         <ExtraInfo>
//           {applyDate && <p>신청일 {applyDate}</p>}
//           {views !== undefined && <p>👀 {views.toLocaleString()}</p>}
//         </ExtraInfo>
//       </ContentWrapper>
//     </StyledCard>
//   );
// };

// export default WelfareCard;

// const StyledCard = styled(Card)`
//   position: relative;
//   width: ${({ $width }) => $width};
//   height: ${({ $height }) => $height};

//   border-radius: 12px;
//   overflow: hidden;
//   cursor: pointer;
//   border: 1px solid var(--color-bg-tertiary) !important;
//   box-shadow: none !important;
//   transition: all 0.2s ease;
//   padding: ${({ $layout }) => ($layout === 'horizontal' ? '12px 16px' : '0')};

//   ${({ $layout }) =>
//     $layout === 'horizontal' &&
//     `
//     display: flex;
//     flex-direction: row;
//     gap: 12px;
//     align-items: flex-start;
//   `}

//   .ant-card-body {
//     padding: ${({ $layout }) => ($layout === 'vertical' ? '12px 16px' : '0')};
//     height: 100%;
//   }

//   .ant-card-meta-title {
//     font-weight: var(--font-weight-semibold);
//     font-size: var(--font-size-18);
//     margin-bottom: 4px;
//   }

//   .ant-card-meta-description {
//     font-size: 13px;
//     color: var(--color-text-secondary);
//     white-space: nowrap;
//     overflow: hidden;
//     text-overflow: ellipsis;
//   }
// `;

// const ImageWrapper = styled.div`
//   width: 100%;
//   height: 140px;
//   overflow: hidden;
//   border-radius: 8px 8px 0 0;

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }
// `;

// const ContentWrapper = styled.div`
//   ${({ $layout }) =>
//     $layout === 'horizontal' &&
//     `
//     display: flex;
//     flex-direction: column;
//     flex: 1;
//   `}
// `;

// const TopInfoRow = styled.div`
//   display: flex;
//   gap: 6px;
//   display: flex;
//   flex-direction: column;
// `;

// const DDayBadge = styled.div`
//   font-size: var(--font-size-13);
//   color: var(--color-status-danger);
// `;

// const TitleText = styled.div`
//   font-weight: var(--font-weight-semibold);
//   font-size: var(--font-size-18);
//   margin-bottom: 4px;
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
// `;

// const DescriptionText = styled.div`
//   font-size: 13px;
//   color: var(--color-text-secondary);
//   line-height: 1.45;

//   /* 핵심: URL과 긴 텍스트 잘림 방지 */
//   white-space: normal;
//   word-break: break-all;
//   overflow-wrap: break-word;

//   margin-bottom: 12px;
// `;

// const ExtraInfo = styled.div`
//   margin-top: 10px;
//   font-size: 12px;
//   color: var(--color-text-secondary);
//   line-height: 1.4;

//   p {
//     margin: 0;
//   }
// `;

// const TagContainer = styled.div`
//   display: flex;
//   gap: 6px;
//   flex-wrap: wrap;
//   margin-bottom: 8px;
//   margin-top: 6px;
// `;

// const LikeButton = styled.button`
//   position: absolute;
//   top: 5px;
//   right: 12px;
//   padding: 4px;
//   border: none;
//   background: none;

//   img {
//     width: 18px;
//     height: 18px;
//     transition:
//       transform 0.15s ease,
//       opacity 0.15s ease;

//     &:active {
//       transform: scale(0.9);
//       opacity: 0.8;
//     }
//   }
// `;

// const Divider = styled.div`
//   width: 100%;
//   height: 1px;
//   background: var(--color-border-primary);
//   margin-top: 12px;
//   margin-bottom: 12px;
// `;

// const ColorHeader = styled.div`
//   width: 100%;
//   height: 200px;
//   background: ${({ color }) => color};
//   display: flex;
//   align-items: flex-start;
//   justify-content: flex-start;
//   padding: 20px;
// `;

// const HeaderTitle = styled.div`
//   font-size: var(--font-size-20);
//   font-weight: 700;
//   color: var(--color-text-primary);
//   line-height: 1.3;
//   word-break: keep-all;
// `;


//zustand로 변경
import React from 'react';
import styled from 'styled-components';
import { Card } from 'antd';
import HeartIcon from '../../assets/ic-heart.svg';
import HeartFillIcon from '../../assets/ic-heart-fill.svg';
import CommonTag from '../../components/common/CommonTag';
import { useAuthStore } from '../../store/authStore';

const { Meta } = Card;

const WelfareCard = ({
  title,
  description,
  imgSrc,
  width = '100%',
  height = '100%',
  onClick,
  layout = 'vertical',
  isLiked = false,
  onLikeToggle,
  tags = [],
  dDay,
  applyDate,
  views,
  showDivider = false,
  showLikeButton = true,
  children,
  headerColor,
}) => {
  const isLoggedIn = useAuthStore(state => state.isAuthenticated);
  return (
    <StyledCard
      hoverable={false}
      $width={width}
      $height={height}
      $layout={layout}
      onClick={onClick}
      cover={
        layout === 'vertical' && headerColor ? (
          <ColorHeader color={headerColor}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                width: '100%',
                position: 'relative',
              }}
            >
              {/* D-DAY */}
              {dDay !== undefined && (
                <DDayBadge style={{ color: 'white', marginTop: '-7px' }}>
                  {typeof dDay === 'number' ? `D-${dDay}` : dDay}
                </DDayBadge>
              )}

              {/* 태그 */}
              <TagContainer style={{ marginTop: 0 }}>
                {tags.map((tag, idx) => (
                  <CommonTag key={idx} type={tag.type}>
                    {tag.label}
                  </CommonTag>
                ))}
              </TagContainer>

              {/* 제목 */}
              <HeaderTitle style={{ marginTop: '4px' }}>{title}</HeaderTitle>
            </div>
          </ColorHeader>
        ) : layout === 'vertical' && imgSrc ? (
          <ImageWrapper>
            <img draggable={false} alt={title} src={imgSrc} />
          </ImageWrapper>
        ) : null
      }
    >
      {showLikeButton && isLoggedIn && (
        <LikeButton
          onClick={e => {
            e.stopPropagation();
            onLikeToggle && onLikeToggle();
          }}
        >
          <img src={isLiked ? HeartFillIcon : HeartIcon} alt='찜' />
        </LikeButton>
      )}

      <ContentWrapper $layout={layout}>
        <TopInfoRow>
          {!headerColor &&
            dDay !== undefined &&
            (typeof dDay === 'number' ? (
              <DDayBadge>D-{dDay}</DDayBadge>
            ) : (
              <DDayBadge>{dDay}</DDayBadge>
            ))}
        </TopInfoRow>

        {/* 기존 태그들 유지 */}
        {!headerColor && (
          <TagContainer>
            {tags.map((tag, idx) => (
              <CommonTag key={idx} type={tag.type}>
                {tag.label}
              </CommonTag>
            ))}
          </TagContainer>
        )}

        {/* 제목 + 설명 */}
        {!headerColor && <TitleText>{title}</TitleText>}

        {/* Description (줄바꿈 & URL 안잘림 버전) */}
        <DescriptionText>{description}</DescriptionText>
        {children}

        {showDivider && <Divider />}
        {/* 신청일 + 조회수 */}
        <ExtraInfo>
          {applyDate && <p>신청일 {applyDate}</p>}
          {views !== undefined && <p>👀 {views.toLocaleString()}</p>}
        </ExtraInfo>
      </ContentWrapper>
    </StyledCard>
  );
};

export default WelfareCard;

const StyledCard = styled(Card)`
  position: relative;
  width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};

  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid var(--color-bg-tertiary) !important;
  box-shadow: none !important;
  transition: all 0.2s ease;
  padding: ${({ $layout }) => ($layout === 'horizontal' ? '12px 16px' : '0')};

  ${({ $layout }) =>
    $layout === 'horizontal' &&
    `
    display: flex;
    flex-direction: row;
    gap: 12px;
    align-items: flex-start;
  `}

  .ant-card-body {
    padding: ${({ $layout }) => ($layout === 'vertical' ? '12px 16px' : '0')};
    height: 100%;
  }

  .ant-card-meta-title {
    font-weight: var(--font-weight-semibold);
    font-size: var(--font-size-18);
    margin-bottom: 4px;
  }

  .ant-card-meta-description {
    font-size: 13px;
    color: var(--color-text-secondary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 140px;
  overflow: hidden;
  border-radius: 8px 8px 0 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ContentWrapper = styled.div`
  ${({ $layout }) =>
    $layout === 'horizontal' &&
    `
    display: flex;
    flex-direction: column;
    flex: 1;
  `}
`;

const TopInfoRow = styled.div`
  display: flex;
  gap: 6px;
  display: flex;
  flex-direction: column;
`;

const DDayBadge = styled.div`
  font-size: var(--font-size-13);
  color: var(--color-status-danger);
`;

const TitleText = styled.div`
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-18);
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const DescriptionText = styled.div`
  font-size: 13px;
  color: var(--color-text-secondary);
  line-height: 1.45;

  /* 핵심: URL과 긴 텍스트 잘림 방지 */
  white-space: normal;
  word-break: break-all;
  overflow-wrap: break-word;

  margin-bottom: 12px;
`;

const ExtraInfo = styled.div`
  margin-top: 10px;
  font-size: 12px;
  color: var(--color-text-secondary);
  line-height: 1.4;

  p {
    margin: 0;
  }
`;

const TagContainer = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 8px;
  margin-top: 6px;
`;

const LikeButton = styled.button`
  position: absolute;
  top: 5px;
  right: 12px;
  padding: 4px;
  border: none;
  background: none;

  img {
    width: 18px;
    height: 18px;
    transition:
      transform 0.15s ease,
      opacity 0.15s ease;

    &:active {
      transform: scale(0.9);
      opacity: 0.8;
    }
  }
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: var(--color-border-primary);
  margin-top: 12px;
  margin-bottom: 12px;
`;

const ColorHeader = styled.div`
  width: 100%;
  height: 200px;
  background: ${({ color }) => color};
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 20px;
`;

const HeaderTitle = styled.div`
  font-size: var(--font-size-20);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.3;
  word-break: keep-all;
`;
