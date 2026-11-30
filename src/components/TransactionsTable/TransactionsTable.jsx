import styles from './TransactionsTable.module.scss';

export const TransactionsTable = () => {
  const mockData = [
    { id: 1, desc: 'Пятерочка', cat: 'Еда', date: '03.07.2024', sum: '3 500 ₽' },
    { id: 2, desc: 'Яндекс Такси', cat: 'Транспорт', date: '03.07.2024', sum: '730 ₽' },
    { id: 3, desc: 'Аптека Вита', cat: 'Другое', date: '03.07.2024', sum: '1 200 ₽' },
  ];

  return (
    <div className={styles.tableWrapper}>
      <h2 className={styles.title}>Таблица расходов</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Описание</th>
            <th className={styles.th}>Категория</th>
            <th className={styles.th}>Дата</th>
            <th className={styles.th}>Сумма</th>
            <th className={styles.th}></th>
          </tr>
        </thead>
        <tbody>
          {mockData.map((item) => (
            <tr key={item.id}>
              <td className={styles.td}>{item.desc}</td>
              <td className={`${styles.td} ${styles.category}`}>{item.cat}</td>
              <td className={`${styles.td} ${styles.category}`}>{item.date}</td>
              <td className={styles.td}>{item.sum}</td>
              <td className={styles.td}>
                <button className={styles.deleteBtn} onClick={() => console.log('Delete', item.id)}>🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};