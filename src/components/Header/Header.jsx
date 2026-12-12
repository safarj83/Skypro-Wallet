import { useState, useContext } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/auth-context';
import { LogoutModal } from '../LogoutModal/LogoutModal';
import styles from './Header.module.scss';

const SKIP_LOGOUT_CONFIRM_KEY = 'skipLogoutConfirm';

const getNavLinkClassName = ({ isActive }) =>
  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

export const Header = () => {
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { logoutUser } = useContext(AuthContext);
  const location = useLocation();

  const isAuthPage = ['/login', '/register'].includes(location.pathname);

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

  const getPageTitle = () => {
    if (location.pathname === '/expenses/new') return 'Новый расход';
    if (location.pathname.startsWith('/expenses')) return 'Мои расходы';
    if (location.pathname === '/analytics/period') return 'Выбор периода';
    if (location.pathname === '/analytics') return 'Анализ расходов';
    return 'Меню';
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to={isAuthPage ? "/login" : "/expenses"} className={styles.logo}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="24" height="24" rx="6" fill="#000000" />
            <rect x="3" y="8" width="4.5" height="11" rx="1" fill="#ffffff" />
            <rect x="9.75" y="4" width="4.5" height="15" rx="1" fill="#ffffff" />
            <rect x="16.5" y="13" width="4.5" height="6" rx="1" fill="#ffffff" />
          </svg>
          Skypro.Wallet
        </Link>

        {!isAuthPage && (
          <>
            <nav className={styles.nav}>
              <NavLink to="/expenses" end data-text="Мои расходы" className={getNavLinkClassName}>
                Мои расходы
              </NavLink>
              <NavLink to="/analytics" data-text="Анализ расходов" className={getNavLinkClassName}>
                Анализ расходов
              </NavLink>
            </nav>

            <div className={styles.mobileNav}>
              <button 
                className={styles.mobileNavBtn} 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <span className={styles.mobileNavText}>{getPageTitle()}</span>
                <span className={styles.mobileNavArrow}>▼</span>
              </button>
              
              {isMobileMenuOpen && (
                <div className={styles.mobileDropdown}>
                  <NavLink to="/expenses" end className={({isActive}) => isActive ? `${styles.mobileLink} ${styles.mobileLinkActive}` : styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>
                    Мои расходы
                  </NavLink>
                  <NavLink to="/expenses/new" className={({isActive}) => isActive ? `${styles.mobileLink} ${styles.mobileLinkActive}` : styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>
                    Новый расход
                  </NavLink>
                  <NavLink to="/analytics" end className={({isActive}) => isActive ? `${styles.mobileLink} ${styles.mobileLinkActive}` : styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>
                    Анализ расходов
                  </NavLink>
                  <NavLink to="/analytics/period" className={({isActive}) => isActive ? `${styles.mobileLink} ${styles.mobileLinkActive}` : styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>
                    Выбор периода
                  </NavLink>
                </div>
              )}
            </div>

            <button className={styles.logoutBtn} data-text="Выйти" onClick={handleLogoutClick}>
              Выйти
            </button>
          </>
        )}
      </div>

      {isLogoutModalOpen && (
        <LogoutModal onConfirm={handleLogoutConfirm} onCancel={() => setIsLogoutModalOpen(false)} />
      )}
    </header>
  );
};