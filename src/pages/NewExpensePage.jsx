import { useNavigate, Link } from 'react-router-dom';
import { Header } from '../components/Header/Header';
import { AddExpenseForm } from '../components/AddExpenseForm/AddExpenseForm';
import { addTransaction } from '../api/transactions';
import styles from './NewExpensePage.module.scss';

export const NewExpensePage = () => {
  const navigate = useNavigate();

  const handleAdd = async (payload) => {
    await addTransaction(payload);
    navigate('/expenses');
  };

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.mainContent}>
        <Link to="/expenses" className={styles.backLink}>
          <span className={styles.backIconWrapper}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </span>
          Мои расходы
        </Link>
        
        <h1 className={styles.title}>Новый расход</h1>
        
        <div className={styles.formWrapper}>
          <AddExpenseForm onAdd={handleAdd} hideTitle={true} />
        </div>
      </main>
    </div>
  );
};