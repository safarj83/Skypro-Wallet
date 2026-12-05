import {
  api,
  getApiErrorMessage,
  getAuthHeaders,
  JSON_CONTENT_TYPE,
  notifySessionExpired,
} from './api';

const authRequest = async ({ data, headers, ...config }) => {
  const hasBody = data !== undefined;

  try {
    const response = await api.request({
      ...config,
      data: hasBody ? JSON.stringify(data) : undefined,
      headers: {
        ...(hasBody ? { 'Content-Type': JSON_CONTENT_TYPE } : {}),
        ...getAuthHeaders(),
        ...headers,
      },
    });

    return response.data;
  } catch (error) {
    if (error?.response?.status === 401) {
      notifySessionExpired();

      const sessionError = new Error('session_expired', { cause: error });
      sessionError.code = 'session_expired';
      sessionError.status = 401;

      throw sessionError;
    }

    if (error?.response?.status === 400) {
      throw new Error(getApiErrorMessage(error, 'Ошибка валидации данных'), {
        cause: error,
      });
    }

    throw new Error(
      getApiErrorMessage(
        error,
        'Не удалось выполнить запрос. Попробуйте ещё раз.'
      ),
      { cause: error }
    );
  }
};

export const getTransactions = ({ sortBy, filterBy } = {}) => {
  const params = {};

  if (sortBy) {
    params.sortBy = sortBy;
  }

  if (filterBy) {
    params.filterBy = filterBy;
  }

  return authRequest({
    method: 'GET',
    url: '/transactions',
    params,
  });
};

export const addTransaction = (data) =>
  authRequest({
    method: 'POST',
    url: '/transactions',
    data,
  });

export const deleteTransaction = (id) =>
  authRequest({
    method: 'DELETE',
    url: `/transactions/${encodeURIComponent(id)}`,
  });

export const getTransactionsByPeriod = ({ start, end }) =>
  authRequest({
    method: 'POST',
    url: '/transactions/period',
    data: { start, end },
  });
