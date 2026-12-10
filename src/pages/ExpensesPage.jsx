import { useEffect, useState } from 'react';
import { Header } from '../components/Header/Header';
import { TransactionsTable } from '../components/TransactionsTable/TransactionsTable';
import { AddExpenseForm } from '../components/AddExpenseForm/AddExpenseForm';
import {
  addTransaction,
  deleteTransaction,
  getTransactions,
} from '../api/transactions';
import { extractTransactions } from '../utils/transactions';
import styles from './ExpensesPage.module.scss';

export const ExpensesPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    const loadTransactions = async () => {
      try {
        const data = await getTransactions();

        if (isActive) {
          setTransactions(extractTransactions(data));
        }
      } catch (err) {
        if (isActive && err.code !== 'session_expired') {
          setError(err.message || 'Не удалось загрузить расходы');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    loadTransactions();

    return () => {
      isActive = false;
    };
  }, []);

  const handleAdd = async (payload) => {
    const data = await addTransaction(payload);

    setTransactions(extractTransactions(data));
    setError('');
  };

  const handleDelete = async (id) => {
    if (!id || isDeleting) {
      return;
    }

    setIsDeleting(true);
    setError('');

    try {
      const data = await deleteTransaction(id);

      setTransactions(extractTransactions(data));
    } catch (err) {
      if (err.code === 'session_expired') {
        return;
      }

      const message = err.message || 'Не удалось удалить расход';

      try {
        const data = await getTransactions();
        setTransactions(extractTransactions(data));
      } catch (refreshError) {
        if (refreshError.code === 'session_expired') {
          return;
        }
      }

      setError(message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.mainContent}>
        <h1 className={styles.title}>Мои расходы</h1>

        <div className={styles.layout}>
          <div className={styles.tableSection}>
            <TransactionsTable
              transactions={transactions}
              isLoading={isLoading}
              isDeleting={isDeleting}
              error={error}
              onDelete={handleDelete}
            />
          </div>

          <div className={styles.formSection}>
            <AddExpenseForm onAdd={handleAdd} />
          </div>
        </div>
      </main>
    </div>
  );
};
