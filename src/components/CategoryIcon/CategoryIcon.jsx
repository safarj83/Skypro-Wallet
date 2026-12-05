import { getCategory } from '../../constants/categories';
import styles from './CategoryIcon.module.scss';

export const CategoryIcon = ({ category }) => {
  const meta = getCategory(category);

  if (!meta.icon) {
    return (
      <span className={styles.emoji} aria-hidden="true">
        {meta.emoji}
      </span>
    );
  }

  return (
    <span
      className={styles.icon}
      style={{
        maskImage: `url(${meta.icon})`,
        WebkitMaskImage: `url(${meta.icon})`,
      }}
      aria-hidden="true"
    />
  );
};
