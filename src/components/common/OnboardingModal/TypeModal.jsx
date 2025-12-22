import React, { useState } from 'react';
import FullModalLayout from '../FullModalLayout';
import styled from 'styled-components';
import CommonButton from '../CommonButton';

const TYPE_OPTIONS = ['대학생', '취준생', '재직자', '신혼부부', '농어업인', '예술가'];
const MARRY_OPTIONS = ['기혼', '미혼'];
const MAJOR_OPTIONS = [
  '인문계열',
  '사회계열',
  '상경계열',
  '이학계열',
  '공학계열',
  '예체능계열',
  '농산업계열',
  '기타',
];
const JOB_OPTIONS = [
  '제직자',
  '자영업자',
  '미취업자',
  '프리랜서',
  '일용근로자',
  '(예비)창업자',
  '단기근로자',
  '영농종사자',
  '기타',
];
const SCHOOL_OPTIONS = [
  '고졸 미만',
  '고교 재학',
  '고졸 예정',
  '고교 졸업',
  '대학 재학',
  '대졸 예정',
  '대학 졸업',
  '석·박사',
  '기타',
];
const SBIZ_OPTIONS = [
  '중소기업',
  '여성',
  '기초생활수급자',
  '한부모가정',
  '장애인',
  '농업인',
  '군인',
  '지역인재',
  '기타',
];

