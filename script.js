// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Элементы
    const mapBtn = document.getElementById('mapBtn');
    const mapModal = document.getElementById('mapModal');
    const closeModal = document.querySelector('.close-modal');
    const rsvpForm = document.getElementById('rsvpForm');
    const confirmedCount = document.getElementById('confirmedCount');
    const musicBtn = document.getElementById('musicBtn');
    const weddingMusic = document.getElementById('weddingMusic');
    const notification = document.getElementById('notification');
    
    // Счетчик подтвержденных гостей (используем localStorage)
    let confirmedGuests = localStorage.getItem('confirmedGuests') || 0;
    confirmedCount.textContent = confirmedGuests;
    
    // Инициализация музыки
    const musicTracks = [
        'https://assets.mixkit.co/music/preview/mixkit-romantic-sunset-687.mp3',
        'https://assets.mixkit.co/music/preview/mixkit-a-little-bit-of-love-520.mp3'
    ];
    
    // Выбираем случайный трек
    const randomTrack = musicTracks[Math.floor(Math.random() * musicTracks.length)];
    weddingMusic.src = randomTrack;
    
    // Переменная для отслеживания состояния музыки
    let isPlaying = false;
    
    // ========== ФУНКЦИИ ==========
    
    // Показать уведомление
    function showNotification(message, type = 'success') {
        notification.textContent = message;
        notification.className = 'notification';
        notification.classList.add('show');
        notification.style.background = type === 'success' ? '#4CAF50' : 
                                       type === 'error' ? '#f44336' : '#d4af37';
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    // Анимация счетчика
    function animateCounter(newValue) {
        const current = parseInt(confirmedCount.textContent);
        const increment = newValue > current ? 1 : -1;
        let count = current;
        
        const timer = setInterval(() => {
            count += increment;
            confirmedCount.textContent = count;
            
            if (count === newValue) {
                clearInterval(timer);
            }
        }, 50);
    }
    
    // ========== ОБРАБОТЧИКИ СОБЫТИЙ ==========
    
    // Открытие модального окна с картой
    mapBtn.addEventListener('click', function() {
        mapModal.style.display = 'flex';
        showNotification('Открывается карта места проведения', 'info');
    });
    
    // Закрытие модального окна
    closeModal.addEventListener('click', function() {
        mapModal.style.display = 'none';
    });
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', function(event) {
        if (event.target === mapModal) {
            mapModal.style.display = 'none';
        }
    });
    
    // Обработка формы RSVP
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const attendance = document.getElementById('attendance').value;
        const message = document.getElementById('message').value;
        
        // В реальном приложении здесь будет отправка на сервер
        // Для демонстрации сохраняем в localStorage
        
        // Создаем объект с ответом
        const response = {
            name: name,
            email: email,
            attendance: attendance,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        // Получаем существующие ответы или создаем новый массив
        let responses = JSON.parse(localStorage.getItem('weddingResponses')) || [];
        responses.push(response);
        
        // Сохраняем в localStorage
        localStorage.setItem('weddingResponses', JSON.stringify(responses));
        
        // Обновляем счетчик, если гость подтвердил участие
        if (attendance === 'yes') {
            confirmedGuests++;
            localStorage.setItem('confirmedGuests', confirmedGuests);
            animateCounter(confirmedGuests);
        }
        
        // Показываем сообщение
        let messageText = '';
        switch(attendance) {
            case 'yes':
                messageText = `Спасибо, ${name}! Ждем вас с нетерпением!`;
                break;
            case 'no':
                messageText = `Спасибо за ответ, ${name}. Будем скучать!`;
                break;
            case 'maybe':
                messageText = `Спасибо, ${name}. Надеемся увидеть вас!`;
                break;
        }
        
        showNotification(messageText, 'success');
        
        // Очищаем форму
        rsvpForm.reset();
        
        // В реальном приложении здесь можно отправить данные на сервер
        console.log('Ответ сохранен:', response);
    });
    
    // Управление музыкой
    musicBtn.addEventListener('click', function() {
        if (!isPlaying) {
            weddingMusic.play()
                .then(() => {
                    isPlaying = true;
                    musicBtn.innerHTML = '<i class="fas fa-pause"></i> Пауза';
                    musicBtn.style.background = '#d4af37';
                    musicBtn.style.color = 'white';
                })
                .catch(error => {
                    console.log('Автовоспроизведение заблокировано:', error);
                    showNotification('Нажмите на кнопку еще раз для включения музыки', 'info');
                });
        } else {
            weddingMusic.pause();
            isPlaying = false;
            musicBtn.innerHTML = '<i class="fas fa-play"></i> Фоновая музыка';
            musicBtn.style.background = 'transparent';
            musicBtn.style.color = '#d4af37';
        }
    });
    
    // Автоматическое воспроизведение музыки при взаимодействии
    document.addEventListener('click', function initAudio() {
        if (!isPlaying && weddingMusic.paused) {
            weddingMusic.play()
                .then(() => {
                    isPlaying = true;
                    musicBtn.innerHTML = '<i class="fas fa-pause"></i> Пауза';
                    musicBtn.style.background = '#d4af37';
                    musicBtn.style.color = 'white';
                })
                .catch(e => console.log('Автовоспроизведение не разрешено'));
            
            // Удаляем обработчик после первой попытки
            document.removeEventListener('click', initAudio);
        }
    });
    
    // Анимация лепестков при движении мыши
    document.addEventListener('mousemove', function(e) {
        const petals = document.querySelector('.petals');
        const x = (e.clientX / window.innerWidth) * 20;
        const y = (e.clientY / window.innerHeight) * 20;
        
        petals.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    // Имитация получения новых подтверждений (для демонстрации)
    setInterval(() => {
        // Только для демо - случайное обновление счетчика
        if (Math.random() > 0.95 && confirmedGuests < 100) {
            confirmedGuests++;
            localStorage.setItem('confirmedGuests', confirmedGuests);
            animateCounter(confirmedGuests);
            showNotification('Новый гость подтвердил участие!', 'success');
        }
    }, 30000);
    
    // Показываем приветственное сообщение
    setTimeout(() => {
        showNotification('Добро пожаловать на наше свадебное приглашение!', 'info');
    }, 1000);
});