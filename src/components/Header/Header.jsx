import { useContext, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AuthContext } from '../../context/auth-context';
import { LogoutModal } from '../LogoutModal/LogoutModal';
import styles from './Header.module.scss';

const SKIP_LOGOUT_CONFIRM_KEY = 'skipLogoutConfirm';

const getNavLinkClassName = ({ isActive }) =>
  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

export const Header = () => {
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const { logoutUser } = useContext(AuthContext);

  const handleLogoutClick = () => {
    if (localStorage.getItem(SKIP_LOGOUT_CONFIRM_KEY) === 'true') {
      logoutUser();
      return;
    }

    setIsLogoutModalOpen(true);
  };

  const handleLogoutConfirm = (dontAskAgain) => {
    if (dontAskAgain) {
      localStorage.setItem(SKIP_LOGOUT_CONFIRM_KEY, 'true');
    }

    setIsLogoutModalOpen(false);
    logoutUser();
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/expenses" className={styles.logo}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="24" height="24" rx="6" fill="#000000" />
            <rect x="3" y="8" width="4.5" height="11" rx="1" fill="#ffffff" />
            <rect x="9.75" y="4" width="4.5" height="15" rx="1" fill="#ffffff" />
            <rect x="16.5" y="13" width="4.5" height="6" rx="1" fill="#ffffff" />
          </svg>
          Skypro.Wallet
        </Link>

        <nav className={styles.nav}>
          <NavLink
            to="/expenses"
            data-text="Мои расходы"
            className={getNavLinkClassName}
          >
            Мои расходы
          </NavLink>
          <NavLink
            to="/analytics"
            data-text="Анализ расходов"
            className={getNavLinkClassName}
          >
            Анализ расходов
          </NavLink>
        </nav>

        <button
          className={styles.logoutBtn}
          data-text="Выйти"
          onClick={handleLogoutClick}
          aria-haspopup="dialog"
        >
          Выйти
        </button>
      </div>

      {isLogoutModalOpen && (
        <LogoutModal
          onConfirm={handleLogoutConfirm}
          onCancel={() => setIsLogoutModalOpen(false)}
        />
      )}
    </header>
  );
};
