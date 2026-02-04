const hearts = document.querySelector('.hearts');
const message = document.getElementById('message');
const title = document.getElementById('title');

let current = 0;
let currentHeartColor = "❤️";

const scenes = [
  {
    title: "💖 С 14 Февраля! 💖",
    titleColor: "#ffffff",
    text: "У меня есть кое-что важное для тебя…",
    textColor: "#ffffff",
    background: "linear-gradient(135deg, #422d31, #784a58)",
    heart: "💘"
  },
  {
    title: "✨ Немного магии ✨",
    titleColor: "#ffffff",
    text: "Ты делаешь мои дни светлее и мне захотелось хоть как-то тебя порадовать)💫",
    textColor: "#ffffff",
    background: "linear-gradient(135deg, #ff5f8a, #ff9ec4)",
    heart: "❤️"
  },
  {
    title: "💚 Я безумно рад 💚",
    titleColor: "#fff0f5",
    text: "Мне было очень приятно с тобой проводить время. Хоть мы не так много общаемся, но я ценил каждую минуту 🤍",
    textColor: "#ffffff",
    background: "linear-gradient(135deg, #5f6fca, #e53395)",
    heart: "💜"
  },
  {
    title: "❔ Что ❔",
    titleColor: "#fff0f5",
    text: "Что бы я делал, если бы не случайность. Скорее всего, я все это время страдал бы полной фигней хех 💔",
    textColor: "#ffffff",
    background: "linear-gradient(135deg, #add751, #1e81b2)",
    heart: "❤️‍🔥"
  },
   {
    title: "🐭 Познакомился 🐭",
    titleColor: "#fff0f5",
    text: "Хоть мы и не сразу нашли общий язык, но каждое мое действие было искренним❤️‍🩹",
    textColor: "#ffffff",
    background: "linear-gradient(135deg, #e7a52b, #1a7721)",
    heart: "💟"
  },
    {
    title: "💝 С тобой! 💝",
    titleColor: "#ff0606",
    text: "В этой валентинке много местоимений я, меня, мое. Но ключевую роль тут сыграла ты. Общение с тобой было действительно настоящим и очень живым. Даже если оно когда-то прекратится, спасибо тебе за эти моменты)",
    textColor: "#ff0606",
    background: "linear-gradient(135deg, #ffffff, #ffffff)",
    heart: "💓"
  },
];

/* ===== ПРИМЕНЯЕМ СЦЕНУ ===== */
function applyScene(scene) {
  title.innerHTML = scene.title;
  title.style.color = scene.titleColor;

  message.innerHTML = scene.text;
  message.style.color = scene.textColor;

  document.body.style.background = scene.background;
  currentHeartColor = scene.heart;
}

/* ===== КНОПКА ===== */
function showLove() {
  current = (current + 1) % scenes.length;
  applyScene(scenes[current]);
}

/* ===== СРАЗУ ЗАДАЁМ СТАРТОВЫЙ ФОН ===== */
applyScene(scenes[0]);

/* ===== СЕРДЕЧКИ ===== */
function createHeart() {
  const heart = document.createElement('span');
  heart.innerHTML = currentHeartColor;
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
  heart.style.animationDuration = (Math.random() * 3 + 4) + 's';

  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 250);
