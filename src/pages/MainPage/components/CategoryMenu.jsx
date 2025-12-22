import React from 'react';
import JobIcon from '../../../assets/ic-job.svg';
import CultureIcon from '../../../assets/ic-culture.svg';
import HousingIcon from '../../../assets/ic-housing.svg';
import RightIcon from '../../../assets/ic-right.svg';
import TeachIcon from '../../../assets/ic-teach.svg';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const CategoryMenu = () => {
  const navigate = useNavigate();

  return (
    <CategoryWrapper>
      <CategoryItem
        onClick={() =>
          navigate('/allwelfare', {
            state: { feild: '일자리' },
          })
        }
      >
        <img src={JobIcon} alt='검색 아이콘' />
        <span>일자리</span>
      </CategoryItem>

      <CategoryItem
        onClick={() =>
          navigate('/allwelfare', {
            state: { feild: '복지문화' },
          })
        }
      >
        <img src={CultureIcon} alt='검색 아이콘' />
        <span>복지문화</span>
      </CategoryItem>

      <CategoryItem
        onClick={() =>
          navigate('/allwelfare', {
            state: { feild: '주거' },
          })
        }
      >
        <img src={HousingIcon} alt='검색 아이콘' />
        <span>주거</span>
      </CategoryItem>

      <CategoryItem
        onClick={() =>
          navigate('/allwelfare', {
            state: { feild: '참여권리' },
          })
        }
      >
        <img src={RightIcon} alt='검색 아이콘' />
        <span>참여권리</span>
      </CategoryItem>

      <CategoryItem
        onClick={() =>
          navigate('/allwelfare', {
            state: { feild: '교육' },
          })
        }
      >
        <img src={TeachIcon} alt='검색 아이콘' />
        <span>교육</span>
      </CategoryItem>
    </CategoryWrapper>
  );
};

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

export default CategoryMenu;
