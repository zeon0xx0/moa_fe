import styled from 'styled-components';
import Footer from '../components/common/Footer';
import Header from '../components/common/Header';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { useWelfareStore } from '../store/welfareStore';
import Input from '../components/common/Input';
import useSearchStore from '../store/useSearchStore';
import SearchIcon from '../assets/ic-search.svg';

const TITLE_MAP = {
  '/mypage': 'MY',
  '/mypage/like': '찜 목록',
  '/mypage/info': '내 정보',
  '/space': '청년 공간',
  '/recommand': '복지 추천',
  '/chat': '챗봇',
  '/alarm': '알림',
};

const Layout = ({ children }) => {
  const location = useLocation();
  const pathname = location.pathname;
  const navigate = useNavigate();

  const isMainPage = pathname === '/';
  const isPolicyDetailPage = /^\/policy\/\d+$/.test(pathname);
  const isContentDetailPage = /^\/content\/\d+$/.test(pathname);
  const isAllWelfare = pathname === '/allwelfare';

  const { policyDetail, fetchPolicyDetail, contentDetail, fetchContentDetail } = useWelfareStore();

  const { keyword, setKeyword, closeSearch } = useSearchStore();

  const handleSearch = () => {
    if (!keyword.trim()) return;

    const formattedTitle = keyword.trim().replace(/\s+/g, ',');

    navigate('/allwelfare', {
      state: {
        title: formattedTitle,
        region: '',
      },
    });
  };

  // 상세페이지 들어갈 때 정책 정보 가져오기
  useEffect(() => {
    if (!isPolicyDetailPage) return;

    const plcyNo = pathname.split('/')[2];
    fetchPolicyDetail(plcyNo);
  }, [pathname, isPolicyDetailPage, fetchPolicyDetail]);

  useEffect(() => {
    if (!isContentDetailPage) return;

    const pstSn = pathname.split('/')[2];
    fetchContentDetail(pstSn);
  }, [isContentDetailPage, pathname, fetchContentDetail, fetchPolicyDetail]);

  // 헤더 제목 계산
  const headerTitle = useMemo(() => {
    if (isPolicyDetailPage) return policyDetail?.plcyNm || '';
    if (isContentDetailPage) return contentDetail?.pstTtl || '';
    return TITLE_MAP[pathname] || '';
  }, [
    isPolicyDetailPage,
    policyDetail?.plcyNm,
    isContentDetailPage,
    contentDetail?.pstTtl,
    pathname,
  ]);

  // 페이지 이동 시 스크롤 최상단 이동
  useEffect(() => {
    window.scrollTo({ top: 0 });
    closeSearch();
  }, [closeSearch, pathname]);

  return (
    <LayoutContainer>
      {!isMainPage && (
        <Header
          showBack={true}
          showLogo={false}
          showAlarm={false}
          title={isAllWelfare ? '' : headerTitle} // ⭐ allwelfare는 title 숨김
        >
          {isAllWelfare && (
            <StyledInput
              type='text'
              placeholder='여기에 복지 검색'
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleSearch();
              }}
              icon={
                <img
                  src={SearchIcon}
                  alt='검색'
                  style={{ cursor: 'pointer' }}
                  onClick={handleSearch} // ⭐ 검색 아이콘 클릭하면 검색 실행
                />
              }
            />
          )}
        </Header>
      )}

      {children}

      <Footer />
    </LayoutContainer>
  );
};

const LayoutContainer = styled.div`
  width: 100%;
  max-width: 480px;
  min-height: 100vh;
  padding-bottom: 74px;
  margin: 0 auto;
  background-color: var(--color-bg-primary);
  overflow-x: hidden;

  /* 스크롤바 숨기기 */
  overflow-y: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const StyledInput = styled(Input)`
  width: 100%;
  margin-bottm: 10px;
  font-size: var(--font-size-14);

  input {
    border: none;
    border-radius: 15px;
    width: 100%;
    background-color: var(--color-bg-secondary);
  }
`;

export default Layout;
