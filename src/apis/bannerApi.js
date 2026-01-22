import api from './axiosInstance';
export const fetchTopBannersApi = async () => {
  const response = await api.get('/api/v1/youth-contents/top5');

  return response.data
    .map((item, index) => ({
      id: item.pstSn ?? index,
      img: item.atchFile,
    }))
    .filter(banner => banner.img && banner.img.startsWith('data:'));
};
