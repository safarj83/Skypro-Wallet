import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header/Header';
import { TransactionsTable } from '../components/TransactionsTable/TransactionsTable';
import { AddExpenseForm } from '../components/AddExpenseForm/AddExpenseForm';
import { addTransaction, deleteTransaction, getTransactions } from '../api/transactions';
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
        if (isActive) setTransactions(extractTransactions(data));
      } catch (err) {
        if (isActive && err.code !== 'session_expired') {
          setError(err.message || 'Не удалось загрузить расходы');
        }
      } finally {
        if (isActive) setIsLoading(false);
      }
    };
    loadTransactions();
    return () => { isActive = false; };
  }, []);

  const handleAdd = async (payload) => {
    const data = await addTransaction(payload);
    setTransactions(extractTransactions(data));
    setError('');
  };

  const handleDelete = async (id) => {
    if (!id || isDeleting) return;
    setIsDeleting(true);
    setError('');

    try {
      const data = await deleteTransaction(id);
      setTransactions(extractTransactions(data));
    } catch (err) {
      if (err.code === 'session_expired') return;
      setError(err.message || 'Не удалось удалить расход');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.mainContent}>
        
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>Мои расходы</h1>
          <Link to="/expenses/new" className={styles.mobileTopAddBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="12" fill="#000000"/>
              <path d="M12 7V17M7 12H17" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            Новый расход
          </Link>
        </div>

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