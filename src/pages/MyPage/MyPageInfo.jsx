// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { useAuthStore } from '../../store/authStore';
// import CommonButton from '../../components/common/CommonButton';
// import DropdownUnder from '../../components/common/DropdownUnder';
// import Toast from '../../components/common/Toast';
// import CheckIcon from '../../assets/ic-check-white.svg';

// /* ---------------------------------------------------------
//    선택 옵션 데이터
// --------------------------------------------------------- */

// const REGION_DATA = {
//   서울특별시: [
//     '전체',
//     '종로구',
//     '중구',
//     '용산구',
//     '성동구',
//     '광진구',
//     '동대문구',
//     '중랑구',
//     '성북구',
//     '강북구',
//     '도봉구',
//     '노원구',
//     '은평구',
//     '서대문구',
//     '마포구',
//     '양천구',
//     '강서구',
//     '구로구',
//     '금천구',
//     '영등포구',
//     '동작구',
//     '관악구',
//     '서초구',
//     '강남구',
//     '송파구',
//     '강동구',
//   ],
//   경기도: [
//     '전체',
//     '수원시',
//     '성남시',
//     '의정부시',
//     '안양시',
//     '부천시',
//     '광명시',
//     '평택시',
//     '동두천시',
//     '안산시',
//     '고양시',
//     '과천시',
//     '구리시',
//     '남양주시',
//     '오산시',
//     '시흥시',
//     '군포시',
//     '의왕시',
//     '하남시',
//     '용인시',
//     '파주시',
//     '이천시',
//     '안성시',
//     '김포시',
//     '화성시',
//     '광주시',
//     '양주시',
//     '포천시',
//     '여주시',
//     '연천군',
//     '가평군',
//     '양평군',
//   ],
//   인천광역시: [
//     '전체',
//     '중구',
//     '동구',
//     '미추홀구',
//     '연수구',
//     '남동구',
//     '부평구',
//     '계양구',
//     '서구',
//     '강화군',
//     '옹진군',
//   ],
//   강원특별자치도: [
//     '전체',
//     '춘천시',
//     '원주시',
//     '강릉시',
//     '동해시',
//     '태백시',
//     '속초시',
//     '삼척시',
//     '홍천군',
//     '횡성군',
//     '영월군',
//     '평창군',
//     '정선군',
//     '철원군',
//     '화천군',
//     '양구군',
//     '인제군',
//     '고성군',
//     '양양군',
//   ],
//   충청북도: [
//     '전체',
//     '청주시',
//     '충주시',
//     '제천시',
//     '보은군',
//     '옥천군',
//     '영동군',
//     '증평군',
//     '진천군',
//     '괴산군',
//     '음성군',
//     '단양군',
//   ],
//   충청남도: [
//     '전체',
//     '천안시',
//     '공주시',
//     '보령시',
//     '아산시',
//     '서산시',
//     '논산시',
//     '계룡시',
//     '당진시',
//     '금산군',
//     '부여군',
//     '서천군',
//     '청양군',
//     '홍성군',
//     '예산군',
//     '태안군',
//   ],
//   대전광역시: ['전체', '동구', '중구', '서구', '유성구', '대덕구'],
//   세종특별자치시: ['전체'],
//   전북특별자치도: [
//     '전체',
//     '전주시',
//     '군산시',
//     '익산시',
//     '정읍시',
//     '남원시',
//     '김제시',
//     '완주군',
//     '진안군',
//     '무주군',
//     '장수군',
//     '임실군',
//     '순창군',
//     '고창군',
//     '부안군',
//   ],
//   전라남도: [
//     '전체',
//     '목포시',
//     '여수시',
//     '순천시',
//     '나주시',
//     '광양시',
//     '담양군',
//     '곡성군',
//     '구례군',
//     '고흥군',
//     '보성군',
//     '화순군',
//     '장흥군',
//     '강진군',
//     '해남군',
//     '영암군',
//     '무안군',
//     '함평군',
//     '영광군',
//     '장성군',
//     '완도군',
//     '진도군',
//     '신안군',
//   ],
//   광주광역시: ['전체', '동구', '서구', '남구', '북구', '광산구'],
//   경상북도: [
//     '전체',
//     '포항시',
//     '경주시',
//     '김천시',
//     '안동시',
//     '구미시',
//     '영주시',
//     '영천시',
//     '상주시',
//     '문경시',
//     '경산시',
//     '의성군',
//     '청송군',
//     '영양군',
//     '영덕군',
//     '청도군',
//     '고령군',
//     '성주군',
//     '칠곡군',
//     '예천군',
//     '봉화군',
//     '울진군',
//     '울릉군',
//   ],
//   경상남도: [
//     '전체',
//     '창원시',
//     '진주시',
//     '통영시',
//     '사천시',
//     '김해시',
//     '밀양시',
//     '거제시',
//     '양산시',
//     '의령군',
//     '함안군',
//     '창녕군',
//     '고성군',
//     '남해군',
//     '하동군',
//     '산청군',
//     '함양군',
//     '거창군',
//     '합천군',
//   ],
//   대구광역시: [
//     '전체',
//     '중구',
//     '동구',
//     '서구',
//     '남구',
//     '북구',
//     '수성구',
//     '달서구',
//     '달성군',
//     '군위군',
//   ],
//   부산광역시: [
//     '전체',
//     '중구',
//     '서구',
//     '동구',
//     '영도구',
//     '부산진구',
//     '동래구',
//     '남구',
//     '북구',
//     '해운대구',
//     '사하구',
//     '금정구',
//     '강서구',
//     '연제구',
//     '수영구',
//     '사상구',
//     '기장군',
//   ],
//   울산광역시: ['전체', '중구', '남구', '동구', '북구', '울주군'],
//   제주특별자치도: ['전체', '제주시', '서귀포시'],
// };

