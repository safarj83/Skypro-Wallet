import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import styles from './RegisterPage.module.scss';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && password) {
      navigate('/expenses');
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Регистрация</h1>

        <Input
          id="name"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Эл. почта *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          id="password"
          type="password"
          name="new-password"
          autoComplete="new-password"
          placeholder="Пароль *"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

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
  );
};