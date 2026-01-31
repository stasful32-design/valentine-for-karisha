const START_DATE = new Date("2026-01-11"); 
// ⬆️ поменяй на ВАШУ дату знакомства
const app = document.getElementById("app");
const music = document.getElementById("music");
let muted = false;
const name = "Кариша";
let loveCount = 0;

const PASSWORD = "кариша"; // можешь сменить
const TODAY = new Date();
const isValentine = TODAY.getDate() === 14 && TODAY.getMonth() === 1;

/* ---------- Рендер ---------- */
function render(html) {
    app.classList.remove("fade");
    void app.offsetWidth;
    app.classList.add("fade");
    app.innerHTML = html;
    app.classList.add("breathe");
}

/* ---------- Тема ---------- */
function applyTheme(saved) {
    if (saved === "night") document.body.classList.add("night");
}
applyTheme(localStorage.getItem("theme"));

function toggleNight() {
    document.body.classList.toggle("night");
    localStorage.setItem("theme", document.body.classList.contains("night") ? "night" : "day");
}

/* ---------- Авто-ночь ---------- */
(function autoNight(){
    const h = new Date().getHours();
    if ((h >= 22 || h < 6) && !localStorage.getItem("theme")) {
        document.body.classList.add("night");
    }
    music.volume = document.body.classList.contains("night") ? 0.3 : 0.6;
})();

/* ---------- Старт ---------- */
render(`
    <h1>${isValentine ? "С 14 февраля 🤍" : "Для тебя 🤍"}</h1>
    <p>
        Этот маленький сайт —<br>
        только для тебя, Кариша
    </p>
    <button class="btn" onclick="start()">Открыть 💌</button>
`);

function start() {
    music.play();
    menu();
}

/* ---------- Меню ---------- */
function menu() {
    render(`
        <h2>Кариша 🤍</h2>
        <p>Здесь — то, что я бережно храню</p>
        <button class="btn" onclick="love()">Почему ты особенная</button>
        <button class="btn" onclick="memory()">Тёплые воспоминания</button>
        <button class="btn" onclick="gallery()">Немного нас 📸</button>
        <button class="btn" onclick="promise()">Моё тихое обещание</button>
        <button class="btn" onclick="days()">Сколько мы вместе 🤍</button>
        <button class="btn" onclick="final()">Последняя страница 🤍</button>
        <button class="secret" onclick="lock()">🔒 Секрет</button>
        <button class="secret" onclick="toggleNight()">🌙</button>
        <button class="secret" onclick="toggleMusic()">🔊 / 🔇</button>
    `);
}

/* ---------- Экраны ---------- */
function love() {
    render(`
        <h2>Почему ты особенная 🤍</h2>
        <p>
            Ты — спокойствие и тепло.<br>
            С тобой внутри тише<br>
            и светлее.
        </p>
        <button class="btn" onclick="countLove()">Насколько сильно?</button>
        <button class="btn" onclick="menu()">Назад</button>
    `);
}

function countLove() {
    loveCount += 111;
    render(`
        <h2>Я люблю тебя на</h2>
        <div class="counter">${loveCount}% 🤍</div>
        <p>И это без конца</p>
        <button class="btn" onclick="menu()">Назад</button>
    `);
}

function memory() {
    render(`
        <h2>Тёплые моменты</h2>
        <p>
            Там, где мы просто рядом,<br>
            мне всегда хорошо.
        </p>
        <button class="btn" onclick="menu()">Назад</button>
    `);
}

function gallery() {
    render(`
        <h2>Немного нас 📸</h2>
        <div class="gallery">
            <img src="1.jpg">
            <img src="2.jpg">
            <img src="3.jpg">
        </div>
        <button class="btn" onclick="menu()">Назад</button>
    `);
}

function promise() {
    render(`
        <h2>Моё обещание</h2>
        <p>
            Я буду рядом.<br>
            Спокойно и надёжно.<br>
            Всегда.
        </p>
        <button class="btn" onclick="menu()">Назад</button>
    `);
}

function final() {
    render(`
        <h1>Кариша 🤍</h1>
        <p>
            Ты — важная часть моей жизни.<br><br>
            Не только сегодня.<br>
            Не только 14 февраля.<br><br>
            Всегда.
        </p>
        <button class="btn" onclick="menu()">Вернуться</button>
    `);
}

/* ---------- Секрет ---------- */
function lock() {
    render(`
        <h2>🔒 Секрет</h2>
        <p class="lock">Подсказка: твоё имя</p>
        <input id="pass" placeholder="Пароль">
        <button class="btn" onclick="unlock()">Открыть</button>
        <button class="btn" onclick="menu()">Назад</button>
    `);
}

function unlock() {
    const v = document.getElementById("pass").value.toLowerCase().trim();
    if (v === PASSWORD) {
        render(`
            <h1>🤍</h1>
            <p>
                Я люблю тебя тихо,<br>
                глубоко и по-настоящему.
            </p>
            <button class="btn" onclick="menu()">Назад</button>
        `);
    } else {
        lock();
    }
}

/* ---------- Частицы ---------- */
function particle() {
    const night = document.body.classList.contains("night");
    const el = document.createElement("div");
    el.className = night ? "star" : "heart";
    el.innerHTML = night ? "✦" : "🤍";
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = night ? (Math.random()*8+8)+"px" : (Math.random()*16+12)+"px";
    el.style.animationDuration = night ? (Math.random()*6+6)+"s" : (Math.random()*4+5)+"s";
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),12000);
}
setInterval(particle, 400);
function toggleMusic() {
    muted = !muted;
    music.muted = muted;
}
function daysTogether() {
    const now = new Date();
    const diff = now - START_DATE;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}
function days() {
    render(`
        <h2>Мы вместе уже</h2>
        <div class="counter">${daysTogether()} дней 🤍</div>
        <p>
            И каждый из них<br>
            мне по-своему дорог
        </p>
        <button class="btn" onclick="menu()">Назад</button>
    `);
}
