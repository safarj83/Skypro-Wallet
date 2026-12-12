export const CATEGORIES = [
  {
    value: 'food',
    label: 'Еда',
    icon: '/images/food.svg',
    emoji: '🍔',
    color: '#C09CFF',
  },
  {
    value: 'transport',
    label: 'Транспорт',
    icon: '/images/transport.svg',
    emoji: '🚕',
    color: '#FFB84D',
  },
  {
    value: 'housing',
    label: 'Жильё',
    icon: '/images/housing.svg',
    emoji: '🏠',
    color: '#9B8EFF',
  },
  {
    value: 'joy',
    label: 'Развлечения',
    icon: '/images/joy.svg',
    emoji: '🎉',
    color: '#8FD3FF',
  },
  {
    value: 'education',
    label: 'Образование',
    icon: '/images/education.svg',
    emoji: '📚',
    color: '#A4E58F',
  },
  {
    value: 'others',
    label: 'Другое',
    icon: '/images/others.svg',
    emoji: '📦',
    color: '#FFA7A7',
  },
];

const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.value, category])
);

const FALLBACK_CATEGORY = { icon: '', emoji: '📦', color: '#CCCCCC' };

export const getCategory = (value) =>
  CATEGORY_MAP[value] ?? { ...FALLBACK_CATEGORY, value, label: value };
