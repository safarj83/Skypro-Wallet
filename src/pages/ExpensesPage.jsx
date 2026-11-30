import { Header } from '../components/Header/Header';
import { TransactionsTable } from '../components/TransactionsTable/TransactionsTable';
import { AddExpenseForm } from '../components/AddExpenseForm/AddExpenseForm';
import styles from './ExpensesPage.module.scss';

export const ExpensesPage = () => {
  return (
    <div className={styles.page}>
      <Header />
      
      <main className={styles.mainContent}>
        <h1 className={styles.title}>Мои расходы</h1>
        
        <div className={styles.layout}>
          <div className={styles.tableSection}>
            <TransactionsTable />
          </div>
          
          <div className={styles.formSection}>
            <AddExpenseForm />
          </div>
        </div>
      </main>
    </div>
  );
};