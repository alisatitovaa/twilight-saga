// script.js - Игра "Угадай способность персонажа"

const characters = [
    {
        name: "Эдвард Каллен",
        image: "🧠✨",
        ability: "Чтение мыслей",
        options: ["Телекинез", "Чтение мыслей", "Управление погодой", "Исцеление"]
    },
    {
        name: "Элис Каллен",
        image: "🔮👗",
        ability: "Видение будущего",
        options: ["Видение прошлого", "Телепортация", "Видение будущего", "Невидимость"]
    },
    {
        name: "Джаспер Хейл",
        image: "💪🧠",
        ability: "Контроль эмоций",
        options: ["Контроль эмоций", "Управление огнём", "Сверхскорость", "Иллюзии"]
    },
    {
        name: "Розали Хейл",
        image: "💎✨",
        ability: "Сверхъестественная красота",
        options: ["Гипноз", "Сверхъестественная красота", "Чтение мыслей", "Левитация"]
    },
    {
        name: "Эмметт Каллен",
        image: "⚡💪",
        ability: "Сверхчеловеческая сила",
        options: ["Сверхскорость", "Неуязвимость", "Сверхчеловеческая сила", "Регенерация"]
    },
    {
        name: "Белла Свон (как вампир)",
        image: "🛡️👧",
        ability: "Ментальный щит",
        options: ["Ментальный щит", "Телепатия", "Невидимость", "Предвидение"]
    },
    {
        name: "Джейн Вольтури",
        image: "🔮🔥",
        ability: "Иллюзия боли",
        options: ["Огонь на расстоянии", "Иллюзия боли", "Паралич", "Сон"]
    },
    {
        name: "Алек Вольтури",
        image: "🌑⚡",
        ability: "Лишение чувств",
        options: ["Лишение чувств", "Телепортация", "Управление тьмой", "Невидимость"]
    },
    {
        name: "Карлайл Каллен",
        image: "👨‍⚕️✨",
        ability: "Исцеление других",
        options: ["Исцеление других", "Бессмертие", "Сострадание", "Мудрость"]
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    const character = characters[currentQuestion];
    document.getElementById('character-img').textContent = character.image;
    document.getElementById('character-name').textContent = character.name;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    character.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option, btn);
        optionsContainer.appendChild(btn);
    });
    
    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').style.color = '#53a5bd';
    answered = false;
    
    // Сбрасываем стили кнопок
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.style.background = '#174964';
        btn.style.color = '#e0f0f5';
    });
}

function checkAnswer(selected, buttonElement) {
    if (answered) {
        document.getElementById('feedback').textContent = '👆 Нажми "Следующий персонаж", чтобы продолжить!';
        return;
    }
    
    const character = characters[currentQuestion];
    const isCorrect = selected === character.ability;
    
    if (isCorrect) {
        score++;
        document.getElementById('feedback').textContent = '✅ Правильно! +1 очко';
        document.getElementById('feedback').style.color = '#53a5bd';
        buttonElement.style.background = '#53a5bd';
        buttonElement.style.color = '#050d10';
    } else {
        document.getElementById('feedback').textContent = `❌ Неправильно! Правильный ответ: ${character.ability}`;
        document.getElementById('feedback').style.color = '#ff9f6e';
        buttonElement.style.background = '#5a2a2a';
        
        // Подсвечиваем правильный ответ
        document.querySelectorAll('.option-btn').forEach(btn => {
            if (btn.textContent === character.ability) {
                btn.style.background = '#53a5bd';
                btn.style.color = '#050d10';
            }
        });
    }
    
    document.getElementById('score').textContent = `Счёт: ${score} из ${currentQuestion + 1}`;
    answered = true;
}

function nextCharacter() {
    if (currentQuestion + 1 < characters.length) {
        currentQuestion++;
        loadQuestion();
    } else {
        // Игра завершена
        const total = characters.length;
        const percentage = Math.round((score / total) * 100);
        let message = '';
        
        if (percentage === 100) message = '🌟 Идеально! Ты истинный фанат Сумерек! 🌟';
        else if (percentage >= 70) message = '🎉 Отлично! Ты хорошо знаешь вселенную! 🎉';
        else if (percentage >= 50) message = '👍 Неплохо! Пересмотри сагу ещё раз 😉';
        else message = '📚 Похоже, тебе стоит перечитать книги и пересмотреть фильмы!';
        
        document.getElementById('feedback').innerHTML = `✨ Игра завершена! ✨<br>Твой результат: ${score} из ${total} (${percentage}%)<br>${message}`;
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('game-title').innerHTML = '🏆 Игра пройдена! 🏆';
    }
}

// Запуск игры при загрузке
document.addEventListener('DOMContentLoaded', () => {
    loadQuestion();
});

// Обновляем счёт при загрузке
function updateScoreDisplay() {
    document.getElementById('score').textContent = `Счёт: ${score} из ${currentQuestion + 1}`;
}