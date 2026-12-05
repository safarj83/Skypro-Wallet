import { CATEGORIES } from '../constants/categories';
import { formatDate } from './transactions';

const CATEGORY_COLORS = {
  food: '#C09CFF',
  transport: '#FFB84D',
  housing: '#9B8EFF',
  joy: '#8FD3FF',
  education: '#A4E58F',
  others: '#FFA7A7',
};

const pad = (value) => String(value).padStart(2, '0');

export const toIsoDate = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const getStartOfWeek = (date) => {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = start.getDay();
  const diff = day === 0 ? -6 : 1 - day;

  start.setDate(start.getDate() + diff);

  return start;
};

export const getPresetRange = (preset, baseDate = new Date()) => {
  const base = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate()
  );

  if (preset === 'month') {
    const from = new Date(base.getFullYear(), base.getMonth(), 1);
    const to = new Date(base.getFullYear(), base.getMonth() + 1, 0);

    return { from: toIsoDate(from), to: toIsoDate(to) };
  }

  if (preset === 'year') {
    return {
      from: toIsoDate(new Date(base.getFullYear(), 0, 1)),
      to: toIsoDate(new Date(base.getFullYear(), 11, 31)),
    };
  }

  const from = getStartOfWeek(base);
  const to = new Date(from);

  to.setDate(from.getDate() + 6);

  return { from: toIsoDate(from), to: toIsoDate(to) };
};

export const getRangeError = (from, to) => {
  if (!from || !to) {
    return 'Укажите обе даты периода';
  }

  if (from > to) {
    return 'Дата «от» не может быть позже даты «до»';
  }

  return '';
};

export const getDaysInPeriod = (from, to) => {
  if (!from || !to) {
    return 0;
  }

  const start = Date.parse(`${from}T00:00:00Z`);
  const end = Date.parse(`${to}T00:00:00Z`);

  if (Number.isNaN(start) || Number.isNaN(end) || end < start) {
    return 0;
  }

  return Math.floor((end - start) / 86400000) + 1;
};

export const getMonthsInPeriod = (from, to) => {
  if (!from || !to) {
    return 0;
  }

  const [fromYear, fromMonth] = from.split('-').map(Number);
  const [toYear, toMonth] = to.split('-').map(Number);

  if (!fromYear || !fromMonth || !toYear || !toMonth) {
    return 0;
  }

  return (toYear - fromYear) * 12 + (toMonth - fromMonth) + 1;
};

const getTransactionSum = (transaction) => {
  const value = Number(transaction.sum);

  return Number.isFinite(value) ? value : 0;
};

export const getPeriodSummary = (transactions, from, to) => {
  const total = transactions.reduce(
    (sum, transaction) => sum + getTransactionSum(transaction),
    0
  );
  const days = getDaysInPeriod(from, to);
  const months = getMonthsInPeriod(from, to);

  return {
    total,
    averagePerDay: days > 0 ? total / days : 0,
    averagePerMonth: months > 0 ? total / months : 0,
  };
};

export const getCategoryBreakdown = (transactions) => {
  const sums = new Map(CATEGORIES.map((category) => [category.value, 0]));

  transactions.forEach((transaction) => {
    const value = sums.has(transaction.category)
      ? transaction.category
      : 'others';

    sums.set(value, sums.get(value) + getTransactionSum(transaction));
  });

  const total = [...sums.values()].reduce((sum, value) => sum + value, 0);

  return CATEGORIES.map((category) => {
    const sum = sums.get(category.value);

    return {
      ...category,
      sum,
      percent: total > 0 ? (sum / total) * 100 : 0,
      color: CATEGORY_COLORS[category.value],
    };
  });
};

export const getPeriodLabel = (from, to) => {
  if (!from || !to) {
    return '';
  }

  return `${formatDate(from)} — ${formatDate(to)}`;
};
