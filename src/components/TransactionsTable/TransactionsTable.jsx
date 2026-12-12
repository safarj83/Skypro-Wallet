import { useState } from 'react';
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
  const [selectedId, setSelectedId] = useState(null);

  const handleRowClick = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleDeleteClick = (e, id) => {
    e.stopPropagation();
    onDelete(id);
    setSelectedId(null);
  };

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
      ) : transactions.length > 0 ? (
        <div className={styles.tableScrollArea}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Описание</th>
                <th className={styles.th}>Категория</th>
                <th className={styles.th}>Дата</th>
                <th className={`${styles.th} ${styles.amountCol}`}>Сумма</th>
                <th className={`${styles.th} ${styles.deleteCol}`}></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item) => {
                const category = getCategory(item.category);
                const transactionId = item._id || item.id;
                const isSelected = selectedId === transactionId;

                return (
                  <tr
                    key={transactionId}
                    onClick={() => handleRowClick(transactionId)}
                    className={isSelected ? styles.selectedRow : ''}
                  >
                    <td className={styles.td}>{item.description}</td>
                    <td className={`${styles.td} ${styles.grayText}`}>
                      <span className={styles.category}>
                        <span className={styles.categoryIconWrapper}>
                          <CategoryIcon category={item.category} />
                        </span>
                        {category.label}
                      </span>
                    </td>
                    <td className={`${styles.td} ${styles.grayText}`}>
                      {formatDate(item.date)}
                    </td>
                    <td className={`${styles.td} ${styles.amountCol}`}>
                      {formatAmount(item.sum)}
                    </td>
                    <td className={`${styles.td} ${styles.deleteCol}`}>
                      <button
                        type="button"
                        className={styles.deleteBtn}
                        onClick={(e) => handleDeleteClick(e, transactionId)}
                        disabled={isDeleting || !transactionId}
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

          {selectedId && (
            <div className={styles.mobileDeleteWrapper}>
              <button
                type="button"
                className={styles.mobileDeleteBtn}
                onClick={() => {
                  onDelete(selectedId);
                  setSelectedId(null);
                }}
                disabled={isDeleting}
              >
                Удалить расход
              </button>
            </div>
          )}
        </div>
      ) : (
        !error && <div className={styles.stateMessage}>Расходов пока нет</div>
      )}
    </div>
  );
};