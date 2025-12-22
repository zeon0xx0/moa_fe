export const getFieldTagType = field => {
  if (!field) return 'gray';
  if (field.includes('일자리')) return 'sky';
  if (field.includes('복지') || field.includes('복지문화')) return 'pink';
  if (field.includes('주거')) return 'green';
  if (field.includes('참여')) return 'yellow';
  if (field.includes('교육')) return 'purple';
  return 'gray';
};

export const formatLabel = list => {
  if (!list || list.length === 0) return null;
  if (list.length === 1) return list[0];
  return `${list[0]} 외 ${list.length - 1}개`;
};

export const formatRegionLabel = region => {
  const regions = Array.isArray(region) ? region : region?.split(',').map(r => r.trim());

  if (!regions || regions.length === 0) return '';
  return regions.length > 1 ? `${regions[0]} 외 ${regions.length - 1}개` : regions[0];
};

export const getOneLineDescription = policy =>
  policy?.detail?.plcyExplnCn?.split('\n')[0] || policy?.plcyExplnCn?.split('\n')[0] || '설명 없음';
