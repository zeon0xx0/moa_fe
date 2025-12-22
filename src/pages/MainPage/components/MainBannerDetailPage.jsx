// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import styled from 'styled-components';

// const ContentDetailPage = () => {
//   // URL에서 pstSn 파라미터를 가져옴 (MainBanner에서 navigate(`/content/${id}`)로 전달됨)
//   const { pstSn } = useParams();
//   const [content, setContent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchContentDetail = async () => {
//       if (!pstSn) {
//         setLoading(false);
//         return;
//       }

//       try {
//         // 🚨 주의: 이 API는 리스트 조회용입니다.
//         // 실제 운영 환경에서는 pstSn 하나만을 조회하는 상세 API (예: /api/v1/youth-contents/{pstSn})를 구현하여 사용해야 효율적입니다.
//         const response = await fetch('http://localhost:8080/api/v1/youth-contents/top5');

//         if (!response.ok) throw new Error('Failed to fetch content list');

//         const data = await response.json();

//         // 가져온 리스트에서 URL 파라미터 pstSn과 일치하는 항목을 찾습니다.
//         const detail = data.find(item => String(item.pstSn) === pstSn);

//         if (detail) {
//           setContent(detail);
//         } else {
//           setError(`해당 ID (${pstSn})의 콘텐츠를 찾을 수 없습니다.`);
//         }
//       } catch (err) {
//         console.error('상세 내용 로드 실패:', err);
//         setError('데이터를 불러오는 중 오류가 발생했습니다.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchContentDetail();
//   }, [pstSn]);

//   if (loading) return <Wrapper>로딩 중...</Wrapper>;
//   if (error) return <Wrapper>오류: {error}</Wrapper>;
//   if (!content) return <Wrapper>콘텐츠 데이터가 없습니다.</Wrapper>;

//   // Base64 이미지 소스
//   const imageSrc = content.atchFile;

//   return (
//     <Wrapper>
//       {/* 1. 제목 (pstTtl) */}
//       <Title>{content.pstTtl}</Title>

//       {/* 2. 이미지 (atchFile) */}
//       {imageSrc && <ContentImage src={imageSrc} alt={content.pstTtl || '콘텐츠 이미지'} />}

//       {/* 3. 전체 내용 (pstWholCn) - HTML 렌더링 */}
//       <ContentBody>
//         {/* ⚠️ pstWholCn 값은 HTML 문자열이므로, dangerouslySetInnerHTML을 사용합니다.
//              이는 XSS 공격 위험을 수반하므로, 서버 측에서 데이터 검증(Sanitization)이 필수입니다. */}
//         <div dangerouslySetInnerHTML={{ __html: content.pstWholCn }} />
//       </ContentBody>
//     </Wrapper>
//   );
// };

// export default ContentDetailPage;

// const Wrapper = styled.div`
//   padding: 20px;
//   max-width: 800px;
//   margin: 0 auto;
//   margin-top: 60px;
// `;

// const Title = styled.div`
//   font-size: var(--font-size-24);
//   font-weight: var(--font-weight-semibold);
//   line-height: var(--line-height-28);
//   margin-top: 6px;
//   margin-bottom: 20px;
// `;

// const ContentImage = styled.img`
//   width: 100%;
//   height: auto;
//   max-height: none;
//   /* 이미지 전체가 잘리지 않고 보이도록 contain 사용 */
//   object-fit: contain;
//   margin-bottom: 30px;
//   background-color: var(--color-bg-secondary);
// `;

// const ContentBody = styled.div`
//   line-height: 1.6;

//   /* 렌더링된 HTML 내부 스타일 조정 (필요 시) */
//   p,
//   span {
//     /* 기존 HTML 내부 스타일과의 충돌 방지 및 가독성 확보 */
//     margin: 10px 0;
//   }

//   /* 예시 HTML의 폰트 크기가 너무 클 경우 조정 */
//   span[style*='font-size:20px'] {
//     font-size: 16px !important;
//   }

//   a {
//     color: #3498db;
//     text-decoration: underline;
//   }
// `;

import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { useWelfareStore } from '../../../store/welfareStore';

const MainBannerDetailPage = () => {
  const { pstSn } = useParams();

  // store에서 contentDetail & fetchContentDetail 가져오기
  const { contentDetail, fetchContentDetail, loading } = useWelfareStore();

  // 상세 조회 실행
  useEffect(() => {
    if (pstSn) fetchContentDetail(pstSn);
  }, [pstSn, fetchContentDetail]);

  // 로딩 or 데이터 없을 때
  if (loading || !contentDetail) {
    return <Loading>불러오는 중...</Loading>;
  }

  const { pstTtl, atchFile, pstWholCn } = contentDetail;

  return (
    <Wrapper>
      {/* 제목 */}
      <Title>{pstTtl}</Title>

      {/* 이미지 */}
      {atchFile && <ContentImage src={atchFile} alt={pstTtl} />}

      {/* 전체 내용 HTML */}
      <ContentBody>
        <div dangerouslySetInnerHTML={{ __html: pstWholCn }} />
      </ContentBody>
    </Wrapper>
  );
};

export default MainBannerDetailPage;

const Wrapper = styled.div`
  padding: 20px;
  max-width: 480px;
  margin: 0 auto;
  margin-top: 64px;
  padding: 20px;
`;

const Loading = styled.div`
  padding: 50px 0;
  text-align: center;
  color: #888;
`;

const Title = styled.h1`
  font-size: var(--font-size-24);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-28);
  margin-top: 4px;
  word-break: keep-all;
  margin-bottom: 25px;
`;

const ContentImage = styled.img`
  width: 100%;
  margin-bottom: 24px;
  border-radius: 12px;
  object-fit: cover;
`;

const ContentBody = styled.div`
  line-height: 1.6;

  /* 렌더링된 HTML 내부 스타일 조정 (필요 시) */
  p,
  span {
    /* 기존 HTML 내부 스타일과의 충돌 방지 및 가독성 확보 */
    margin: 10px 0;
  }

  /* 예시 HTML의 폰트 크기가 너무 클 경우 조정 */
  span[style*='font-size:20px'] {
    font-size: 16px !important;
  }

  a {
    color: #3498db;
    text-decoration: underline;
  }
`;
