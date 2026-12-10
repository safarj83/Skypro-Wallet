import { useMemo, useState } from 'react';
import styles from './Calendar.module.scss';

const MONTH_NAMES = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const DAYS_OF_WEEK = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];

const pad = (value) => String(value).padStart(2, '0');

const getMonths = () => {
  const now = new Date();

  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (11 - index), 1);
    const year = date.getFullYear();
    const month = date.getMonth();

    return {
      name: `${MONTH_NAMES[month]} ${year}`,
      id: `${year}-${pad(month + 1)}`,
      days: new Date(year, month + 1, 0).getDate(),
      // getDay() считает воскресенье нулём, а неделя начинается с понедельника.
      firstWeekday: (date.getDay() + 6) % 7,
    };
  });
};

export const Calendar = ({ onDateChange }) => {
  const months = useMemo(() => getMonths(), []);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const handleDayClick = (date) => {
    let nextStart;
    let nextEnd;

    if (!startDate || endDate) {
      nextStart = date;
      nextEnd = null;
    } else if (date < startDate) {
      nextStart = date;
      nextEnd = startDate;
    } else {
      nextStart = startDate;
      nextEnd = date;
    }

    setStartDate(nextStart);
    setEndDate(nextEnd);
    onDateChange(nextStart, nextEnd);
  };

  const isInRange = (date) =>
    Boolean(startDate && endDate && date >= startDate && date <= endDate);

  return (
    <div className={styles.calendarWrapper}>
      <h2 className={styles.title}>Период</h2>

      <div className={styles.headerGrid}>
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className={styles.dayName}>
            {day}
          </div>
        ))}
      </div>

      <div className={styles.scrollArea}>
        {months.map((month) => (
          <div key={month.id} className={styles.monthBlock}>
            <div className={styles.monthTitle}>{month.name}</div>
            <div className={styles.grid}>
              {Array.from({ length: month.firstWeekday }, (_, index) => (
                <span
                  key={`${month.id}-empty-${index}`}
                  className={styles.emptyDay}
                  aria-hidden="true"
                />
              ))}

              {Array.from({ length: month.days }, (_, index) => {
                const day = index + 1;
                const fullDate = `${month.id}-${pad(day)}`;
                const inRange = isInRange(fullDate);

                return (
                  <button
                    key={fullDate}
                    type="button"
                    className={`${styles.day} ${
                      inRange ? styles.inRange : ''
                    }`}
                    onClick={() => handleDayClick(fullDate)}
                    aria-label={`${day} ${month.name}`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
