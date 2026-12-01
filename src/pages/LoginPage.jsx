import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import styles from './LoginPage.module.scss';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !password || !email.includes('@')) {
      setError('Упс! Введенные вами данные некорректны. Введите данные корректно и повторите попытку.');
      return;
    }

    setError('');
    navigate('/expenses');
  };

  return (
    <div className={styles.pageWrapper}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Вход</h1>

        <Input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Эл. почта *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error ? true : false}
        />
        <Input
          id="password"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Пароль *"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={error ? true : false}
        />

        {error && <div className={styles.generalError}>{error}</div>}

        <div className={styles.buttonWrapper}>
          <Button type="submit" disabled={!email || !password || !!error}>
            Войти
          </Button>
        </div>

        <div className={styles.footer}>
          <span>Нужно зарегистрироваться?</span>
          <Link to="/register" className={styles.link}>Зарегистрируйтесь здесь</Link>
        </div>
      </form>
    </div>
  );
};