// const TYPE_OPTIONS = ['대학생', '취준생', '재직자', '신혼부부', '농어업인', '예술가'];
// const MARRY_OPTIONS = ['기혼', '미혼'];
// const MAJOR_OPTIONS = [
//   '인문계열',
//   '사회계열',
//   '상경계열',
//   '이학계열',
//   '공학계열',
//   '예체능계열',
//   '농산업계열',
//   '기타',
// ];
// const JOB_OPTIONS = [
//   '제직자',
//   '자영업자',
//   '미취업자',
//   '프리랜서',
//   '일용근로자',
//   '(예비)창업자',
//   '단기근로자',
//   '영농종사자',
//   '기타',
// ];
// const SCHOOL_OPTIONS = [
//   '고졸 미만',
//   '고교 재학',
//   '고졸 예정',
//   '고교 졸업',
//   '대학 재학',
//   '대졸 예정',
//   '대학 졸업',
//   '석·박사',
//   '기타',
// ];
// const SBIZ_OPTIONS = [
//   '중소기업',
//   '여성',
//   '기초생활수급자',
//   '한부모가정',
//   '장애인',
//   '농업인',
//   '군인',
//   '지역인재',
//   '기타',
// ];

// const INTEREST_OPTIONS = ['일자리', '복지문화', '주거', '참여권리', '교육'];

// const API_PROFILE_DATA_URL = 'http://localhost:8080/api/v1/profile/data';
// const API_PROFILE_SAVE_URL = 'http://localhost:8080/api/v1/profile/save';

// /* ---------------------------------------------------------
//    정보 수정 페이지 시작
// --------------------------------------------------------- */

// const MyPageInfo = () => {
//   const { jwtToken, isAuthenticated } = useAuthStore();
//   const [toastVisible, setToastVisible] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const { updateUser, updateIncome } = useAuthStore();

//   const [age, setAge] = useState('');
//   // 🔥 기본값: 일단 빈 값 → 이후 백엔드에서 덮어쓰기됨
//   const [city, setCity] = useState('서울특별시');
//   const [district, setDistrict] = useState('전체');

//   const [type, setType] = useState('');
//   const [maritalStatus, setMaritalStatus] = useState('');
//   const [major, setMajor] = useState('');
//   const [job, setJob] = useState('');
//   const [school, setSchool] = useState('');
//   const [sbiz, setSbiz] = useState('');
//   const [interest, setInterest] = useState([]);

//   const [earnMin, setEarnMin] = useState('');
//   const [earnMax, setEarnMax] = useState('');
//   const [isIncomeNA, setIsIncomeNA] = useState(false);

//   const handleCityChange = newCity => {
//     setCity(newCity);

//     setDistrict(REGION_DATA[newCity][0]);
//   };

//   useEffect(() => {
//     if (isIncomeNA) {
//       setEarnMin('');
//       setEarnMax('');
//     }
//   }, [isIncomeNA]);

//   /* ---------------------------------------------------------
//       🔥 1. 백엔드에서 기존 사용자 정보 가져오기
//   --------------------------------------------------------- */
//   useEffect(() => {
//     const fetchProfile = async () => {
//       // const jwtToken = localStorage.getItem('jwtToken');
//       // if (!jwtToken) return;

