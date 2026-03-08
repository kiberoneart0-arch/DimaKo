document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-btn');
    const startScreen = document.getElementById('start-screen');
    const mainContent = document.getElementById('main-content');
    const typingTextElement = document.getElementById('typing-text');
    const canvas = document.getElementById('sakura-canvas');
    const ctx = canvas.getContext('2d');

    // Текст поздравления
    const message = "Мамуля, поздравляю тебя с 8 Марта! Ты у меня самая красивая, добрая и лучшая в мире. Пусть каждый твой день будет таким же ярким, как эта гифка! Спасибо за всё!";
    
    // 1. Обработка клика по кнопке "Открыть"
    openBtn.addEventListener('click', () => {
        // Убираем экран приветствия
        startScreen.style.opacity = '0';
        setTimeout(() => {
            startScreen.style.display = 'none';
            
            // Показываем основной контент
            mainContent.classList.remove('hidden');
            // Небольшая задержка для плавности появления
            setTimeout(() => {
                mainContent.style.opacity = '1';
                // Запускаем эффект печатной машинки
                typeWriter(message, 0);
                // Запускаем сакуру
                initSakura();
            }, 100);
        }, 1000);
    });

    // 2. Эффект печатной машинки
    function typeWriter(text, i) {
        if (i < text.length) {
            typingTextElement.innerHTML += text.charAt(i);
            setTimeout(() => typeWriter(text, i + 1), 50); // Скорость печати
        }
    }

    // 3. Анимация Сакуры (Падающие лепестки)
    function initSakura() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const petals = [];
        const petalCount = 50; // Количество лепестков

        class Petal {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height - canvas.height;
                this.size = Math.random() * 15 + 10;
                this.speedY = Math.random() * 2 + 1;
                this.speedX = Math.random() * 2 - 1;
                this.rotation = Math.random() * 360;
                this.rotationSpeed = Math.random() * 2 - 1;
            }

            update() {
                this.y += this.speedY;
                this.x += Math.sin(this.y * 0.01) + this.speedX; // Легкое покачивание
                this.rotation += this.rotationSpeed;

                if (this.y > canvas.height) {
                    this.y = -20;
                    this.x = Math.random() * canvas.width;
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation * Math.PI / 180);
                ctx.fillStyle = 'rgba(255, 183, 197, 0.8)'; // Розовый цвет
                ctx.beginPath();
                // Рисуем форму лепестка (упрощенно - эллипс)
                ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        // Создаем массив лепестков
        for (let i = 0; i < petalCount; i++) {
            petals.push(new Petal());
        }

        // Анимационный цикл
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(petal => {
                petal.update();
                petal.draw();
            });
            requestAnimationFrame(animate);
        }

        animate();

        // Обновляем размер канваса при изменении окна
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
});