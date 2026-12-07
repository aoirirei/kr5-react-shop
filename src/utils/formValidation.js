// начальные значения полей заявки
export const emptyForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  comment: '',
  consent: false,
};
// проверяет поля заявки и возвращает сообщения об ошибках.
export function validateOrderForm(data) {
  const errors = {};
  if (data.name.trim().length < 2) errors.name = 'Введите имя (не менее 2 символов)';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = 'Введите корректный e-mail';
  if (
    !/^\+?[\d\s()-]+$/.test(data.phone.trim()) ||
    !/^\d{10,15}$/.test(data.phone.replace(/\D/g, ''))
  )
    errors.phone = 'Введите корректный телефон (10–15 цифр)';
  if (!data.subject.trim()) errors.subject = 'Укажите товар или тему заявки';
  if (data.comment.trim() && data.comment.trim().length < 5)
    errors.comment = 'Комментарий должен содержать не менее 5 символов';
  if (data.comment.length > 500) errors.comment = 'Максимум 500 символов';
  if (!data.consent) errors.consent = 'Необходимо согласие';
  // возвращаем ошибки по именам полей
  return errors;
}
