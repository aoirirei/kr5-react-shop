// управляет формой заявки и её черновиком.
import {useState, useEffect} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Typography, Stack, Button, Alert, FormControlLabel, Checkbox} from '@mui/material';
import FormField from '../components/FormField.jsx';
import {emptyForm, validateOrderForm} from '../utils/formValidation.js';
import useStoredState from '../hooks/useStoredState.js';
import {createOrder} from '../api/ordersApi.js';
export default function OrderPage() {
  // берём тему заявки из адреса, если пользователь пришёл со страницы товара или из корзины
  const [params] = useSearchParams();
  const subject = params.get('subject');
  const [draft, setDraft] = useStoredState('forcats-order', emptyForm);
  const [submitted, setSubmitted] = useState(false),
    [busy, setBusy] = useState(false),
    [success, setSuccess] = useState(''),
    [failure, setFailure] = useState('');
  const form = {...emptyForm, ...draft};
  useEffect(() => {
    if (subject) setDraft((old) => ({...old, subject}));
  }, [subject, setDraft]);
  const errors = validateOrderForm(form);
  // обновляем поле по его имени, для галочки берём checked
  function change(e) {
    const {name, value, checked, type} = e.target;
    setDraft((old) => ({...old, [name]: type === 'checkbox' ? checked : value}));
    setSuccess('');
    setFailure('');
  }
  // проверяет заявку перед имитацией отправки.
  async function submit(e) {
    e.preventDefault();
    setSubmitted(true);
    setSuccess('');
    setFailure('');
    // останавливаем отправку, если в полях есть ошибки
    if (Object.keys(errors).length) return;
    setBusy(true);
    try {
      const result = await createOrder(form);
      setSuccess(`Заявка №${result.id} успешно подготовлена. Отправка на сервер имитируется.`);
      setDraft({...emptyForm});
      setSubmitted(false);
    } catch {
      setFailure('Не удалось подготовить заявку. Повторите попытку.');
    } finally {
      setBusy(false);
    }
  }
  // показываем форму заявки и результат отправки
  return (
    <Stack gap={2} sx={{maxWidth: 650}}>
      <Typography variant="h4" component="h1">
        Форма заявки
      </Typography>
      <Typography color="text.secondary">
        Учебная форма. Используйте тестовые контактные данные.
      </Typography>
      <Stack component="form" noValidate onSubmit={submit} gap={2}>
        {[
          ['name', 'Имя', 'text'],
          ['email', 'E-mail', 'email'],
          ['phone', 'Телефон', 'tel'],
          ['subject', 'Товар или тема заявки', 'text'],
          ['comment', 'Комментарий', 'text'],
        ].map(([name, label, type]) => (
          <FormField
            key={name}
            name={name}
            label={label}
            type={type}
            value={form[name]}
            onChange={change}
            disabled={busy}
            multiline={name === 'comment'}
            minRows={name === 'comment' ? 3 : undefined}
            error={submitted ? errors[name] : ''}
          />
        ))}
        <FormControlLabel
          label="Согласие на обработку данных"
          control={
            <Checkbox
              name="consent"
              checked={form.consent}
              onChange={change}
              disabled={busy}
            />
          }
        />
        {submitted && errors.consent && <Alert severity="error">{errors.consent}</Alert>}
        <Button type="submit" variant="contained" disabled={busy}>
          {busy ? 'Подготовка...' : 'Отправить заявку'}
        </Button>
        <Button
          disabled={busy}
          onClick={() => {
            setDraft({...emptyForm});
            setSubmitted(false);
            setSuccess('');
            setFailure('');
          }}
        >
          Очистить черновик
        </Button>
      </Stack>
      {success && <Alert severity="success">{success}</Alert>}
      {failure && <Alert severity="error">{failure}</Alert>}
    </Stack>
  );
}