//       if (!isAuthenticated) return;
//       try {
//         const response = await fetch(API_PROFILE_DATA_URL, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             Authorization: `Bearer ${jwtToken}`,
//           },
//         });

//         if (!response.ok) return;

//         const data = await response.json();
//         console.log('📌 불러온 사용자 정보:', data);

//         setAge(data.age);
//         const [savedCity, savedDistrict] = (data.region || '서울특별시 전체').split(' ');
//         setCity(savedCity);
//         setDistrict(savedDistrict || '전체');

//         setType(data.type || '');
//         setMaritalStatus(data.maritalStatus || '');
//         setMajor(data.major || '');
//         setJob(data.job || '');
//         setSchool(data.school || '');
//         setSbiz(data.sbiz || '');
//         setInterest(data.interest ? data.interest.split(',') : []);

//         setEarnMin(data.earnMin || '');
//         setEarnMax(data.earnMax || '');
//         setIsIncomeNA(data.earnYN === '해당없음');
//       } catch (err) {
//         console.error('❌ 프로필 조회 오류:', err);
//       }
//     };

//     fetchProfile();
//   }, []);

//   /* 관심 분야 toggle */
//   const toggleInterest = opt => {
//     setInterest(prev => (prev.includes(opt) ? prev.filter(v => v !== opt) : [...prev, opt]));
//   };
//   const isInterestSelected = interest.length > 0;
//   const isIncomeValid = isIncomeNA || (earnMin.trim() !== '' && earnMax.trim() !== '');
//   const isButtonValid = isInterestSelected && isIncomeValid;
//   /* ---------------------------------------------------------
//       🔥 2. 저장하기
//   --------------------------------------------------------- */
//   const handleSave = async () => {
//     //const jwtToken = localStorage.getItem('jwtToken');
//     if (!isAuthenticated) {
//       alert('로그인이 필요합니다.');
//       return;
//     }

//     const regionValue = district === '전체' ? city : `${city} ${district}`;
//     const payload = {
//       age: age,
//       region: regionValue,
//       type,
//       maritalStatus,
//       major,
//       job,
//       school,
//       sbiz,
//       interest: interest.join(','),
//       // earnYN: isIncomeNA ? 'N' : 'Y',
//       earnYN: isIncomeNA ? '해당없음' : '연소득',

//       earnMin,
//       earnMax,
//     };

//     try {
//       const response = await fetch(API_PROFILE_SAVE_URL, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${jwtToken}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) {
//         alert('저장 중 오류가 발생했습니다.');
//         return;
//       }

//       setToastMessage(
//         '정보가 수정되었어요!\n잠시후 메인페이지로 이동합니다\n새로운 맞춤 복지를 확인해보세요!'
//       );
//       setToastVisible(true);

//       // Zustand 업데이트
//       updateUser(payload);
//       updateIncome({
//         earnYN: payload.earnYN,
//         earnMin,
//         earnMax,
//       });

//       // 1.5초 뒤 홈 이동
//       setTimeout(() => {
//         window.location.href = '/';
//       }, 5000);
//     } catch (err) {
//       console.error('저장 오류:', err);
//       setToastMessage('저장에 실패했어요. 다시 시도해주세요.');
//       setToastVisible(true);
//     }
//   };

//   return (
//     <PageWrapper>
//       {/* REGION */}
//       <Section>
//         <SectionTitle>거주지역</SectionTitle>

//         <Label>시/도</Label>
//         <DropdownUnder
//           options={Object.keys(REGION_DATA)}
//           value={city}
//           onChange={handleCityChange}
//           width='100%'
//           style={{ textAlign: 'left' }}
//         />

//         <Label>시/군/구</Label>
//         <DropdownUnder
//           options={REGION_DATA[city]}
//           value={district}
//           onChange={setDistrict}
//           width='100%'
//           style={{ textAlign: 'left' }}
//         />
//       </Section>

//       {/* TYPE, MARRY, MAJOR, JOB ... 동일 */}
//       <Section>
//         <SectionTitle>청년 유형</SectionTitle>
//         <OptionContainer>
//           {TYPE_OPTIONS.map(option => (
//             <OptionButton
//               key={option}
//               type={type === option ? 'primary' : 'default'}
//               onClick={() => setType(option)}
//             >
//               {option}
//             </OptionButton>
//           ))}
//         </OptionContainer>
//       </Section>

