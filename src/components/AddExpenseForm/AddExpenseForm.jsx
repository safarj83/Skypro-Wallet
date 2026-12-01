import { useState } from 'react';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import styles from './AddExpenseForm.module.scss';

export const AddExpenseForm = () => {
  const categories = ['🍔 Еда', '🚕 Транспорт', '🏠 Жилье', '🎉 Развлечения', '📚 Образование', '📦 Другое'];
  
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  return (
    <div className={styles.formWrapper}>
      <h2 className={styles.title}>Новый расход</h2>
      
      <div className={styles.fieldGroup}>
        <label htmlFor="description" className={styles.label}>Описание</label>
        <Input id="description" name="description" placeholder="Введите описание" />
      </div>
      
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Категория</label>
        <div className={styles.categories}>
          {categories.map((cat) => (
            <button 
              key={cat} 
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`${styles.catBtn} ${selectedCategory === cat ? styles.active : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="date" className={styles.label}>Дата</label>
        <Input id="date" name="date" type="date" defaultValue="2024-07-04" />
      </div>
      
      <div className={styles.fieldGroup}>
        <label htmlFor="amount" className={styles.label}>Сумма</label>
        <Input id="amount" name="amount" type="number" placeholder="Введите сумму" defaultValue="3500" />
      </div>
      
      <Button onClick={() => console.log('Добавить')}>Добавить новый расход</Button>
    </div>
  );
};