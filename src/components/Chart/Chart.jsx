import styles from './Chart.module.scss';
import { CATEGORIES } from '../../constants/categories';

export const Chart = ({ transactions = [], startDate, endDate }) => {
  const categoryColors = {
    food: '#C09CFF',
    transport: '#FFB84D',
    housing: '#9B8EFF',
    joy: '#8FD3FF',
    education: '#A4E58F',
    others: '#FFA7A7',
  };

  const amountsByCategory = CATEGORIES.map((cat) => {
    const total = transactions
      .filter((t) => t.category === cat.value)
      .reduce((sum, t) => sum + Number(t.sum || 0), 0);
      
    return {
      label: cat.label,
      value: total,
      color: categoryColors[cat.value] || '#ccc',
    };
  });

  const totalSum = amountsByCategory.reduce((sum, item) => sum + item.value, 0);
  const maxAmount = Math.max(...amountsByCategory.map((item) => item.value), 1);

  const formatDateStr = (dateStr) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}.${month}.${year}`;
  };

  return (
    <div className={styles.chartWrapper}>
      <div className={styles.totalSum}>{totalSum.toLocaleString('ru-RU')} ₽</div>
      <div className={styles.subTitle}>
        {startDate && endDate
          ? `Расходы за период ${formatDateStr(startDate)} — ${formatDateStr(endDate)}`
          : 'Выберите период на календаре'}
      </div>

      <div className={styles.chartArea}>
        {amountsByCategory.map((bar) => {
          const heightPercent = totalSum === 0 ? 0 : Math.round((bar.value / maxAmount) * 100);

          return (
            <div key={bar.label} className={styles.barColumn}>
              <span className={styles.barValue}>
                {bar.value > 0 ? `${bar.value.toLocaleString('ru-RU')} ₽` : '0 ₽'}
              </span>
              <div
                className={styles.bar}
                style={{ height: `${heightPercent}%`, backgroundColor: bar.color }}
              ></div>
              <span className={styles.barLabel}>{bar.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};