//       <Section>
//         <SectionTitle>결혼 상태</SectionTitle>
//         <OptionContainer>
//           {MARRY_OPTIONS.map(option => (
//             <OptionButton
//               key={option}
//               type={maritalStatus === option ? 'primary' : 'default'}
//               onClick={() => setMaritalStatus(option)}
//             >
//               {option}
//             </OptionButton>
//           ))}
//         </OptionContainer>
//       </Section>

//       <Section>
//         <SectionTitle>전공</SectionTitle>
//         <OptionContainer>
//           {MAJOR_OPTIONS.map(option => (
//             <OptionButton
//               key={option}
//               type={major === option ? 'primary' : 'default'}
//               onClick={() => setMajor(option)}
//             >
//               {option}
//             </OptionButton>
//           ))}
//         </OptionContainer>
//       </Section>

//       <Section>
//         <SectionTitle>취업</SectionTitle>
//         <OptionContainer>
//           {JOB_OPTIONS.map(option => (
//             <OptionButton
//               key={option}
//               type={job === option ? 'primary' : 'default'}
//               onClick={() => setJob(option)}
//             >
//               {option}
//             </OptionButton>
//           ))}
//         </OptionContainer>
//       </Section>

//       <Section>
//         <SectionTitle>학력</SectionTitle>
//         <OptionContainer>
//           {SCHOOL_OPTIONS.map(option => (
//             <OptionButton
//               key={option}
//               type={school === option ? 'primary' : 'default'}
//               onClick={() => setSchool(option)}
//             >
//               {option}
//             </OptionButton>
//           ))}
//         </OptionContainer>
//       </Section>

//       <Section>
//         <SectionTitle>특화 요건</SectionTitle>
//         <OptionContainer>
//           {SBIZ_OPTIONS.map(option => (
//             <OptionButton
//               key={option}
//               type={sbiz === option ? 'primary' : 'default'}
//               onClick={() => setSbiz(option)}
//             >
//               {option}
//             </OptionButton>
//           ))}
//         </OptionContainer>
//       </Section>

//       {/* 연소득 */}
//       <Section>
//         <SectionTitle>연소득</SectionTitle>
//         <IncomeInputContainer>
//           <IncomeInput
//             type='text'
//             value={earnMin}
//             onChange={e => setEarnMin(e.target.value)}
//             disabled={isIncomeNA}
//           />
//           <IncomeSuffix>만원 이상</IncomeSuffix>

//           <IncomeInput
//             type='text'
//             value={earnMax}
//             onChange={e => setEarnMax(e.target.value)}
//             disabled={isIncomeNA}
//           />
//           <IncomeSuffix>만원 미만</IncomeSuffix>
//         </IncomeInputContainer>

//         <EarnButton>
//           <OptionButton
//             type={isIncomeNA ? 'primary' : 'default'}
//             onClick={() => setIsIncomeNA(!isIncomeNA)}
//           >
//             해당없음
//           </OptionButton>
//         </EarnButton>
//       </Section>

//       {/* 관심 분야 */}
//       <Section>
//         <SectionTitle>관심 분야</SectionTitle>
//         <OptionContainer>
//           {INTEREST_OPTIONS.map(option => (
//             <OptionButton
//               key={option}
//               type={interest.includes(option) ? 'primary' : 'default'}
//               onClick={() => toggleInterest(option)}
//             >
//               {option}
//             </OptionButton>
//           ))}
//         </OptionContainer>
//       </Section>
//       <DetailWrapper>
//         <Bottom>
//           <CommonButton
//             type='primary'
//             size='large'
//             block
//             onClick={handleSave}
//             disabled={!isButtonValid}
//           >
//             수정하기
//           </CommonButton>
//         </Bottom>
//       </DetailWrapper>
//       <Toast
//         isVisible={toastVisible}
//         setIsVisible={setToastVisible}
//         message={toastMessage}
//         icon={CheckIcon}
//       />
//     </PageWrapper>
//   );
// };

// export default MyPageInfo;

// const PageWrapper = styled.div`
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   min-height: 100vh;
//   box-sizing: border-box;
//   margin-top: 70px;
//   padding: 16px;
//   overflow:;
// `;

// const Section = styled.div`
//   margin-bottom: 32px;
//   padding: 18px;
//   background-color: white;
//   border-radius: 8px;
//   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
// `;

// const SectionTitle = styled.div`
//   font-size: 18px;
//   font-weight: 600;
//   margin-bottom: 15px;
//   color: #333;
//   border-bottom: 2px solid #ddd;
//   padding-bottom: 8px;
//   margin-top: 5px;
// `;

// const Label = styled.div`
//   margin: 6px 0;
//   font-size: var(--font-size-14);
//   color: #666;
//   margin-bottom: 10px;
// `;

