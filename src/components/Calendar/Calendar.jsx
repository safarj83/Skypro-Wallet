import { useState } from 'react';
import styles from './Calendar.module.scss';

const MONTH_NAMES = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const getMonths = () => {
  const now = new Date();
  const months = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = d.getFullYear();
    const month = d.getMonth();
    months.push({
      name: `${MONTH_NAMES[month]} ${year}`,
      id: `${year}-${String(month + 1).padStart(2, '0')}`,
      days: new Date(year, month + 1, 0).getDate(),
    });
  }
  return months;
};

export const Calendar = ({ onDateChange }) => {
  const daysOfWeek = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
  const months = getMonths();

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const handleDayClick = (dateStr) => {
    let newStart = startDate;
    let newEnd = endDate;

    if (!startDate || (startDate && endDate)) {
      newStart = dateStr;
      newEnd = null;
    } else if (dateStr < startDate) {
      newStart = dateStr;
      newEnd = startDate;
    } else {
      newEnd = dateStr;
    }

    setStartDate(newStart);
    setEndDate(newEnd);
    onDateChange(newStart, newEnd);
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
          <div key={month.id} className={styles.monthBlock}>
            <div className={styles.monthTitle}>{month.name}</div>
            <div className={styles.grid}>
              {Array.from({ length: month.days }, (_, i) => i + 1).map((day) => {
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