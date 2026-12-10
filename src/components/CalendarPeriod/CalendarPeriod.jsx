import styles from './CalendarPeriod.module.scss';

const PRESETS = [
  { value: 'week', label: 'Неделя' },
  { value: 'month', label: 'Месяц' },
  { value: 'year', label: 'Год' },
];

export const CalendarPeriod = ({
  preset,
  from,
  to,
  rangeError,
  onPresetChange,
  onFromChange,
  onToChange,
}) => {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>Период</h2>

      <div className={styles.presets}>
        {PRESETS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`${styles.presetBtn} ${
              preset === value ? styles.active : ''
            }`}
            onClick={() => onPresetChange(value)}
            aria-pressed={preset === value}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.fields}>
        <label className={styles.field} htmlFor="period-from">
          <span className={styles.label}>С</span>
          <input
            id="period-from"
            type="date"
            className={styles.input}
            value={from}
            onChange={(event) => onFromChange(event.target.value)}
          />
        </label>

        <label className={styles.field} htmlFor="period-to">
          <span className={styles.label}>По</span>
          <input
            id="period-to"
            type="date"
            className={styles.input}
            value={to}
            onChange={(event) => onToChange(event.target.value)}
          />
        </label>
      </div>

      {rangeError && (
        <p className={styles.error} role="alert">
          * {rangeError}
        </p>
      )}
    </section>
  );
};
