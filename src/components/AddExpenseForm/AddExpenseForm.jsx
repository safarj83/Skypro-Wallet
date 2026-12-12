import { useState } from 'react';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import { CategoryIcon } from '../CategoryIcon/CategoryIcon';
import { CATEGORIES } from '../../constants/categories';
import { toApiDate } from '../../utils/transactions';
import { validateTransaction } from './validation';
import styles from './AddExpenseForm.module.scss';

const INITIAL_VALUES = {
  description: '',
  category: '',
  date: '',
  sum: '',
};

export const AddExpenseForm = ({ onAdd, hideTitle = false }) => {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const errors = validateTransaction(values);
  const isValid = Object.keys(errors).length === 0;

  const showFieldError = (field) =>
    Boolean((touched[field] || showAllErrors) && errors[field]);

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    setApiError('');
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleCategorySelect = (category) => {
    setValues((prev) => ({ ...prev, category }));
    setTouched((prev) => ({ ...prev, category: true }));
    setApiError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isValid) {
      setShowAllErrors(true);
      return;
    }

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setApiError('');

    try {
      await onAdd({
        description: values.description.trim(),
        category: values.category,
        date: toApiDate(values.date),
        sum: Number(values.sum),
      });

      setValues(INITIAL_VALUES);
      setTouched({});
      setShowAllErrors(false);
    } catch (error) {
      if (error.code !== 'session_expired') {
        setApiError(error.message || 'Не удалось добавить расход');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const dateClassName = [
    styles.input,
    showFieldError('date') ? styles.inputError : '',
    values.date && !errors.date ? styles.inputValid : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <form className={styles.formWrapper} onSubmit={handleSubmit} noValidate>
      {!hideTitle && <h2 className={styles.title}>Новый расход</h2>}

      <div className={styles.fieldGroup}>
        <label htmlFor="description" className={styles.label}>
          Описание
        </label>
        <Input
          id="description"
          name="description"
          placeholder="Введите описание"
          value={values.description}
          onChange={handleChange('description')}
          onBlur={handleBlur('description')}
          error={
            showFieldError('description') ? `* ${errors.description}` : false
          }
        />
      </div>

      <div className={styles.fieldGroup}>
        <span className={styles.label}>Категория</span>
        <div
          className={`${styles.categories} ${
            showFieldError('category') ? styles.categoriesError : ''
          }`}
        >
          {CATEGORIES.map((category) => (
            <button
              key={category.value}
              type="button"
              className={`${styles.catBtn} ${
                values.category === category.value ? styles.active : ''
              }`}
              onClick={() => handleCategorySelect(category.value)}
              aria-pressed={values.category === category.value}
            >
              <span className={styles.iconWrapper}>
                <CategoryIcon category={category.value} />
              </span>
              {category.label}
            </button>
          ))}
        </div>
        {showFieldError('category') && (
          <span className={styles.fieldError}>* {errors.category}</span>
        )}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="date" className={styles.label}>
          Дата
        </label>
        <input
          id="date"
          name="date"
          type="date"
          className={dateClassName}
          value={values.date}
          onChange={handleChange('date')}
          onBlur={handleBlur('date')}
        />
        {showFieldError('date') && (
          <span className={styles.fieldError}>* {errors.date}</span>
        )}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="sum" className={styles.label}>
          Сумма
        </label>
        <Input
          id="sum"
          name="sum"
          type="number"
          min="0"
          step="0.01"
          placeholder="Введите сумму"
          value={values.sum}
          onChange={handleChange('sum')}
          onBlur={handleBlur('sum')}
          error={showFieldError('sum') ? `* ${errors.sum}` : false}
        />
      </div>

      {apiError && (
        <p className={styles.apiError} role="alert">
          {apiError}
        </p>
      )}

      <Button type="submit" disabled={!isValid || isSubmitting}>
        Добавить новый расход
      </Button>
    </form>
  );
};