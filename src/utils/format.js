export const calculateDDay = aplyYmd => {
  if (!aplyYmd || aplyYmd.trim() === '') return '상시';

  const endDateStr = aplyYmd.split('~')[1]?.trim();
  if (!endDateStr) return '상시';

  const year = endDateStr.slice(0, 4);
  const month = endDateStr.slice(4, 6);
  const day = endDateStr.slice(6, 8);

  if (!year || !month || !day) return '상시';

  const endDate = new Date(`${year}-${month}-${day}`);
  const today = new Date();

  endDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diff = Math.floor((endDate - today) / (1000 * 60 * 60 * 24));

  if (diff < 0) return '마감';
  if (diff === 0) return 'D-DAY';

  return `D-${diff}`;
};
