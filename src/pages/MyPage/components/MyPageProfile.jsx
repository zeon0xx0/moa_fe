// // 백엔드 구현 후 다시 작업할 것
// import React, { useEffect, useState } from 'react';
// import ProfileImg from '../../../assets/ic-cat.svg';
// import UploadIcon from '../../../assets/ic-arrow-up.svg';
// import styled from 'styled-components';
// import { Modal as AntModal } from 'antd';

// const API_PROFILE_DETAIL_URL = 'http://localhost:8080/api/v1/profile/detail';
// const API_PROFILE_IMAGE_URL = 'http://localhost:8080/api/v1/profile/image';

// const MyPageProfile = () => {
//   const [email, setEmail] = useState('');
//   const [image, setImage] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   // 🔥 프로필 조회 함수 분리
//   const fetchProfile = async () => {
//     const jwtToken = localStorage.getItem('jwtToken');
//     if (!jwtToken) return;

//     try {
//       const response = await fetch(API_PROFILE_DETAIL_URL, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${jwtToken}`,
//         },
//       });

//       if (!response.ok) {
//         console.error('프로필 요청 실패:', response.status);
//         return;
//       }

//       const data = await response.json();
//       console.log('📌 /detail 응답 데이터:', data);

//       setEmail(data.email || '이메일 없음');
//       setImage(data.profileImage || null);
//     } catch (error) {
//       console.error('❌ 프로필 조회 오류:', error);
//     }
//   };

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const uploadProfileImage = async base64Image => {
//     const jwtToken = localStorage.getItem('jwtToken');
//     if (!jwtToken) return;

//     try {
//       const response = await fetch(API_PROFILE_IMAGE_URL, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${jwtToken}`,
//         },
//         body: JSON.stringify({
//           profileImage: base64Image,
//         }),
//       });
//       if (!response.ok) {
//         console.error('프로필 이미지 업로드 실패: ', response.status);
//         return;
//       }
//       console.log('프로필 이미지 업로드 성공');
//     } catch (error) {
//       console.error('업로드 중 오류: ', error);
//     }
//   };

//   const handleFileChange = async e => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onloadend = async () => {
//       const base64 = reader.result;
//       setImage(base64);
//       await uploadProfileImage(base64);
//       fetchProfile();
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleImageClick = () => {
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//   };

//   return (
//     <ProfileCard>
//       <ProfileSection>
//         <ProfileImage src={image || ProfileImg} alt='프로필 사진' onClick={handleImageClick} />
//         <UploadButton>
//           <label htmlFor='profile-upload'>
//             <img src={UploadIcon} alt='업로드' />
//           </label>
//           <input
//             type='file'
//             id='profile-upload'
//             accept='image/*'
//             style={{ display: 'none' }}
//             onChange={handleFileChange}
//           />
//         </UploadButton>
//       </ProfileSection>

//       <ProfileInfo>
//         <Email>{email}</Email>
//       </ProfileInfo>

//       <AntModal open={isModalOpen} onCancel={closeModal} footer={null} width='auto' centered>
//         <ModalImage src={image || ProfileImg} alt='프로필 사진 확대' />
//       </AntModal>
//     </ProfileCard>
//   );
// };

// export default MyPageProfile;

// const ProfileCard = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   width: 100%;
// `;

// const ProfileSection = styled.div`
//   position: relative;
//   margin-bottom: 13px;
//   cursor: pointer;
// `;

// const ProfileImage = styled.img`
//   width: 130px;
//   height: 130px;
//   border-radius: 50%;
//   object-fit: contain;
//   background-color: var(--color-bg-secondary);
// `;

// const UploadButton = styled.div`
//   position: absolute;
//   bottom: 2px;
//   right: 2px;
//   width: 28px;
//   height: 28px;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   cursor: pointer;
//   background-color: var(--color-icon-primary);

//   img {
//     width: 19px;
//     height: 19px;
//   }
// `;

// const ProfileInfo = styled.div`
//   text-align: center;
//   margin-top: 10px;
// `;

// const Email = styled.div`
//   font-size: var(--font-size-14);
//   color: var(--color-text-default);
// `;

// const ModalImage = styled.img`
//   width: 100%;
//   height: auto;
//   border-radius: 10px;
// `;


//zustand로 변경
// 백엔드 구현 후 다시 작업할 것
import React, { useEffect, useState } from 'react';
import ProfileImg from '../../../assets/ic-cat.svg';
import UploadIcon from '../../../assets/ic-arrow-up.svg';
import styled from 'styled-components';
import { Modal as AntModal } from 'antd';
import { useAuthStore } from '../../../store/authStore';

const API_PROFILE_DETAIL_URL = 'http://localhost:8080/api/v1/profile/detail';
const API_PROFILE_IMAGE_URL = 'http://localhost:8080/api/v1/profile/image';

const MyPageProfile = () => {
  const { jwtToken, isAuthenticated } = useAuthStore();
  const [email, setEmail] = useState('');
  const [image, setImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const auth = useAuthStore.getState();
  console.log('[DEBUG authStore]', auth);
  // 🔥 프로필 조회 함수 분리
  const fetchProfile = async () => {
    if (!isAuthenticated) return;

    try {
      const response = await fetch(API_PROFILE_DETAIL_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
      });

      if (!response.ok) {
        console.error('프로필 요청 실패:', response.status);
        return;
      }

      const data = await response.json();
      console.log('📌 /detail 응답 데이터:', data);

      setEmail(data.email || '이메일 없음');
      setImage(data.profileImage || null);
    } catch (error) {
      console.error('❌ 프로필 조회 오류:', error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const uploadProfileImage = async base64Image => {
    const jwtToken = localStorage.getItem('jwtToken');
    if (!jwtToken) return;

    try {
      const response = await fetch(API_PROFILE_IMAGE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
        body: JSON.stringify({
          profileImage: base64Image,
        }),
      });
      if (!response.ok) {
        console.error('프로필 이미지 업로드 실패: ', response.status);
        return;
      }
      console.log('프로필 이미지 업로드 성공');
    } catch (error) {
      console.error('업로드 중 오류: ', error);
    }
  };

  const handleFileChange = async e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result;
      setImage(base64);
      await uploadProfileImage(base64);
      fetchProfile();
    };
    reader.readAsDataURL(file);
  };

  const handleImageClick = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <ProfileCard>
      <ProfileSection>
        <ProfileImage src={image || ProfileImg} alt='프로필 사진' onClick={handleImageClick} />
        <UploadButton>
          <label htmlFor='profile-upload'>
            <img src={UploadIcon} alt='업로드' />
          </label>
          <input
            type='file'
            id='profile-upload'
            accept='image/*'
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </UploadButton>
      </ProfileSection>

      <ProfileInfo>
        <Email>{email}</Email>
      </ProfileInfo>

      <AntModal open={isModalOpen} onCancel={closeModal} footer={null} width='auto' centered>
        <ModalImage src={image || ProfileImg} alt='프로필 사진 확대' />
      </AntModal>
    </ProfileCard>
  );
};

export default MyPageProfile;

const ProfileCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const ProfileSection = styled.div`
  position: relative;
  margin-bottom: 13px;
  cursor: pointer;
`;

const ProfileImage = styled.img`
  width: 130px;
  height: 130px;
  border-radius: 50%;
  object-fit: contain;
  background-color: var(--color-bg-secondary);
`;

const UploadButton = styled.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: var(--color-icon-primary);

  img {
    width: 19px;
    height: 19px;
  }
`;

const ProfileInfo = styled.div`
  text-align: center;
  margin-top: 10px;
`;

const Email = styled.div`
  font-size: var(--font-size-14);
  color: var(--color-text-default);
`;

const ModalImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 10px;
`;
