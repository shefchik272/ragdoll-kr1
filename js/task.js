// Обрабатывает ввод X и Y, вычисляет Z = 1 / (X × Y) и показывает ответ или пояснение.

const form = document.getElementById('task-form');
const xField = document.getElementById('x');
const yField = document.getElementById('y');
const result = document.getElementById('task-result');

form.addEventListener('input', () => {
  result.textContent = '';
});

form.addEventListener('submit', (event) => {
  // Оставляем пользователя на странице. valueAsNumber возвращает число или NaN.
  event.preventDefault();
  const x = xField.valueAsNumber;
  const y = yField.valueAsNumber;

  if (x === 0 || y === 0) {
    result.textContent = 'При X = 0 или Y = 0 функция не определена.';
    return;
  }

  // Делим последовательно, начиная с большего модуля, чтобы избежать переполнения X × Y.
  const [first, second] = Math.abs(x) >= Math.abs(y) ? [x, y] : [y, x];
  const value = (1 / first) / second;

  if (!Number.isFinite(value) || value === 0) {
    result.textContent = 'Результат выходит за диапазон чисел JavaScript.';
    return;
  }

  const formatted = value.toLocaleString('ru-RU', {
    notation: Math.abs(value) < 1e-6 || Math.abs(value) >= 1e12 ? 'scientific' : 'standard',
    maximumSignificantDigits: 12
  });
  result.textContent = `Z = ${formatted}`;
});
