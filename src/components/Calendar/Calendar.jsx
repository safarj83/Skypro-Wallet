import { useState } from 'react';
import styles from './Calendar.module.scss';

export const Calendar = () => {
  const daysOfWeek = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
  
  const months = [
    { name: 'Июль 2024', id: '07', days: Array.from({ length: 31 }, (_, i) => i + 1) },
    { name: 'Август 2024', id: '08', days: Array.from({ length: 31 }, (_, i) => i + 1) },
    { name: 'Сентябрь 2024', id: '09', days: Array.from({ length: 30 }, (_, i) => i + 1) },
  ];

  const [startDate, setStartDate] = useState('07-29');
  const [endDate, setEndDate] = useState('08-04');

  const handleDayClick = (dateStr) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(dateStr);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (dateStr < startDate) {
        setStartDate(dateStr);
        setEndDate(startDate);
      } else {
        setEndDate(dateStr);
      }
    }
  };

  const isInRange = (dateStr) => {
    if (!startDate || !endDate) return false;
    return dateStr >= startDate && dateStr <= endDate;
  };

  return (
    <div className={styles.calendarWrapper}>
      <h2 className={styles.title}>Период</h2>
      
      <div className={styles.headerGrid}>
        {daysOfWeek.map((day) => (
          <div key={day} className={styles.dayName}>{day}</div>
        ))}
      </div>

      <div className={styles.scrollArea}>
        {months.map((month) => (
          <div key={month.name} className={styles.monthBlock}>
            <div className={styles.monthTitle}>{month.name}</div>
            <div className={styles.grid}>
              {month.days.map((day) => {
                const dayString = day < 10 ? `0${day}` : `${day}`;
                const fullDateStr = `${month.id}-${dayString}`;
                
                return (
                  <div
                    key={fullDateStr}
                    className={`${styles.day} ${isInRange(fullDateStr) ? styles.inRange : ''}`}
                    onClick={() => handleDayClick(fullDateStr)}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};