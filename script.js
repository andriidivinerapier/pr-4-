// --- МОДУЛЬ 3: LocalStorage (Тема та Ім'я) ---
const themeBtn = document.getElementById('theme-toggle');
const nameInput = document.getElementById('user-name');

// Перевірка збереженої теми при завантаженні
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const mode = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', mode); // Зберігаємо вибір
});
nameInput.addEventListener('blur', () => {
    if (nameInput.value.length < 2) {
        nameInput.classList.add('invalid');
    } else {
        nameInput.classList.remove('invalid');
        nameInput.classList.add('valid');
    }
});
// Збереження імені у формі
nameInput.value = localStorage.getItem('savedName') || '';
nameInput.addEventListener('input', (e) => {
    localStorage.setItem('savedName', e.target.value);
    // Модуль 5: Проста валідація
    e.target.classList.toggle('valid', e.target.value.length > 2);
});


// --- МОДУЛЬ 1: Fetch API ---
let allUsers = []; // Тут зберігатимемо дані з сервера

async function fetchData() {
    const container = document.getElementById('data-container');
    const loader = document.getElementById('loader');

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error("Помилка завантаження");
        
        allUsers = await response.json();
        renderCards(allUsers);
        initChart(allUsers); // Ініціалізуємо графік після отримання даних
    } catch (error) {
        container.innerHTML = `<p style="color:red">Не вдалося завантажити дані: ${error.message}</p>`;
    } finally {
        loader.style.display = 'none';
    }
}

function renderCards(users) {
    const container = document.getElementById('data-container');
    const notFound = document.getElementById('not-found');
    container.innerHTML = '';

    if (users.length === 0) {
        notFound.style.display = 'block';
        return;
    }
    notFound.style.display = 'none';

    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${user.name}</h3>
            <p>📧 ${user.email}</p>
            <small>📍 ${user.address.city}</small>
        `;
        container.appendChild(card);
    });
}

// --- МОДУЛЬ 2: Динамічний пошук ---
document.getElementById('search-input').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allUsers.filter(user => 
        user.name.toLowerCase().includes(term)
    );
    renderCards(filtered);
});
setInterval(() => {
    document.getElementById('current-time').innerText = new Date().toLocaleTimeString();
}, 1000);
// --- МОДУЛЬ 4: Chart.js (Графік) ---
function initChart(users) {
    const ctx = document.getElementById('myChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Користувачі', 'Інші'],
            datasets: [{
                label: 'Статистика',
                data: [users.length, 10 - users.length],
                backgroundColor: ['#4CAF50', '#ddd']
            }]
        }
    });
}
function initChart(users) {
    const ctx = document.getElementById('myChart').getContext('2d');
    
    // Перевіряємо, чи графік уже існує (щоб не створювати дублікати при оновленні)
    if (window.myChartInstance) {
        window.myChartInstance.destroy();
    }

    window.myChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Користувачі', 'Вільні місця'],
            datasets: [{
                label: 'Статистика',
                data: [users.length, 10 - users.length],
                backgroundColor: ['#4CAF50', '#efefef'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true, // Це тримає графік у межах контейнера
            plugins: {
                legend: {
                    position: 'bottom' // Перенесемо підписи вниз для компактності
                }
            }
        }
    });
}
// Оновлена функція рендеру з логікою "Нічого не знайдено"
function renderCards(users) {
    const container = document.getElementById('data-container');
    const notFound = document.getElementById('not-found');
    
    container.innerHTML = '';

    if (users.length === 0) {
        notFound.style.display = 'block'; // Показуємо напис, якщо масив порожній
    } else {
        notFound.style.display = 'none'; // Ховаємо, якщо є результат
        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${user.name}</h3>
                <p>📧 ${user.email}</p>
                <small>📍 ${user.address.city}</small>
            `;
            container.appendChild(card);
        });
    }
}

// Оновлена функція fetchData з перевіркою мережі
async function fetchData() {
    const container = document.getElementById('data-container');
    const loader = document.getElementById('loader');

    // Перевірка наявності інтернету перед запитом
    if (!navigator.onLine) {
        container.innerHTML = `<div class="error-msg">⚠️ Офлайн. Перевірте з'єднання з інтернетом.</div>`;
        loader.style.display = 'none';
        return;
    }

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error("Сервер не відповідає");
        
        allUsers = await response.json();
        renderCards(allUsers);
        initChart(allUsers);
    } catch (error) {
        // Модуль 5: Обробка помилок
        container.innerHTML = `
            <div style="padding: 20px; background: #fff0f0; border: 1px solid red; border-radius: 8px;">
                <p style="color:red; margin:0;">Помилка: ${error.message}</p>
                <button onclick="fetchData()">Спробувати ще раз</button>
            </div>`;
    } finally {
        loader.style.display = 'none';
    }
}
// Запуск
fetchData();
