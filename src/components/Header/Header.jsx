import { NavLink, Link } from 'react-router-dom';
import styles from './Header.module.scss';

export const Header = () => {
  return (
    <header className={styles.header}>
      <Link to="/expenses" className={styles.logo}>
        <span className={styles.icon}></span>
        Skypro.Wallet
      </Link>

      <nav className={styles.nav}>
        <NavLink 
          to="/expenses" 
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Мои расходы
        </NavLink>
        <NavLink 
          to="/analytics" 
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Анализ расходов
        </NavLink>
      </nav>

      <button className={styles.logoutBtn} onClick={() => console.log('Выход')}>
        Выйти
      </button>
    </header>
  );
};