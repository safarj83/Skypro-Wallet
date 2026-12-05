import { formatAmount } from '../../utils/transactions';
import styles from './PeriodSummary.module.scss';

export const PeriodSummary = ({ total, averagePerDay, averagePerMonth }) => {
  const cards = [
    { label: 'Общий расход', value: formatAmount(total) },
    { label: 'Средняя трата в день', value: formatAmount(Math.round(averagePerDay)) },
    {
      label: 'Средняя трата за месяц',
      value: formatAmount(Math.round(averagePerMonth)),
    },
  ];

  return (
    <div className={styles.summary}>
      {cards.map((card) => (
        <div key={card.label} className={styles.card}>
          <span className={styles.label}>{card.label}</span>
          <strong className={styles.value}>{card.value}</strong>
        </div>
      ))}
    </div>
  );
};
