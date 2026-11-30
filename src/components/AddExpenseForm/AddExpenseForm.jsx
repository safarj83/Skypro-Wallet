import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import styles from './AddExpenseForm.module.scss';

export const AddExpenseForm = () => {
  const categories = ['🍔 Еда', '🚕 Транспорт', '🏠 Жилье', '🎉 Развлечения', '📚 Образование', '📦 Другое'];

  return (
    <div className={styles.formWrapper}>
      <h2 className={styles.title}>Новый расход</h2>
      
      <Input placeholder="Введите описание" />
      
      <div>
        <label className={styles.label}>Категория</label>
        <div className={styles.categories}>
          {categories.map((cat, index) => (
            <button key={index} className={`${styles.catBtn} ${index === 0 ? styles.active : ''}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Input type="date" />
      <Input type="number" placeholder="Введите сумму" />
      
      <Button onClick={() => console.log('Добавить')}>Добавить новый расход</Button>
    </div>
  );
};