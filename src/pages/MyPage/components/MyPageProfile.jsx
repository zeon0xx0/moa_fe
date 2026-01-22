import React, { useCallback, useEffect, useState } from 'react';
import ProfileImg from '../../../assets/ic-cat.svg';
import UploadIcon from '../../../assets/ic-arrow-up.svg';
import styled from 'styled-components';
import { Modal as AntModal } from 'antd';
import { useAuthStore } from '../../../store/authStore';
import { getMyProfileDetail, uploadMyProfileImage } from '../../../apis/profileApi';

const MyPageProfile = () => {
  const { isAuthenticated } = useAuthStore();
  const [email, setEmail] = useState('');
  const [image, setImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchProfile = useCallback(async () => {
    if (!isAuthenticated) return;

    try {
      const data = await getMyProfileDetail();
      setEmail(data.email || '이메일 없음');
      setImage(data.profileImage || null);
    } catch (error) {
      console.error('❌ 프로필 조회 오류:', error);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleFileChange = async e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result;
      setImage(base64);
      await uploadMyProfileImage(base64);
      fetchProfile(); // ✅ 정상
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
  object-fit: cover;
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
