import { Button } from '../components/Button/Button';

export const LoginPage = () => {
  return (
    <div style={{ padding: '50px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Вход</h1>
      <p>Страница Входа (Авторизация)</p>
      

      <Button onClick={() => alert('Кнопка работает!')}>
        Войти
      </Button>

      <div style={{ marginTop: '20px' }}>
       
        <Button disabled={true}>
          Войти (Заблокирована)
        </Button>
      </div>
    </div>
  );
};