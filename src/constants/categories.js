export const CATEGORIES = [
  { value: 'food', label: 'Еда', icon: '/images/food.svg', emoji: '🍔' },
  {
    value: 'transport',
    label: 'Транспорт',
    icon: '/images/transport.svg',
    emoji: '🚕',
  },
  { value: 'housing', label: 'Жильё', icon: '/images/housing.svg', emoji: '🏠' },
  { value: 'joy', label: 'Развлечения', icon: '/images/joy.svg', emoji: '🎉' },
  {
    value: 'education',
    label: 'Образование',
    icon: '/images/education.svg',
    emoji: '📚',
  },
  { value: 'others', label: 'Другое', icon: '/images/others.svg', emoji: '📦' },
];

const CATEGORY_MAP = CATEGORIES.reduce((acc, category) => {
  acc[category.value] = category;
  return acc;
}, {});

export const getCategory = (value) =>
  CATEGORY_MAP[value] ?? { value, label: value, icon: '', emoji: '📦' };
