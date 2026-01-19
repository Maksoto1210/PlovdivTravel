document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.querySelector('.theme-icon');
    const themeText = document.querySelector('.theme-text');
    
    // Проверка за запазена тема
    const savedTheme = localStorage.getItem('theme') || 'light';
    const prefersDark = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    // Прилагане на темата
    if (savedTheme === 'light' || (savedTheme === 'auto' && prefersLight)) {
        document.body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Светла тема';
    }
    
    // Функция за превключване
    function toggleTheme() {
        const isDarkMode = document.body.classList.toggle('dark-mode');
        
        if (isDarkMode) {
            themeIcon.textContent = '☀️';
            themeText.textContent = 'Светла тема';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙';
            themeText.textContent = 'Тъмна тема';
            localStorage.setItem('theme', 'light');
        }
    }
    
    // Слушател за клик
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Слушател за системна промяна на темата
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (localStorage.getItem('theme') === 'auto') {
            document.body.classList.toggle('dark-mode', e.matches);
        }
    });
});