// const OptionContainer = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   justify-content: center;
//   gap: 12px;
//   width: 100%;
// `;

// const OptionButton = styled(CommonButton)`
//   min-width: 120px;
//   height: 44px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
// `;

// const EarnButton = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
// `;

// const IncomeInputContainer = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   align-items: center;
//   justify-content: center;
//   gap: 5px 8px;
//   padding: 10px 0;
//   width: 100%;
//   max-width: 400px;
// `;

// const IncomeSuffix = styled.span`
//   font-size: 14px;
//   color: #555;
// `;

// const IncomeInput = styled.input`
//   width: 70px;
//   height: 36px;
//   text-align: right;
//   padding: 0 5px;
//   border: 1px solid #ddd;
//   border-radius: 4px;
//   font-size: 14px;

//   &:disabled {
//     background-color: #f7f7f7;
//     color: #aaa;
//   }
// `;

// const NAButtonContainer = styled.div`
//   display: flex;
//   justify-content: center;
//   margin-top: 10px;
// `;

// const SubText = styled.p`
//   font-size: 13px;
//   color: #666;
//   margin-top: 8px;
//   text-align: center;
// `;

// const DetailWrapper = styled.div`
//   display: flex;
//   flex-direction: column;
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   padding: 20px;
//   min-height: 100vh;
//   gap: 15px;
//   justify-content: center;
//   align-items: center;
//   margin-top: 70px;
// `;

// const Bottom = styled.div`
//   width: 100%;
//   max-width: 480px;
//   height: 74px;
//   display: flex;
//   padding: 0 12px;
//   z-index: 2000;
//   justify-content: space-around;
//   align-items: center;
//   border-top: 1px solid var(--color-border-primary);
//   background-color: var(--color-bg-primary);
//   position: fixed;
//   bottom: 0;
//   justify-content: center;
//   align-items: center;
// `;

// 사용자 정보 수정 안됨 해결
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useAuthStore } from '../../store/authStore';
import CommonButton from '../../components/common/CommonButton';
import DropdownUnder from '../../components/common/DropdownUnder';
import Toast from '../../components/common/Toast';
import CheckIcon from '../../assets/ic-check-white.svg';

/* ---------------------------------------------------------
   선택 옵션 데이터
--------------------------------------------------------- */

