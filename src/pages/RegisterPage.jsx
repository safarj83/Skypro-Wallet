import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import styles from './RegisterPage.module.scss';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className={styles.pageWrapper}>
      <form className={styles.card} onSubmit={(e) => e.preventDefault()}>
        <h1 className={styles.title}>Регистрация</h1>

        <Input
          type="text"
          name="name"
          id="name"
          autoComplete="name"
          placeholder="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          type="email"
          name="email"
          id="email"
          autoComplete="email"
          placeholder="Эл. почта *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          name="new-password"
          id="new-password"
          autoComplete="new-password"
          placeholder="Пароль *"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className={styles.buttonWrapper}>
          <Button onClick={() => console.log('Регистрация:', name, email, password)}>
            Зарегистрироваться
          </Button>
        </div>

        <div className={styles.footer}>
          Уже есть аккаунт?
          <Link to="/login">Войдите здесь</Link>
        </div>
      </form>
    </div>
  );
};