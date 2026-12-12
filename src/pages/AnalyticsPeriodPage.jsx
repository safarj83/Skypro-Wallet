import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { Header } from '../components/Header/Header';
import { Calendar } from '../components/Calendar/Calendar';
import styles from './AnalyticsPeriodPage.module.scss';

export const AnalyticsPeriodPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const currentStart = searchParams.get('start') || '';
  const currentEnd = searchParams.get('end') || '';

  const [startDate, setStartDate] = useState(currentStart);
  const [endDate, setEndDate] = useState(currentEnd);

  const handleDateChange = (start, end) => {
    setStartDate(start);
    setEndDate(end);
  };

  const handleConfirm = () => {
    navigate(`/analytics?start=${startDate}&end=${endDate}`);
  };

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.mainContent}>
        <Link to="/analytics" className={styles.backLink}>
          <span className={styles.backIconWrapper}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </span>
          Анализ расходов
        </Link>
        
        <h1 className={styles.title}>Выбор периода</h1>
        
        <div className={styles.calendarWrapper}>
          <Calendar 
            onDateChange={handleDateChange} 
            initialStartDate={currentStart} 
            initialEndDate={currentEnd}
          />
        </div>

        <button 
          className={styles.confirmBtn} 
          onClick={handleConfirm}
          disabled={!startDate || !endDate}
        >
          Выбрать период
        </button>
      </main>
    </div>
  );
};