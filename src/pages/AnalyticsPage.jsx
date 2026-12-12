import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Header } from '../components/Header/Header';
import { Calendar } from '../components/Calendar/Calendar';
import { Chart } from '../components/Chart/Chart';
import { getTransactionsByPeriod } from '../api/transactions';
import { extractTransactions, toApiDate } from '../utils/transactions';
import styles from './AnalyticsPage.module.scss';

export const AnalyticsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const startDate = searchParams.get('start') || '';
  const endDate = searchParams.get('end') || '';

  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!startDate || !endDate) return;
    let cancelled = false;

    const loadTransactions = async () => {
      setError('');
      try {
        const data = await getTransactionsByPeriod({
          start: toApiDate(startDate),
          end: toApiDate(endDate),
        });
        if (!cancelled) setTransactions(extractTransactions(data));
      } catch (err) {
        if (cancelled || err.code === 'session_expired') return;
        setTransactions([]);
        setError(err.message || 'Не удалось загрузить данные');
      }
    };

    loadTransactions();
    return () => { cancelled = true; };
  }, [startDate, endDate]);

  const handleDateChange = (start, end) => {
    if (start && end) {
      setSearchParams({ start, end });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.mainContent}>
        <h1 className={styles.title}>Анализ расходов</h1>
        <div className={styles.layout}>
          
          <div className={styles.calendarSection}>
            <Calendar 
              onDateChange={handleDateChange} 
              initialStartDate={startDate} 
              initialEndDate={endDate} 
            />
          </div>

          <div className={styles.chartSection}>
            {error && <div className={styles.errorCard} role="alert">{error}</div>}
            
            <Chart
              transactions={transactions}
              startDate={startDate}
              endDate={endDate}
            />
            
            <Link 
              to={`/analytics/period?start=${startDate}&end=${endDate}`} 
              className={styles.mobileChartBtn}
            >
              Выбрать другой период
            </Link>
          </div>
          
        </div>
      </main>
    </div>
  );
};