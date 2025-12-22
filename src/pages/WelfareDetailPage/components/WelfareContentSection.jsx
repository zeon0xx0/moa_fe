import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import getData from '../../../../api';

const WelfareContentSection = () => {
  const { plcyNo } = useParams();
  const [welfareData, setWelfareData] = useState(null);

  useEffect(() => {
    const fetchWelfareData = async () => {
      try {
        const data = await getData(`/policy/${plcyNo}`);
        console.log('상세 API 응답:', data);

        const detail = data.detail || {};
        const condition = data.condition || {};

        setWelfareData({ ...data, ...detail, ...condition });
      } catch (error) {
        console.error('복지 상세 데이터 로딩 오류: ', error);
      }
    };
    if (plcyNo) {
      fetchWelfareData();
    }
  }, [plcyNo]);

  if (!welfareData) return <div>로딩 중...</div>;
  return (
    <ContentWrapper>
      {/* <ImageContainer>
          <img src={imageUrl} alt='대표 사진' />
        </ImageContainer> */}
      <ContentBlock>
        <Label>지원대상</Label>
        <Text>
          {welfareData.sprtTrgtMinAge && welfareData.sprtTrgtMaxAge
            ? `${welfareData.sprtTrgtMinAge} ~ ${welfareData.sprtTrgtMaxAge}세`
            : '정보 없음'}
        </Text>
      </ContentBlock>
      <ContentBlock>
        <Label>지원내용</Label>
        <Text>{welfareData.plcyExplnCn || '상세 설명 없음'}</Text>
      </ContentBlock>
      <ContentBlock>
        <Label>신청방법</Label>
        <Text>{welfareData.plcyAplyMthdCn || '내용 없음'}</Text>
      </ContentBlock>
      <ContentBlock>
        <Label>제출서류</Label>
        <Text>{welfareData.sbmsnDcmntCn || '정보 없음'}</Text>
      </ContentBlock>
      <ContentBlock>
        <Label>참여/제안 대상</Label>
        <Text>{welfareData.ptcpPrpTrgtCn || '정보 없음'}</Text>
      </ContentBlock>
    </ContentWrapper>
  );
};

export default WelfareContentSection;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 25px;
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 200px;
  over-flow: hidden;
  background-color: var(--color-bg-tertiary);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ContentBlock = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
`;

const Label = styled.div`
  font-size: var(--font-size-18);
  font-weight: var(--font-weight-semibold);
  margin-bottom: 5px;
`;

const Text = styled.div`
  line-height: var(--line-height-24);
  white-space: pre-line;
`;
