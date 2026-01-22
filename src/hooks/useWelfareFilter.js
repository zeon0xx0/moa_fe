import { useLocation, useNavigationType } from 'react-router-dom';
import { useWelfareStore } from '../store/welfareStore';
import { useEffect, useMemo, useState } from 'react';

const ARRAY_LABEL_MAP = {
  frstRegDt_desc: '최신순',
  aplyYmd_asc: '마감일순',
  viewCntDiff_desc: '인기순',
};

const ARRAY_VALUE_MAP = {
  최신순: 'frstRegDt_desc',
  마감일순: 'aplyYmd_asc',
  인기순: 'viewCntDiff_desc',
};

export const useWelfareFilter = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  const {
    filterParams,
    setFilterParams,
    welfareData,
    currentPage,
    setCurrentPage,
    fetchPolicies,
    resetWelfareData,
    resetFilters,
  } = useWelfareStore();

  const [openSheet, setOpenSheet] = useState(null);

  /**
   *  진입 시점 처리 (fetch는 여기서만)
   */
  useEffect(() => {
    const state = location.state;

    // 새로고침(POP)이지만 데이터가 비어 있으면 fetch
    if (navigationType === 'POP' && welfareData.content.length > 0) {
      return;
    }

    resetWelfareData();
    resetFilters();

    const nextParams = {
      title: state?.title || '',
      region: state?.region || '',
      field: state?.field || '',
      array: 'frstRegDt_desc',
    };

    setFilterParams(nextParams);
    fetchPolicies(1, nextParams);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  /**
   * 자동 fetch effect 제거
   * - filterParams / currentPage 감지해서 fetch하지 않음
   */

  /**
   * 페이지 이동 시 스크롤만
   */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handlers = {
    openSheet: type => setOpenSheet(type),
    closeSheet: () => setOpenSheet(null),

    selectOption: (type, option) => {
      const next = { ...filterParams };

      if (type === 'region') next.region = option === '전국' ? '' : option;
      if (type === 'field') next.field = option === '전체' ? '' : option;
      if (type === 'array') next.array = ARRAY_VALUE_MAP[option];

      setFilterParams(next);
      setCurrentPage(1);
      fetchPolicies(1, next);

      setOpenSheet(null);
    },

    changePage: page => {
      setCurrentPage(page);
      fetchPolicies(page, filterParams);
    },
  };

  const filterLabels = useMemo(
    () => ({
      title: filterParams.title
        ? `"${filterParams.title}" 검색 결과 ✨`
        : '모든 복지 정책을 찾아보세요! 🔍',
      region: filterParams.region || '전국',
      field: filterParams.field || '전체',
      array: ARRAY_LABEL_MAP[filterParams.array] || '최신순',
    }),
    [filterParams]
  );

  return {
    welfareData,
    currentPage,
    openSheet,
    filterLabels,
    handlers,
  };
};
