// db.js - Pangkalan Data Tempatan JomExplore Malaysia (Pengganti SQLite)
const DB_USERS_KEY = "je_users";
const DB_SCORES_KEY = "je_scores";

// Jadual: users (user_id, username, password)
function ambilUsers() {
  return JSON.parse(localStorage.getItem(DB_USERS_KEY) || "[]");
}

function simpanUser(username, password) {
  const users = ambilUsers();
  users.push({
    user_id: users.length + 1,
    username: username,
    password: password
  });
  localStorage.setItem(DB_USERS_KEY, JSON.stringify(users));
}

function semakUsernameWujud(username) {
  return ambilUsers().some(u => u.username === username);
}

function sahkanLogin(username, password) {
  return ambilUsers().find(u => u.username === username && u.password === password);
}

// Jadual: scores (score_id, username, score, total_question)
function ambilSemuaMarkah() {
  return JSON.parse(localStorage.getItem(DB_SCORES_KEY) || "[]");
}

function simpanMarkah(username, score, total) {
  const scores = ambilSemuaMarkah();
  scores.push({
    score_id: scores.length + 1,
    username: username,
    score: score,
    total_question: total
  });
  localStorage.setItem(DB_SCORES_KEY, JSON.stringify(scores));
}