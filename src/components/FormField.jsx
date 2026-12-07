// показывает поле формы и сообщение об ошибке.
import {TextField} from '@mui/material';
export default function FormField({error, ...props}) {
  // передаём полю сообщение об ошибке и остальные настройки
  return <TextField fullWidth error={Boolean(error)} helperText={error || ''} {...props} />;
}