const TypeModal = ({ onNext }) => {
  const [selectedType, setSelectedType] = useState(null);
  const [selectedMarry, setSelectedMarry] = useState(null);
  const [selectedMajor, setSelectedMajor] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [selectedSbiz, setSelectedSbiz] = useState(null);

  const [annualIncomeMin, setAnnualIncomeMin] = useState('');
  const [annualIncomeMax, setAnnualIncomeMax] = useState('');
  const [isIncomeNA, setIsIncomeNA] = useState(false); // '기타' (해당없음) 상태

  // 연소득 입력 유효성 검사
  const isIncomeRangeValid = (minStr, maxStr) => {
    const minNum = parseInt(minStr.replace(/,/g, ''), 10);
    const maxNum = parseInt(maxStr.replace(/,/g, ''), 10);

    // 최소/최대 입력값 중 하나라도 없으면 유효하지 않음
    if (minStr.trim() === '' || maxStr.trim() === '') {
      return false;
    }
    // 숫자로 변환할 수 없거나 (비록 숫자만 입력하도록 처리되지만)
    if (isNaN(minNum) || isNaN(maxNum)) {
      return false;
    }
    // 최소값이 최대값보다 크거나 같으면 유효하지 않음
    if (minNum >= maxNum) {
      return false;
    }
    return true;
  };

  // ⭐️ [통합된 로직] 연소득 데이터 반환 함수
  const getIncomeData = () => {
    // '기타' 버튼이 눌렸다면 (isIncomeNA === true)
    if (isIncomeNA) {
      return { earnYN: '해당없음', earnMin: null, earnMax: null };
    }

    // 유효성 검사 통과 시
    if (isIncomeRangeValid(annualIncomeMin, annualIncomeMax)) {
      return {
        earnYN: '연소득',
        earnMin: parseInt(annualIncomeMin.replace(/,/g, ''), 10),
        earnMax: parseInt(annualIncomeMax.replace(/,/g, ''), 10),
      };
    }

    return null; // 데이터가 유효하지 않고 '기타'도 아님
  };

  // ⭐️ [통합된 로직] 연소득 입력 핸들러: 입력 시 '기타' 선택 상태를 해제
  const handleMinChange = e => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setAnnualIncomeMin(rawValue);
    if (rawValue.length > 0) {
      setIsIncomeNA(false);
    }
  };

  const handleMaxChange = e => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setAnnualIncomeMax(rawValue);
    if (rawValue.length > 0) {
      setIsIncomeNA(false);
    }
  };

  // ⭐️ [통합된 로직] '기타' 버튼 클릭 핸들러: 버튼 클릭 시 연소득 입력값을 초기화
  // 원격의 handleIncomeNA 로직과 로컬의 handleIncomeNAToggle 로직을 이 함수로 통합
  const handleIncomeNAToggle = () => {
    const newIsIncomeNA = !isIncomeNA;
    setIsIncomeNA(newIsIncomeNA);

    if (newIsIncomeNA) {
      // '기타'를 선택하면 연소득 입력값 초기화
      setAnnualIncomeMin('');
      setAnnualIncomeMax('');
    }
  };

  // 연소득 유효성 검사 결과 (입력값 유효 또는 '기타' 선택)
  const isIncomeValidated = isIncomeNA || isIncomeRangeValid(annualIncomeMin, annualIncomeMax);

  // 다음 버튼 활성화 조건: isIncomeValidated를 포함
  const isDisabled = !(
    selectedType &&
    selectedMarry &&
    selectedMajor &&
    selectedJob &&
    selectedSchool &&
    selectedSbiz &&
    isIncomeValidated // '기타' 상태이거나 연소득 범위가 유효할 때만 true
  );

  // ⭐️ [통합된 로직] onNext 함수 실행
  const handleNext = () => {
    const incomeData = getIncomeData();
    // 데이터가 유효하거나 '기타'를 선택한 경우에만 onNext 실행
    if (!incomeData) return;

    onNext({
      type: selectedType,
      maritalStatus: selectedMarry,
      major: selectedMajor,
      job: selectedJob,
      school: selectedSchool,
      sbiz: selectedSbiz,
      annualIncome: incomeData, // 연소득 정보를 객체로 묶어서 전달
    });
  };

  const incomePlaceholder = '값 입력';

  return (
    <FullModalLayout
      title='🙋‍♂️ 청년 유형 및 추가 정보를 입력해주세요!'
      subtitle='복지 혜택 추천의 정확성을 높여줍니다.'
      onNext={handleNext}
      disabled={isDisabled}
    >
      {/* 1. 청년 유형 질문 블록 */}
      <ScrollArea>
        <QuestionGroup>
          <QuestionHeader>1. 당신의 현재 유형은 무엇인가요?</QuestionHeader>
          <OptionContainer>
            {TYPE_OPTIONS.map(option => (
              <OptionButton
                key={option}
                type={selectedType === option ? 'primary' : 'default'}
                shape='round'
                onClick={() => setSelectedType(option)}
              >
                {option}
              </OptionButton>
            ))}
          </OptionContainer>
        </QuestionGroup>

        {/* 2. 결혼 상태 질문 블록 */}
        <QuestionGroup>
          <QuestionHeader>2.결혼 상태</QuestionHeader>
          <OptionContainer>
            {MARRY_OPTIONS.map(option => (
              <OptionButton
                key={option}
                type={selectedMarry === option ? 'primary' : 'default'}
                shape='round'
                onClick={() => setSelectedMarry(option)}
              >
                {option}
              </OptionButton>
            ))}
          </OptionContainer>
        </QuestionGroup>

        {/* 3. 전공 질문 블록 */}
        <QuestionGroup>
          <QuestionHeader>3.전공</QuestionHeader>
          <OptionContainer>
            {MAJOR_OPTIONS.map(option => (
              <OptionButton
                key={option}
                type={selectedMajor === option ? 'primary' : 'default'}
                shape='round'
                onClick={() => setSelectedMajor(option)}
              >
                {option}
              </OptionButton>
            ))}
          </OptionContainer>
        </QuestionGroup>

        {/* 4. 취업 질문 블록 */}
        <QuestionGroup>
          <QuestionHeader>4.취업상태</QuestionHeader>
          <OptionContainer>
            {JOB_OPTIONS.map(option => (
              <OptionButton
                key={option}
                type={selectedJob === option ? 'primary' : 'default'}
                shape='round'
                onClick={() => setSelectedJob(option)}
              >
                {option}
              </OptionButton>
            ))}
          </OptionContainer>
        </QuestionGroup>

        {/* 5. 학력 질문 블록 */}
        <QuestionGroup>
          <QuestionHeader>5.학력</QuestionHeader>
          <OptionContainer>
            {SCHOOL_OPTIONS.map(option => (
              <OptionButton
                key={option}
                type={selectedSchool === option ? 'primary' : 'default'}
                shape='round'
                onClick={() => setSelectedSchool(option)}
              >
                {option}
              </OptionButton>
            ))}
          </OptionContainer>
        </QuestionGroup>

        {/* 6. 특화 요건 질문 블록 */}
        <QuestionGroup>
          <QuestionHeader>6.특화요건</QuestionHeader>
          <OptionContainer>
            {SBIZ_OPTIONS.map(option => (
              <OptionButton
                key={option}
                type={selectedSbiz === option ? 'primary' : 'default'}
                shape='round'
                onClick={() => setSelectedSbiz(option)}
              >
                {option}
              </OptionButton>
            ))}
          </OptionContainer>
        </QuestionGroup>

        {/* 7. 연소득 질문 블록 (범위 입력 + 기타 버튼) */}
        <QuestionGroup>
          <QuestionHeader>
            7. 본인의 연소득 범위를 입력하거나
            <br />
            '해당없음'을 선택해주세요.
          </QuestionHeader>
          <IncomeInputContainer>
            <div>연</div>
            {/* 최소값 입력 */}
            <IncomeInput
              type='text'
              inputMode='numeric'
              placeholder={incomePlaceholder}
              value={annualIncomeMin}
              onChange={handleMinChange}
              disabled={isIncomeNA} // 기타 버튼 눌리면 비활성화
            />
            <IncomeSuffix>만원 이상</IncomeSuffix>

            {/* 최대값 입력 */}
            <IncomeInput
              type='text'
              inputMode='numeric'
              placeholder={incomePlaceholder}
              value={annualIncomeMax}
              onChange={handleMaxChange}
              disabled={isIncomeNA} // 기타 버튼 눌리면 비활성화
            />
            <IncomeSuffix>만원 미만</IncomeSuffix>
          </IncomeInputContainer>

          <SubText>
            * 세전 금액을 만 원 단위로 입력해주세요.
            <br />
            (예: 3000만 원 → 3000 입력)
          </SubText>

          {/* ⭐️ [통합된 로직] '기타' 버튼 영역 */}
          <OptionContainer>
            <OptionButton
              type={isIncomeNA ? 'primary' : 'default'} // '기타' 상태에 따라 색상 변경
              shape='round'
              onClick={handleIncomeNAToggle} // 토글 핸들러 연결
            >
              해당없음
            </OptionButton>
          </OptionContainer>
        </QuestionGroup>
      </ScrollArea>
    </FullModalLayout>
  );
};

