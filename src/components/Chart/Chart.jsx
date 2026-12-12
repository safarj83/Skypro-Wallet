import { CATEGORIES } from '../../constants/categories';
import { formatAmount, formatDate } from '../../utils/transactions';
import styles from './Chart.module.scss';

const getCategoryTotal = (transactions, category) =>
  transactions
    .filter((transaction) => transaction.category === category)
    .reduce((total, transaction) => total + (Number(transaction.sum) || 0), 0);

const shortenLabel = (label) => {
  const shortLabels = {
    'Транспорт': 'Трансп...',
    'Развлечения': 'Развлеч...',
    'Образование': 'Образо...',
  };
  return shortLabels[label] || label;
};

export const Chart = ({ transactions = [], startDate, endDate }) => {
  const categories = CATEGORIES.map((category) => ({
    label: category.label,
    value: getCategoryTotal(transactions, category.value),
    color: category.color,
  }));

  const total = categories.reduce((sum, category) => sum + category.value, 0);
  const max = Math.max(...categories.map((category) => category.value), 1);
  const periodLabel =
    startDate && endDate
      ? `Расходы за период ${formatDate(startDate)} — ${formatDate(endDate)}`
      : 'Выберите период на календаре';

  return (
    <div className={styles.chartWrapper}>
      <div className={styles.totalSum}>{formatAmount(total)}</div>
      <div className={styles.subTitle}>{periodLabel}</div>

      <div className={styles.chartArea}>
        {categories.map((category) => (
          <div key={category.label} className={styles.barColumn}>
            <span className={styles.barValue}>
              {formatAmount(category.value)}
            </span>
            <div
              className={styles.bar}
              style={{
                height: `${Math.round((category.value / max) * 100)}%`,
                backgroundColor: category.color,
              }}
            />
            <span className={styles.barLabel}>
              <span className={styles.desktopLabel}>{category.label}</span>
              <span className={styles.mobileLabel}>{shortenLabel(category.label)}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};