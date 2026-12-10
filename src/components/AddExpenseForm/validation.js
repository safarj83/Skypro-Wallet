export const validateTransaction = ({ description, sum, category, date }) => {
  const errors = {};

  const trimmedDescription = String(description || '').trim();
  if (trimmedDescription.length < 4) {
    errors.description = 'Описание должно содержать минимум 4 символа';
  }

  const parsedSum = Number(sum);
  if (
    sum === '' ||
    sum === null ||
    sum === undefined ||
    !Number.isFinite(parsedSum) ||
    parsedSum <= 0
  ) {
    errors.sum = 'Сумма должна быть больше 0';
  }

  if (!category) {
    errors.category = 'Выберите категорию';
  }

  if (!date) {
    errors.date = 'Выберите дату';
  }

  return errors;
};
