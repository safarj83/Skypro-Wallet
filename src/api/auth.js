import { api, getApiErrorMessage, JSON_CONTENT_TYPE } from './api';

const postJson = (url, data) =>
  api.post(url, JSON.stringify(data), {
    headers: { 'Content-Type': JSON_CONTENT_TYPE },
    skipAuth: true,
  });

// Бэкенд кладёт токен внутрь user, а AuthProvider ждёт { token, user }.
const normalizeAuthResponse = (data) => {
  const user = data.user;

  return { token: user.token, user };
};

export const register = async ({ name, email, password }) => {
  try {
    const response = await postJson('/user', {
      name,
      login: email,
      password,
    });

    return normalizeAuthResponse(response.data);
  } catch (error) {
    throw new Error(
      getApiErrorMessage(
        error,
        'Не удалось зарегистрироваться. Попробуйте ещё раз.'
      ),
      { cause: error }
    );
  }
};

export const login = async ({ email, password }) => {
  try {
    const response = await postJson('/user/login', {
      login: email,
      password,
    });

    return normalizeAuthResponse(response.data);
  } catch (error) {
    throw new Error(
      getApiErrorMessage(error, 'Неверный логин или пароль. Попробуйте ещё раз.'),
      { cause: error }
    );
  }
};