export default TypeModal;

// --- 스타일 컴포넌트 ---
const QuestionGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 12px;
  margin-top: 25px;
`;

const QuestionHeader = styled.h3`
  font-size: var(--font-size-18);
  font-weight: var(--font-weight-semibold);
  margin-bottom: 15px;
  text-align: center;
  line-height: var(--line-height-28);
`;

const OptionContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  width: 100%;
`;

const OptionButton = styled(CommonButton)`
  min-width: 120px;
  height: 44px;
`;

const IncomeInputContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 5px 8px;
  padding: 10px 0;
  width: 100%;
  max-width: 400px;
`;

const IncomeSuffix = styled.span`
  font-size: var(--font-size-14);
  color: var(--color-text-default);
  white-space: nowrap;
`;

const IncomeInput = styled.input`
  width: 70px;
  height: 36px;
  text-align: right;
  padding: 0 5px;
  border: 1px solid #ddd;
  border-radius: 4px;

  &:disabled {
    background-color: #f7f7f7;
    color: #aaa;
  }
`;

const SubText = styled.p`
  font-size: var(--font-size-13);
  color: var(--color-text-default);
  margin-top: 5px;
  text-align: center;
  line-height: var(--line-height-21);
`;

const ScrollArea = styled.div`
  width: 100%;
  overflow-y: auto;
  max-height: calc(100vh - 220px);
  padding-bottom: 24px;
`;
