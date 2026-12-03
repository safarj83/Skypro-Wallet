import styles from './Chart.module.scss';

export const Chart = () => {
  const bars = [
    { height: '80%', color: '#C09CFF', label: 'Еда', value: '3 590 ₽' },
    { height: '40%', color: '#FFB84D', label: 'Транспорт', value: '1 835 ₽' },
    { height: '10%', color: '#9B8EFF', label: 'Жилье', value: '0 ₽' },
    { height: '25%', color: '#8FD3FF', label: 'Развлечения', value: '1 250 ₽' },
    { height: '15%', color: '#A4E58F', label: 'Образование', value: '600 ₽' },
    { height: '60%', color: '#FFA7A7', label: 'Другое', value: '2 306 ₽' },
  ];

  return (
    <div className={styles.chartWrapper}>
      <div className={styles.totalSum}>9 581 ₽</div>
      <div className={styles.subTitle}>Расходы за 10 июля 2024</div>
      
      <div className={styles.chartArea}>
        {bars.map((bar, index) => (
          <div key={index} className={styles.barColumn}>
            <span className={styles.barValue}>{bar.value}</span>
            <div 
              className={styles.bar} 
              style={{ height: bar.height, backgroundColor: bar.color }}
            ></div>
            <span className={styles.barLabel}>{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};