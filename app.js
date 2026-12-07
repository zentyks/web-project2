const API = "https://dummyjson.com/quotes?limit=0";
const STORAGE_KEY = "saved_quotes";

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newBtn = document.getElementById("newBtn");
const saveBtn = document.getElementById("saveBtn");
const favList = document.getElementById("favList");
const favCount = document.getElementById("favCount");

let currentQuote = null;
let allQuotes = [];

let favorites = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Display a quote on the page
function showQuote(quote) {
  currentQuote = quote;

  quoteText.textContent = `“${quote.quote}”`;
  quoteAuthor.textContent = `— ${quote.author}`;
}

// Load all available quotes from API
async function loadQuotes() {
  try {
    quoteText.textContent = "Loading quotes...";
    quoteAuthor.textContent = "";

    const response = await fetch(API);

    if (!response.ok) {
      throw new Error("Failed to load quotes");
    }

    const data = await response.json();

    allQuotes = data.quotes;

    if (allQuotes.length === 0) {
      throw new Error("No quotes found");
    }

    getQuote();

  } catch (error) {
    quoteText.textContent = "Unable to load quotes. Please try again.";
    console.error(error);
  }
}

// Get a random quote
function getQuote() {
  if (allQuotes.length === 0) return;

  const randomIndex = Math.floor(Math.random() * allQuotes.length);
  const randomQuote = allQuotes[randomIndex];

  showQuote(randomQuote);
}

// Get another quote from the same author
function getAuthorQuote(author) {
  const authorQuotes = allQuotes.filter(quote =>
    quote.author === author && quote.id !== currentQuote.id
  );

  if (authorQuotes.length === 0) {
    alert("No other quotes found for this author.");
    return;
  }

  const randomIndex = Math.floor(Math.random() * authorQuotes.length);

  showQuote(authorQuotes[randomIndex]);
}

// Save current quote to favorites
function saveFavorite() {
  if (!currentQuote) return;

  const alreadySaved = favorites.some(
    quote => quote.id === currentQuote.id
  );

  if (alreadySaved) {
    alert("This quote is already in your favorites!");
    return;
  }

  favorites.unshift(currentQuote);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));

  renderFavorites();
}

// Display favorites
function renderFavorites() {
  favCount.textContent = favorites.length;
  favList.innerHTML = "";

  favorites.forEach(item => {
    const li = document.createElement("li");

    const info = document.createElement("div");
    info.className = "fav-info";

    const text = document.createElement("div");
    text.textContent = `“${item.quote}”`;

    const author = document.createElement("span");
    author.textContent = `— ${item.author}`;
    author.style.cursor = "pointer";

    // Click author to get another quote by the same author
    author.addEventListener("click", () => {
      getAuthorQuote(item.author);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    info.appendChild(text);
    info.appendChild(author);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "remove-btn";

    deleteBtn.addEventListener("click", () => {
      favorites = favorites.filter(
        quote => quote.id !== item.id
      );

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
      );

      renderFavorites();
    });

    li.appendChild(info);
    li.appendChild(deleteBtn);

    favList.appendChild(li);
  });
}

// Button events
newBtn.addEventListener("click", getQuote);
saveBtn.addEventListener("click", saveFavorite);

// Click on current author
quoteAuthor.addEventListener("click", () => {
  if (currentQuote) {
    getAuthorQuote(currentQuote.author);
  }
});

// Start application
renderFavorites();
loadQuotes();
