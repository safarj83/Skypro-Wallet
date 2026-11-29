import styles from './Button.module.scss';

export const Button = ({ children, onClick, disabled = false, type = 'button' }) => {
  return (
    <button
      className={styles.button}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </button>
  );
};