import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './LogoutModal.module.scss';

export const LogoutModal = ({ onConfirm, onCancel }) => {
  const [dontAskAgain, setDontAskAgain] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <div className={styles.overlay} onClick={onCancel} role="presentation">
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="logout-modal-title" className={styles.title}>
          Вы точно хотите выйти?
        </h2>

        <label className={styles.checkboxLabel} htmlFor="logout-dont-ask">
          <input
            id="logout-dont-ask"
            type="checkbox"
            className={styles.checkbox}
            checked={dontAskAgain}
            onChange={(event) => setDontAskAgain(event.target.checked)}
          />
          Больше не спрашивать
        </label>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onCancel}
            autoFocus
          >
            Отмена
          </button>
          <button
            type="button"
            className={styles.confirmBtn}
            onClick={() => onConfirm(dontAskAgain)}
          >
            Выйти
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
