// Гамбургер-меню для мобильной версии
const hamburger = document.createElement('div');
hamburger.className = 'hamburger';
hamburger.innerHTML = '<span></span><span></span><span></span>';

const upperDiv = document.querySelector('.upper');
const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');

// Функция для блокировки/разблокировки скролла
function toggleScrollLock(lock) {
    if (lock) {
        document.body.classList.add('no-scroll');
    } else {
        document.body.classList.remove('no-scroll');
    }
}

if (window.innerWidth <= 720) {
    upperDiv.insertBefore(hamburger, nav);
}

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    menu.classList.toggle('active');
    
    // Блокируем/разблокируем скролл
    if (menu.classList.contains('active')) {
        toggleScrollLock(true);
    } else {
        toggleScrollLock(false);
    }
});

// При клике на ссылку меню закрывается и разблокируется скролл
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        menu.classList.remove('active');
        toggleScrollLock(false);
    });
});

// При изменении размера окна
window.addEventListener('resize', () => {
    if (window.innerWidth <= 720) {
        if (!document.querySelector('.hamburger')) {
            upperDiv.insertBefore(hamburger, nav);
        }
    } else {
        if (document.querySelector('.hamburger')) {
            document.querySelector('.hamburger').remove();
            menu.classList.remove('active');
            toggleScrollLock(false); // снимаем блокировку при переходе на десктоп
        }
    }
});