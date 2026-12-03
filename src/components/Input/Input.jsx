import styles from './Input.module.scss';

export const Input = ({
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  ...rest
}) => {
  return (
    <div className={styles.inputWrapper}>
      <input
        id={id}
        className={`${styles.input} ${error ? styles.error : ''}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onInput={onChange}
        {...rest}
      />
      {typeof error === 'string' && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};