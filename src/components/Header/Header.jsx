import { NavLink, Link } from 'react-router-dom';
import styles from './Header.module.scss';

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/expenses" className={styles.logo}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="24" height="24" rx="6" fill="#000000"/>
            <rect x="3" y="8" width="4.5" height="11" rx="1" fill="#ffffff"/>
            <rect x="9.75" y="4" width="4.5" height="15" rx="1" fill="#ffffff"/>
            <rect x="16.5" y="13" width="4.5" height="6" rx="1" fill="#ffffff"/>
          </svg>
          Skypro.Wallet
        </Link>

        <nav className={styles.nav}>
          <NavLink 
            to="/expenses" 
            data-text="Мои расходы"
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
          >
            Мои расходы
          </NavLink>
          <NavLink 
            to="/analytics" 
            data-text="Анализ расходов"
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
          >
            Анализ расходов
          </NavLink>
        </nav>

        <button className={styles.logoutBtn} data-text="Выйти" onClick={() => console.log('Выход')}>
          Выйти
        </button>
      </div>
    </header>
  );
};