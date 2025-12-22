import React, { useState } from 'react';
import styled from 'styled-components';
import TopLabelInput from '../../../components/common/TopLabelInput';

const REGIONS = [
  '전국',
  '강원',
  '경기',
  '경남',
  '경북',
  '광주',
  '대구',
  '대전',
  '부산',
  '서울',
  '세종',
  '울산',
  '인천',
  '전남',
  '전북',
  '제주',
  '충남',
  '충북',
];

export default function SearchRegion({
  regionCounts = {},
  onSelectRegion,
  selectedRegion = '',
  onReset,
}) {
  const [searchValue, setSearchValue] = useState('');

  const filteredRegions = REGIONS.filter(region =>
    region.toLowerCase().includes(searchValue.toLowerCase())
  );

  const totalCount = Object.values(regionCounts || {}).reduce(
    (sum, val) => sum + (typeof val === 'number' ? val : 0),
    0
  );

  const handleReset = () => {
    setSearchValue('');
    onSelectRegion?.('');
    onReset?.();
  };
  return (
    <Container>
      <TitleRow>
        <Title>지역</Title>
        <Reset onClick={handleReset}>초기화</Reset>
      </TitleRow>
      <TopLabelInput
        label='어디로 갈까요?'
        placeholder=''
        value={selectedRegion || searchValue}
        onChange={e => setSearchValue(e.target.value)}
      />
      <List>
        {filteredRegions.map(region => {
          const count = region === '전국' ? totalCount : (regionCounts[region] ?? 0);

          return (
            <Item key={region} onClick={() => onSelectRegion?.(region)}>
              <RegionName>{region}</RegionName>
              <Count>{count}개의 복지</Count>
            </Item>
          );
        })}
      </List>
    </Container>
  );
}

const Container = styled.div`
  width: 100%;
  padding: 1px;
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 18px;
`;

const Title = styled.div`
  font-size: var(--font-size-20);
  font-weight: var(--font-weight-bold);
`;

const Reset = styled.div`
  color: var(--color-brand-primary);
  font-size: var(--font-size-14);
`;

const List = styled.div`
  max-height: 300px;
  overflow-y: auto;
  padding-right: 8px;
  padding: 5px;
  margin-top: -13px;
`;

const Item = styled.div`
  padding: 14px 4px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
`;

const RegionName = styled.div`
  font-size: var(--font-size-14);
  font-weight: var(--font-weight-semibold);
`;

const Count = styled.div`
  color: #777;
  font-size: var(--font-size-13);
`;
