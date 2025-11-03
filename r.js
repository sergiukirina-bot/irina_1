// script.js

// Плавний скрол
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Реєстрація
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    document.getElementById('userName').textContent = name;
    document.getElementById('registerSuccess').style.display = 'block';
    this.reset();
    setTimeout(() => {
        document.getElementById('registerSuccess').style.display = 'none';
    }, 5000);
});

// Анімація прапора
document.getElementById('flag').addEventListener('click', function() {
    this.style.transform = 'scale(1.1) rotate(5deg)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 300);
});

// Запуск коду
function runCode() {
    const output = document.getElementById('codeOutput');
    output.textContent = "Іван набрав 13 очок!";
    output.style.animation = 'none';
    setTimeout(() => output.style.animation = '', 10);
}

// Емодзі
document.querySelectorAll('.emoji-item').forEach(item => {
    item.addEventListener('click', function() {
        const emojis = {
            'football': 'Football',
            'basketball': 'Basketball',
            'tennis': 'Tennis',
            'trophy': 'Trophy'
        };
        alert(`Ви вибрали: ${emojis[this.dataset.emoji]}`);
    });
});

// Мобільне меню
document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
    const nav = document.querySelector('.nav');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

// Анімація появи
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section').forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transform = 'translateY(20px)';
    sec.style.transition = 'all 0.6s ease';
    observer.observe(sec);
});