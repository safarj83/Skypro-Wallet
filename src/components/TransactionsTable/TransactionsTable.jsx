import { CategoryIcon } from '../CategoryIcon/CategoryIcon';
import { getCategory } from '../../constants/categories';
import { formatAmount, formatDate } from '../../utils/transactions';
import styles from './TransactionsTable.module.scss';

export const TransactionsTable = ({
  transactions,
  isLoading,
  isDeleting,
  error,
  onDelete,
}) => {
  const hasTransactions = transactions.length > 0;

  return (
    <div className={styles.tableWrapper}>
      <h2 className={styles.title}>Таблица расходов</h2>

      {error && (
        <div className={styles.errorMessage} role="alert">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className={styles.stateMessage}>Загрузка...</div>
      ) : hasTransactions ? (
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
              {transactions.map((item) => {
                const category = getCategory(item.category);
                const transactionId = item._id || item.id;

                return (
                  <tr key={transactionId}>
                    <td className={styles.td}>{item.description}</td>
                    <td className={`${styles.td} ${styles.grayText}`}>
                      <span className={styles.category}>
                        <CategoryIcon category={item.category} />
                        {category.label}
                      </span>
                    </td>
                    <td className={`${styles.td} ${styles.grayText}`}>
                      {formatDate(item.date)}
                    </td>
                    <td className={styles.td}>{formatAmount(item.sum)}</td>
                    <td className={styles.td}>
                      <button
                        type="button"
                        className={styles.deleteBtn}
                        onClick={() => onDelete(transactionId)}
                        disabled={isDeleting || !transactionId}
                        aria-label={`Удалить расход «${item.description}»`}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        !error && <div className={styles.stateMessage}>Расходов пока нет</div>
      )}
    </div>
  );
};
