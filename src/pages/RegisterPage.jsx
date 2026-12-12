import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import { Header } from '../components/Header/Header';
import { register } from '../api/auth';
import { AuthContext } from '../context/auth-context';
import styles from './RegisterPage.module.scss';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginUser } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !email.includes('@')) {
      setError('Заполните все поля. Email должен содержать @.');
      return;
    }

    try {
      const data = await register({ name, email, password });
      loginUser(data);
    } catch (err) {
      setError(err.message || 'Ошибка регистрации. Возможно, email уже используется.');
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <Header />
      <div className={styles.formWrapper}>
        <form className={styles.card} onSubmit={handleSubmit}>
          <h1 className={styles.title}>Регистрация</h1>

          <Input
            id="name"
            type="text"
            name="name"
            placeholder="Имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!!error}
          />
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
            name="new-password"
            autoComplete="new-password"
            placeholder="Пароль *"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!error}
          />

          {error && <div className={styles.generalError}>{error}</div>}

          <div className={styles.buttonWrapper}>
            <Button type="submit" disabled={!name || !email || !password}>
              Зарегистрироваться
            </Button>
          </div>

          <div className={styles.footer}>
            <span>Уже есть аккаунт?</span>
            <Link to="/login" className={styles.link}>Войдите здесь</Link>
          </div>
        </form>
      </div>
    </div>
  );
};