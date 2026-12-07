// имитирует ответ сервера на заявку.
export async function createOrder(data) {
  // пауза имитирует ожидание ответа
  await new Promise((resolve) => setTimeout(resolve, 700));
  // возвращаем результат имитации отправки с id заявки
  return {id: Date.now(), subject: data.subject, status: 'prepared'};
}