const REGION_DATA = {
  서울특별시: [
    '전체',
    '종로구',
    '중구',
    '용산구',
    '성동구',
    '광진구',
    '동대문구',
    '중랑구',
    '성북구',
    '강북구',
    '도봉구',
    '노원구',
    '은평구',
    '서대문구',
    '마포구',
    '양천구',
    '강서구',
    '구로구',
    '금천구',
    '영등포구',
    '동작구',
    '관악구',
    '서초구',
    '강남구',
    '송파구',
    '강동구',
  ],
  경기도: [
    '전체',
    '수원시',
    '성남시',
    '의정부시',
    '안양시',
    '부천시',
    '광명시',
    '평택시',
    '동두천시',
    '안산시',
    '고양시',
    '과천시',
    '구리시',
    '남양주시',
    '오산시',
    '시흥시',
    '군포시',
    '의왕시',
    '하남시',
    '용인시',
    '파주시',
    '이천시',
    '안성시',
    '김포시',
    '화성시',
    '광주시',
    '양주시',
    '포천시',
    '여주시',
    '연천군',
    '가평군',
    '양평군',
  ],
  인천광역시: [
    '전체',
    '중구',
    '동구',
    '미추홀구',
    '연수구',
    '남동구',
    '부평구',
    '계양구',
    '서구',
    '강화군',
    '옹진군',
  ],
  강원특별자치도: [
    '전체',
    '춘천시',
    '원주시',
    '강릉시',
    '동해시',
    '태백시',
    '속초시',
    '삼척시',
    '홍천군',
    '횡성군',
    '영월군',
    '평창군',
    '정선군',
    '철원군',
    '화천군',
    '양구군',
    '인제군',
    '고성군',
    '양양군',
  ],
  충청북도: [
    '전체',
    '청주시',
    '충주시',
    '제천시',
    '보은군',
    '옥천군',
    '영동군',
    '증평군',
    '진천군',
    '괴산군',
    '음성군',
    '단양군',
  ],
  충청남도: [
    '전체',
    '천안시',
    '공주시',
    '보령시',
    '아산시',
    '서산시',
    '논산시',
    '계룡시',
    '당진시',
    '금산군',
    '부여군',
    '서천군',
    '청양군',
    '홍성군',
    '예산군',
    '태안군',
  ],
  대전광역시: ['전체', '동구', '중구', '서구', '유성구', '대덕구'],
  세종특별자치시: ['전체'],
  전북특별자치도: [
    '전체',
    '전주시',
    '군산시',
    '익산시',
    '정읍시',
    '남원시',
    '김제시',
    '완주군',
    '진안군',
    '무주군',
    '장수군',
    '임실군',
    '순창군',
    '고창군',
    '부안군',
  ],
  전라남도: [
    '전체',
    '목포시',
    '여수시',
    '순천시',
    '나주시',
    '광양시',
    '담양군',
    '곡성군',
    '구례군',
    '고흥군',
    '보성군',
    '화순군',
    '장흥군',
    '강진군',
    '해남군',
    '영암군',
    '무안군',
    '함평군',
    '영광군',
    '장성군',
    '완도군',
    '진도군',
    '신안군',
  ],
  광주광역시: ['전체', '동구', '서구', '남구', '북구', '광산구'],
  경상북도: [
    '전체',
    '포항시',
    '경주시',
    '김천시',
    '안동시',
    '구미시',
    '영주시',
    '영천시',
    '상주시',
    '문경시',
    '경산시',
    '의성군',
    '청송군',
    '영양군',
    '영덕군',
    '청도군',
    '고령군',
    '성주군',
    '칠곡군',
    '예천군',
    '봉화군',
    '울진군',
    '울릉군',
  ],
  경상남도: [
    '전체',
    '창원시',
    '진주시',
    '통영시',
    '사천시',
    '김해시',
    '밀양시',
    '거제시',
    '양산시',
    '의령군',
    '함안군',
    '창녕군',
    '고성군',
    '남해군',
    '하동군',
    '산청군',
    '함양군',
    '거창군',
    '합천군',
  ],
  대구광역시: [
    '전체',
    '중구',
    '동구',
    '서구',
    '남구',
    '북구',
    '수성구',
    '달서구',
    '달성군',
    '군위군',
  ],
  부산광역시: [
    '전체',
    '중구',
    '서구',
    '동구',
    '영도구',
    '부산진구',
    '동래구',
    '남구',
    '북구',
    '해운대구',
    '사하구',
    '금정구',
    '강서구',
    '연제구',
    '수영구',
    '사상구',
    '기장군',
  ],
  울산광역시: ['전체', '중구', '남구', '동구', '북구', '울주군'],
  제주특별자치도: ['전체', '제주시', '서귀포시'],
};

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

const INTEREST_OPTIONS = ['일자리', '복지문화', '주거', '참여권리', '교육'];

const API_PROFILE_DATA_URL = 'http://localhost:8080/api/v1/profile/data';
const API_PROFILE_SAVE_URL = 'http://localhost:8080/api/v1/profile/save';

/* ---------------------------------------------------------
   정보 수정 페이지 시작
--------------------------------------------------------- */

