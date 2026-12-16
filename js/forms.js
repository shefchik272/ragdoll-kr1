// Подставляет сегодняшнюю дату в отмеченные поля форм. За отправку отвечает HTML.

// date принимает строку в формате ГГГГ-ММ-ДД. Берём дату в часовом поясе посетителя.
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');

document.querySelectorAll('input[data-today]').forEach((input) => {
  input.defaultValue = `${year}-${month}-${day}`;
});
