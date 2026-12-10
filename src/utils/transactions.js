const amountFormatter = new Intl.NumberFormat('ru-RU');

const pad = (value) => String(value).padStart(2, '0');

export const extractTransactions = (payload) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.transactions)) {
    return payload.transactions;
  }

  return [];
};

export const formatAmount = (sum) => {
  const value = Number(sum);

  if (!Number.isFinite(value)) {
    return `${sum} ₽`;
  }

  return `${amountFormatter.format(value).replace(/\s/g, ' ')} ₽`;
};

export const formatDate = (value) => {
  if (!value) {
    return '';
  }

  const text = String(value).trim();

  const isoMatch = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    return `${pad(isoMatch[3])}.${pad(isoMatch[2])}.${isoMatch[1]}`;
  }

  const monthDayYearMatch = text.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
  if (monthDayYearMatch) {
    return `${pad(monthDayYearMatch[2])}.${pad(monthDayYearMatch[1])}.${monthDayYearMatch[3]}`;
  }

  return text;
};

export const toApiDate = (isoDate) => {
  if (!isoDate) {
    return '';
  }

  const [year, month, day] = isoDate.split('-');

  return `${Number(month)}-${Number(day)}-${year}`;
};
