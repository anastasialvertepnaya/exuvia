'use strict';

const favoriteCheckboxes = document.querySelectorAll('.heart_checkbox');

favoriteCheckboxes.forEach(checkbox => {
  const storageKey = 'exuvia:favorite:' + checkbox.id;

  try {
    checkbox.checked = localStorage.getItem(storageKey) === '1';
  } catch {
  }

  checkbox.addEventListener('change', () => {
    try {
      if (checkbox.checked) {
        localStorage.setItem(storageKey, '1');
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {
    }
  });
});
