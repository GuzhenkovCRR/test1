// ===== КНОПКА В HERO СЕКЦИИ =====
const heroButton = document.getElementById('heroButton');
const message = document.getElementById('message');

heroButton.addEventListener('click', function () {
    if (message.classList.contains('hidden')) {
        message.classList.remove('hidden');
        message.classList.add('show');
    } else {
        message.classList.remove('show');
        message.classList.add('hidden');
    }
});

// ===== СЧЁТЧИК КЛИКОВ =====
let clickCount = 0;

const plusBtn = document.getElementById('plusBtn');
const resetBtn = document.getElementById('resetBtn');
const countDisplay = document.getElementById('count');

function updateCount() {
    countDisplay.textContent = clickCount;
}

plusBtn.addEventListener('click', function () {
    clickCount = clickCount + 1;
    updateCount();
});

resetBtn.addEventListener('click', function () {
    clickCount = 0;
    updateCount();
});

// ===== ПРИВЕТСТВИЕ =====
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const greeting = document.getElementById('greeting');

greetBtn.addEventListener('click', function () {
    const name = nameInput.value;

    if (name.trim() === '') {
        greeting.textContent = '⚠️ Пожалуйста, введи своё имя!';
        greeting.classList.remove('hidden');
        greeting.classList.add('show');
        return;
    }

    greeting.textContent = `Привет, ${name}! Спасибо, что посетил(а) мой сайт!`;
    greeting.classList.remove('hidden');
    greeting.classList.add('show');

    nameInput.value = '';
});

// Бонус: срабатывание при нажатии Enter в input
nameInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        greetBtn.click();
    }
});
