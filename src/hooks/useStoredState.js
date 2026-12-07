import {useState, useEffect} from 'react';
// восстанавливает состояние из localStorage и сохраняет изменения.
export default function useStoredState(key, initial) {
  // читаем сохранённое значение при первом рендере
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      // берём начальное значение, если сохранённого ещё нет
      return saved === null ? initial : (JSON.parse(saved) ?? initial);
    } catch {
      // используем начальное значение при ошибке чтения
      return initial;
    }
  });
  // записываем новое значение при его изменении
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  // отдаём текущее значение и функцию его обновления
  return [value, setValue];
}