const MyPageInfo = () => {
  const { jwtToken, isAuthenticated } = useAuthStore();
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { updateUser, updateIncome } = useAuthStore();

  const [age, setAge] = useState('');
  // 🔥 기본값: 일단 빈 값 → 이후 백엔드에서 덮어쓰기됨
  const [city, setCity] = useState('서울특별시');
  const [district, setDistrict] = useState('전체');

  const [type, setType] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [major, setMajor] = useState('');
  const [job, setJob] = useState('');
  const [school, setSchool] = useState('');
  const [sbiz, setSbiz] = useState('');
  const [interest, setInterest] = useState([]);

  const [earnMin, setEarnMin] = useState('');
  const [earnMax, setEarnMax] = useState('');
  const [isIncomeNA, setIsIncomeNA] = useState(false);

  const handleCityChange = newCity => {
    setCity(newCity);

    setDistrict(REGION_DATA[newCity][0]);
  };

  useEffect(() => {
    if (isIncomeNA) {
      setEarnMin('');
      setEarnMax('');
    }
  }, [isIncomeNA]);

  /* ---------------------------------------------------------
      🔥 1. 백엔드에서 기존 사용자 정보 가져오기
  --------------------------------------------------------- */
  useEffect(() => {
    const fetchProfile = async () => {
      // const jwtToken = localStorage.getItem('jwtToken');
      // if (!jwtToken) return;

      if (!isAuthenticated) return;
      try {
        const response = await fetch(API_PROFILE_DATA_URL, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${jwtToken}`,
          },
        });

        if (!response.ok) return;

        const data = await response.json();
        console.log('📌 불러온 사용자 정보:', data);

        setAge(data.age);
        const [savedCity, savedDistrict] = (data.region || '서울특별시 전체').split(' ');
        setCity(savedCity);
        setDistrict(savedDistrict || '전체');

        setType(data.type || '');
        setMaritalStatus(data.maritalStatus || '');
        setMajor(data.major || '');
        setJob(data.job || '');
        setSchool(data.school || '');
        setSbiz(data.sbiz || '');
        setInterest(data.interest ? data.interest.split(',') : []);

        setEarnMin(data.earnMin || '');
        setEarnMax(data.earnMax || '');
        setIsIncomeNA(data.earnYN === '해당없음');
      } catch (err) {
        console.error('❌ 프로필 조회 오류:', err);
      }
    };

    fetchProfile();
  }, [isAuthenticated, jwtToken]);

  /* 관심 분야 toggle */
  const toggleInterest = opt => {
    setInterest(prev => (prev.includes(opt) ? prev.filter(v => v !== opt) : [...prev, opt]));
  };
  const isInterestSelected = interest.length > 0;
  const isIncomeValid = isIncomeNA || (earnMin.trim() !== '' && earnMax.trim() !== '');
  const isButtonValid = isInterestSelected && isIncomeValid;
  /* ---------------------------------------------------------
      🔥 2. 저장하기
  --------------------------------------------------------- */
  const handleSave = async () => {
    //const jwtToken = localStorage.getItem('jwtToken');
    if (!isAuthenticated) {
      alert('로그인이 필요합니다.');
      return;
    }

    const regionValue = district === '전체' ? city : `${city} ${district}`;
    const payload = {
      age: age,
      region: regionValue,
      type,
      maritalStatus,
      major,
      job,
      school,
      sbiz,
      interest: interest.join(','),
      // earnYN: isIncomeNA ? 'N' : 'Y',
      earnYN: isIncomeNA ? '해당없음' : '연소득',

      earnMin,
      earnMax,
    };

    try {
      const response = await fetch(API_PROFILE_SAVE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
        body: JSON.stringify(payload),
      });
      console.log('[SAVE] status:', response.status);
      const text = await response.text();
      console.log('[SAVE] response body:', text);

      if (!response.ok) {
        alert('저장 중 오류가 발생했습니다.');
        return;
      }

      setToastMessage(
        '정보가 수정되었어요!\n잠시후 메인페이지로 이동합니다\n새로운 맞춤 복지를 확인해보세요!'
      );
      setToastVisible(true);

      // Zustand 업데이트
      updateUser(payload);
      updateIncome({
        earnYN: payload.earnYN,
        earnMin,
        earnMax,
      });

      // 1.5초 뒤 홈 이동
      setTimeout(() => {
        window.location.href = '/';
      }, 5000);
    } catch (err) {
      console.error('저장 오류:', err);
      setToastMessage('저장에 실패했어요. 다시 시도해주세요.');
      setToastVisible(true);
    }
  };

  return (
    <PageWrapper>
      {/* REGION */}
      <Section>
        <SectionTitle>거주지역</SectionTitle>

        <Label>시/도</Label>
        <DropdownUnder
          options={Object.keys(REGION_DATA)}
          value={city}
          onChange={handleCityChange}
          width='100%'
          style={{ textAlign: 'left' }}
        />

        <Label>시/군/구</Label>
        <DropdownUnder
          options={REGION_DATA[city]}
          value={district}
          onChange={setDistrict}
          width='100%'
          style={{ textAlign: 'left' }}
        />
      </Section>

      {/* TYPE, MARRY, MAJOR, JOB ... 동일 */}
      <Section>
        <SectionTitle>청년 유형</SectionTitle>
        <OptionContainer>
          {TYPE_OPTIONS.map(option => (
            <OptionButton
              key={option}
              type={type === option ? 'primary' : 'default'}
              onClick={() => setType(option)}
            >
              {option}
            </OptionButton>
          ))}
        </OptionContainer>
      </Section>

      <Section>
        <SectionTitle>결혼 상태</SectionTitle>
        <OptionContainer>
          {MARRY_OPTIONS.map(option => (
            <OptionButton
              key={option}
              type={maritalStatus === option ? 'primary' : 'default'}
              onClick={() => setMaritalStatus(option)}
            >
              {option}
            </OptionButton>
          ))}
        </OptionContainer>
      </Section>

      <Section>
        <SectionTitle>전공</SectionTitle>
        <OptionContainer>
          {MAJOR_OPTIONS.map(option => (
            <OptionButton
              key={option}
              type={major === option ? 'primary' : 'default'}
              onClick={() => setMajor(option)}
            >
              {option}
            </OptionButton>
          ))}
        </OptionContainer>
      </Section>

      <Section>
        <SectionTitle>취업</SectionTitle>
        <OptionContainer>
          {JOB_OPTIONS.map(option => (
            <OptionButton
              key={option}
              type={job === option ? 'primary' : 'default'}
              onClick={() => setJob(option)}
            >
              {option}
            </OptionButton>
          ))}
        </OptionContainer>
      </Section>

      <Section>
        <SectionTitle>학력</SectionTitle>
        <OptionContainer>
          {SCHOOL_OPTIONS.map(option => (
            <OptionButton
              key={option}
              type={school === option ? 'primary' : 'default'}
              onClick={() => setSchool(option)}
            >
              {option}
            </OptionButton>
          ))}
        </OptionContainer>
      </Section>

      <Section>
        <SectionTitle>특화 요건</SectionTitle>
        <OptionContainer>
          {SBIZ_OPTIONS.map(option => (
            <OptionButton
              key={option}
              type={sbiz === option ? 'primary' : 'default'}
              onClick={() => setSbiz(option)}
            >
              {option}
            </OptionButton>
          ))}
        </OptionContainer>
      </Section>

      {/* 연소득 */}
      <Section>
        <SectionTitle>연소득</SectionTitle>
        <IncomeInputContainer>
          <IncomeInput
            type='text'
            value={earnMin}
            onChange={e => setEarnMin(e.target.value)}
            disabled={isIncomeNA}
          />
          <IncomeSuffix>만원 이상</IncomeSuffix>

          <IncomeInput
            type='text'
            value={earnMax}
            onChange={e => setEarnMax(e.target.value)}
            disabled={isIncomeNA}
          />
          <IncomeSuffix>만원 미만</IncomeSuffix>
        </IncomeInputContainer>

        <EarnButton>
          <OptionButton
            type={isIncomeNA ? 'primary' : 'default'}
            onClick={() => setIsIncomeNA(!isIncomeNA)}
          >
            해당없음
          </OptionButton>
        </EarnButton>
      </Section>

      {/* 관심 분야 */}
      <Section>
        <SectionTitle>관심 분야</SectionTitle>
        <OptionContainer>
          {INTEREST_OPTIONS.map(option => (
            <OptionButton
              key={option}
              type={interest.includes(option) ? 'primary' : 'default'}
              onClick={() => toggleInterest(option)}
            >
              {option}
            </OptionButton>
          ))}
        </OptionContainer>
      </Section>
      <DetailWrapper>
        <Bottom>
          <CommonButton
            type='primary'
            size='large'
            block
            onClick={handleSave}
            disabled={!isButtonValid}
          >
            수정하기
          </CommonButton>
        </Bottom>
      </DetailWrapper>
      <Toast
        isVisible={toastVisible}
        setIsVisible={setToastVisible}
        message={toastMessage}
        icon={CheckIcon}
      />
    </PageWrapper>
  );
};

export default MyPageInfo;

const PageWrapper = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  box-sizing: border-box;
  margin-top: 70px;
  padding: 16px;
  overflow:;
`;

const Section = styled.div`
  margin-bottom: 32px;
  padding: 18px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #333;
  border-bottom: 2px solid #ddd;
  padding-bottom: 8px;
  margin-top: 5px;
`;

const Label = styled.div`
  margin: 6px 0;
  font-size: var(--font-size-14);
  color: #666;
  margin-bottom: 10px;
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
  display: flex;
  align-items: center;
  justify-content: center;
`;

const EarnButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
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
  font-size: 14px;
  color: #555;
`;

const IncomeInput = styled.input`
  width: 70px;
  height: 36px;
  text-align: right;
  padding: 0 5px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;

  &:disabled {
    background-color: #f7f7f7;
    color: #aaa;
  }
`;

const NAButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 10px;
`;

const SubText = styled.p`
  font-size: 13px;
  color: #666;
  margin-top: 8px;
  text-align: center;
`;

const DetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  gap: 15px;
  justify-content: center;
  align-items: center;
  margin-top: 70px;
`;

const Bottom = styled.div`
  width: 100%;
  max-width: 480px;
  height: 74px;
  display: flex;
  padding: 0 12px;
  z-index: 2000;
  justify-content: space-around;
  align-items: center;
  border-top: 1px solid var(--color-border-primary);
  background-color: var(--color-bg-primary);
  position: fixed;
  bottom: 0;
  justify-content: center;
  align-items: center;
`;
