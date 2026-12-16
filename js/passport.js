// По клику читает фамилию, имя и год рождения из DOM и выводит их под кнопкой.

// По ID получаем DOM-узлы и читаем видимый текст, как в примере для консоли.
const readButton = document.getElementById('read-dom');
const result = document.getElementById('dom-result');

readButton.addEventListener('click', () => {
  const surname = document.getElementById('surname').innerText;
  const firstName = document.getElementById('first-name').innerText;
  const year = document.getElementById('birth-year').innerText;
  result.textContent = `${surname} · ${firstName} · ${year}`;
});
