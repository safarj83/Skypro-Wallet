import { Header } from '../components/Header/Header';
import styles from './ExpensesPage.module.scss';

export const ExpensesPage = () => {
  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.mainContent}>
        <h1 className={styles.title}>Мои расходы</h1>

        <div className={styles.layout}>
          <div className={styles.tableSection}>

            <div style={{ padding: '20px', background: '#fff', borderRadius: '20px' }}>
              Здесь будет таблица расходов
            </div>
          </div>

          <div className={styles.formSection}>

            <div style={{ padding: '20px', background: '#fff', borderRadius: '20px' }}>
              Здесь будет форма "Новый расход"
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};