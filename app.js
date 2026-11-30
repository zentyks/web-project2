const API = "https://dummyjson.com/quotes/random";
const STORAGE_KEY = "saved_quotes";

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newBtn = document.getElementById("newBtn");
const saveBtn = document.getElementById("saveBtn");
const favList = document.getElementById("favList");
const favCount = document.getElementById("favCount");

let currentQuote = null;
let favorites = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// 1. Получить случайную цитату с REST API
async function getQuote() {
  quoteText.textContent = "Загрузка...";
  quoteAuthor.textContent = "";

  const res = await fetch(API);
  const data = await res.json();

  currentQuote = data;
  quoteText.textContent = `«${data.quote}»`;
  quoteAuthor.textContent = `— ${data.author}`;
}

// 2. Сохранить текущую цитату в localStorage
function saveFavorite() {
  if (!currentQuote) return;
  if (favorites.some(q => q.id === currentQuote.id)) return;

  favorites.unshift(currentQuote);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  renderFavorites();
}

// 3. Отрисовать список избранного
function renderFavorites() {
  favCount.textContent = favorites.length;
  favList.innerHTML = "";

  favorites.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="fav-info">
        «${item.quote}»
        <span>— ${item.author}</span>
      </div>
    `;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Удалить";
    delBtn.className = "remove-btn";
    delBtn.onclick = () => {
      favorites = favorites.filter(q => q.id !== item.id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
      renderFavorites();
    };

    li.appendChild(delBtn);
    favList.appendChild(li);
  });
}

newBtn.onclick = getQuote;
saveBtn.onclick = saveFavorite;

renderFavorites();
getQuote();