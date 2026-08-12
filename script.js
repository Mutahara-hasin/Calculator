const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');
    const action = button.getAttribute('data-action');

    if (action === 'clear') {
      display.value = '';
    } else if (action === 'delete') {
      display.value = display.value.slice(0, -1);
    } else if (action === 'calculate') {
      try {
        if (display.value.trim() !== '') {
          display.value = eval(display.value);
        }
      } catch (error) {
        display.value = 'Error';
        setTimeout(() => (display.value = ''), 1500);
      }
    } else if (value) {
      if (display.value === 'Error') {
        display.value = '';
      }
      display.value += value;
    }
  });
});