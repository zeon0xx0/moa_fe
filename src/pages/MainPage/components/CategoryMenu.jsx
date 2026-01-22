import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

import JobIcon from '../../../assets/ic-job.svg';
import CultureIcon from '../../../assets/ic-culture.svg';
import HousingIcon from '../../../assets/ic-housing.svg';
import RightIcon from '../../../assets/ic-right.svg';
import TeachIcon from '../../../assets/ic-teach.svg';

const CATEGORY_LIST = [
  { label: '일자리', field: '일자리', icon: JobIcon },
  { label: '복지문화', field: '복지문화', icon: CultureIcon },
  { label: '주거', field: '주거', icon: HousingIcon },
  { label: '참여권리', field: '참여권리', icon: RightIcon },
  { label: '교육', field: '교육', icon: TeachIcon },
];

const CategoryMenu = () => {
  const navigate = useNavigate();

  const handleClick = field => {
    navigate('/allwelfare', {
      state: { field },
    });
  };

  return (
    <CategoryWrapper>
      {CATEGORY_LIST.map(({ label, field, icon }) => (
        <CategoryItem key={field} onClick={() => handleClick(field)}>
          <img src={icon} alt={`${label} 아이콘`} />
          <span>{label}</span>
        </CategoryItem>
      ))}
    </CategoryWrapper>
  );
};

export default CategoryMenu;

const CategoryWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  align-items: center;
  justify-content: center;
`;

const CategoryItem = styled.div`
  text-align: center;
  padding: 10px;
  cursor: pointer;

  img {
    width: 25px;
    height: 25px;
  }
  span {
    display: block;
    margin-top: 12px;
    font-size: var(--font-size-14);
  }
`;
