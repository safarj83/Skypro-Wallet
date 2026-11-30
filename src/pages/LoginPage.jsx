import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import styles from './LoginPage.module.scss';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password || !email.includes('@')) {
      setError('Упс! Введенные вами данные некорректны. Введите данные корректно и повторите попытку.');
      return;
    }

    setError('');
    console.log('Успешный вход:', email, password);
  };

  return (
    <div className={styles.pageWrapper}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Вход</h1>

        <Input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Эл. почта *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error ? true : false}
        />
        <Input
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
          Нужно зарегистрироваться?
          <Link to="/register">Зарегистрируйтесь здесь</Link>
        </div>
      </form>
    </div>
  );
};