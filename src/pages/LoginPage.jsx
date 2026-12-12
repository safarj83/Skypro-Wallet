import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import { Header } from '../components/Header/Header';
import { login } from '../api/auth';
import { AuthContext } from '../context/auth-context';
import styles from './LoginPage.module.scss';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginUser } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password || !email.includes('@')) {
      setError('Введите корректный email и пароль.');
      return;
    }

    try {
      const data = await login({ email, password });
      loginUser(data);
    } catch (err) {
      setError(err.message || 'Неверный логин или пароль. Попробуйте еще раз.');
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <Header />
      <div className={styles.formWrapper}>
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
            error={!!error}
          />
          <Input
            id="password"
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Пароль *"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!error}
          />

          {error && <div className={styles.generalError}>{error}</div>}

          <div className={styles.buttonWrapper}>
            <Button type="submit" disabled={!email || !password}>
              Войти
            </Button>
          </div>

          <div className={styles.footer}>
            <span>Нужно зарегистрироваться?</span>
            <Link to="/register" className={styles.link}>Регистрируйтесь здесь</Link>
          </div>
        </form>
      </div>
    </div>
  );
};