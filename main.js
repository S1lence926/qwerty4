// =============================================
// ЧАСТЬ 1: ТЕОРЕТИЧЕСКАЯ
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Показываем теоретические ответы
    const theoryAnswers = document.getElementById('theoryAnswers');
    theoryAnswers.innerHTML = `
        <h3>Ответы на теоретические вопросы:</h3>
        <p><strong>1. Что такое localStorage?</strong><br>
        localStorage - это встроенное в браузер хранилище, которое позволяет сохранять данные в виде пар "ключ-значение" на стороне клиента.</p>
        
        <p><strong>2. Чем отличается от sessionStorage?</strong><br>
        sessionStorage очищается при закрытии вкладки, а localStorage сохраняет данные даже после закрытия браузера.</p>
        
        <p><strong>3. Почему данные не пропадают после перезагрузки?</strong><br>
        Потому что данные хранятся в файловой системе браузера и привязаны к домену, а не к сессии.</p>
        
        <h3>Примеры кода:</h3>
        <pre>
// Сохранение
localStorage.setItem('ключ', 'значение');

// Получение
const value = localStorage.getItem('ключ');

// Удаление
localStorage.removeItem('ключ');</pre>
    `;
});

// =============================================
// ЗАДАНИЕ 1: СЧЁТЧИК ПОСЕЩЕНИЙ
// =============================================

function updateVisitCounter() {
    // Получаем текущее значение счётчика
    let visitCount = localStorage.getItem('visitCount');
    
    // Если счётчика нет - создаём (первый визит)
    if (visitCount === null) {
        visitCount = 1;
    } else {
        // Увеличиваем счётчик
        visitCount = parseInt(visitCount) + 1;
    }
    
    // Сохраняем новое значение
    localStorage.setItem('visitCount', visitCount.toString());
    
    // Показываем пользователю
    document.getElementById('visitCounter').textContent = 
        `Вы открывали эту страницу ${visitCount} раз.`;
}

// =============================================
// ЗАДАНИЕ 2: ЛЮБИМАЯ ЦИТАТА
// =============================================

function saveQuote() {
    const quoteInput = document.getElementById('quoteInput');
    const quote = quoteInput.value.trim();
    
    if (quote) {
        // Сохраняем цитату
        localStorage.setItem('favoriteQuote', quote);
        showSavedQuote();
        quoteInput.value = ''; // Очищаем поле ввода
        alert('Цитата сохранена!');
    } else {
        alert('Пожалуйста, введите цитату');
    }
}

function clearQuote() {
    // Удаляем цитату
    localStorage.removeItem('favoriteQuote');
    showSavedQuote();
    alert('Цитата удалена!');
}

function showSavedQuote() {
    const savedQuoteDiv = document.getElementById('savedQuote');
    const quote = localStorage.getItem('favoriteQuote');
    
    if (quote) {
        savedQuoteDiv.innerHTML = `<strong>Твоя цитата:</strong> "${quote}"`;
    } else {
        savedQuoteDiv.innerHTML = 'Цитата ещё не сохранена';
    }
}

// =============================================
// ЗАДАНИЕ 3: МИНИ-ПРИЛОЖЕНИЕ «ЗАМЕТКИ»
// =============================================

function getNotes() {
    // Получаем заметки из localStorage
    const notesJSON = localStorage.getItem('notes');
    
    // Если заметок нет - возвращаем пустой массив
    if (notesJSON === null) {
        return [];
    }
    
    // Преобразуем JSON обратно в массив
    return JSON.parse(notesJSON);
}

function saveNotes(notes) {
    // Сохраняем массив заметок как JSON
    localStorage.setItem('notes', JSON.stringify(notes));
}

function addNote() {
    const noteInput = document.getElementById('noteInput');
    const text = noteInput.value.trim();
    
    if (text) {
        // Получаем текущие заметки
        const notes = getNotes();
        
        // Добавляем новую заметку с уникальным ID
        const newNote = {
            id: Date.now(), // Используем timestamp как ID
            text: text,
            date: new Date().toLocaleString()
        };
        
        notes.push(newNote);
        
        // Сохраняем обновлённый список
        saveNotes(notes);
        
        // Обновляем отображение
        displayNotes();
        
        // Очищаем поле ввода
        noteInput.value = '';
    } else {
        alert('Пожалуйста, введите текст заметки');
    }
}

function deleteNote(noteId) {
    // Получаем текущие заметки
    const notes = getNotes();
    
    // Фильтруем массив, удаляя заметку с указанным ID
    const updatedNotes = notes.filter(note => note.id !== noteId);
    
    // Сохраняем обновлённый список
    saveNotes(updatedNotes);
    
    // Обновляем отображение
    displayNotes();
}

function displayNotes() {
    const notesList = document.getElementById('notesList');
    const notes = getNotes();
    
    if (notes.length === 0) {
        notesList.innerHTML = '<li>Заметок пока нет</li>';
        return;
    }
    
    // Создаём HTML для каждой заметки
    notesList.innerHTML = notes.map(note => `
        <li class="note-item">
            <div>
                <strong>${note.text}</strong><br>
                <small>Создано: ${note.date}</small>
            </div>
            <button class="delete-btn" onclick="deleteNote(${note.id})">Удалить</button>
        </li>
    `).join('');
}

// =============================================
// ЗАДАНИЕ 4: ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ
// =============================================

function setTheme(theme) {
    // Сохраняем выбранную тему
    localStorage.setItem('theme', theme);
    
    // Применяем тему
    applyTheme(theme);
}

function applyTheme(theme) {
    const body = document.body;
    const themeDisplay = document.getElementById('currentTheme');
    
    // Удаляем предыдущие классы темы
    body.classList.remove('light-theme', 'dark-theme');
    
    // Добавляем новый класс
    body.classList.add(theme + '-theme');
    
    // Показываем текущую тему
    themeDisplay.textContent = theme === 'light' ? 'Светлая' : 'Тёмная';
}

// =============================================
// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Задание 1: Счётчик посещений
    updateVisitCounter();
    
    // Задание 2: Показываем сохранённую цитату
    showSavedQuote();
    
    // Задание 3: Показываем сохранённые заметки
    displayNotes();
    
    // Задание 4: Восстанавливаем тему
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
});

// =============================================
// ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ (для удобства)
// =============================================

// Функция для очистки ВСЕХ данных (для тестирования)
function clearAllData() {
    if (confirm('Вы уверены, что хотите удалить ВСЕ данные?')) {
        localStorage.clear();
        alert('Все данные очищены! Страница перезагрузится.');
        location.reload();
    }
}

// Добавляем кнопку очистки в конец страницы
document.addEventListener('DOMContentLoaded', function() {
    const clearButton = document.createElement('button');
    clearButton.textContent = '🧹 Очистить все данные (для теста)';
    clearButton.onclick = clearAllData;
    clearButton.style.backgroundColor = '#6c757d';
    clearButton.style.marginTop = '20px';
    document.body.appendChild(clearButton);
});