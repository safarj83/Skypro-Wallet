import styles from './TransactionsTable.module.scss';

export const TransactionsTable = () => {
  const mockData = [
    { id: 1, desc: 'Пятерочка', cat: 'Еда', date: '03.07.2024', sum: '3 500 ₽' },
    { id: 2, desc: 'Яндекс Такси', cat: 'Транспорт', date: '03.07.2024', sum: '730 ₽' },
    { id: 3, desc: 'Аптека Вита', cat: 'Другое', date: '03.07.2024', sum: '1 200 ₽' },
    { id: 4, desc: 'Бургер Кинг', cat: 'Еда', date: '03.07.2024', sum: '950 ₽' },
    { id: 5, desc: 'Деливери', cat: 'Еда', date: '02.07.2024', sum: '1 320 ₽' },
    { id: 6, desc: 'Кофейня №1', cat: 'Еда', date: '02.07.2024', sum: '400 ₽' },
    { id: 7, desc: 'Вильярд', cat: 'Развлечения', date: '29.06.2024', sum: '600 ₽' },
    { id: 8, desc: 'Перекресток', cat: 'Еда', date: '29.06.2024', sum: '2 360 ₽' },
    { id: 9, desc: 'Лукойл', cat: 'Транспорт', date: '29.06.2024', sum: '1 000 ₽' },
    { id: 10, desc: 'Летуаль', cat: 'Другое', date: '29.06.2024', sum: '4 300 ₽' },
    { id: 11, desc: 'Яндекс Такси', cat: 'Транспорт', date: '28.06.2024', sum: '320 ₽' },
    { id: 12, desc: 'Перекресток', cat: 'Еда', date: '28.06.2024', sum: '1 360 ₽' },
    { id: 13, desc: 'Деливери', cat: 'Еда', date: '28.06.2024', sum: '2 320 ₽' },
    { id: 14, desc: 'Вкусвилл', cat: 'Еда', date: '27.06.2024', sum: '1 220 ₽' },
    { id: 15, desc: 'Кофейня №1', cat: 'Еда', date: '27.06.2024', sum: '920 ₽' },
  ];

  return (
    <div className={styles.tableWrapper}>
      <h2 className={styles.title}>Таблица расходов</h2>
      
      <div className={styles.tableScrollArea}>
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
                <td className={`${styles.td} ${styles.grayText}`}>{item.cat}</td>
                <td className={`${styles.td} ${styles.grayText}`}>{item.date}</td>
                <td className={styles.td}>{item.sum}</td>
                <td className={styles.td}>
                  <button className={styles.deleteBtn} onClick={() => console.log('Delete', item.id)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};