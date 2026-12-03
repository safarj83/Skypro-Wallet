import { Header } from '../components/Header/Header';
import { Calendar } from '../components/Calendar/Calendar';
import { Chart } from '../components/Chart/Chart';
import styles from './AnalyticsPage.module.scss';

export const AnalyticsPage = () => {
  return (
    <div className={styles.page}>
      <Header />
      
      <main className={styles.mainContent}>
        <h1 className={styles.title}>Анализ расходов</h1>
        
        <div className={styles.layout}>
          <div className={styles.calendarSection}>
            <Calendar />
          </div>
          
          <div className={styles.chartSection}>
            <Chart />
          </div>
        </div>
      </main>
    </div>
  );
};