// По клику переключает имя и фамилию между кириллицей и латиницей на развороте.

const surname = document.getElementById('surname');
const firstName = document.getElementById('first-name');
const toggle = document.getElementById('toggle-latin');
const result = document.getElementById('latin-result');
const original = { surname: surname.textContent, firstName: firstName.textContent };
let latinVisible = false;

// Меняем текст в существующих узлах. Цифры в поле года остаются прежними.
toggle.addEventListener('click', () => {
  latinVisible = !latinVisible;
  surname.textContent = latinVisible ? 'Shevtsov' : original.surname;
  firstName.textContent = latinVisible ? 'Aleksandr' : original.firstName;
  surname.lang = firstName.lang = latinVisible ? 'en' : 'ru';
  toggle.textContent = latinVisible ? 'Вернуть кириллицу' : 'Показать латиницей';
  result.textContent = `Написание обновлено: ${surname.textContent} ${firstName.textContent}.`;
});
