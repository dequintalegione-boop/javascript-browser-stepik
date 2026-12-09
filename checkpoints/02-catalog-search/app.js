'use strict';

const games = [
  { id: 'fog', title: 'Остров туманов', genre: 'strategy', duration: 75 },
  { id: 'bridge', title: 'Мосты', genre: 'strategy', duration: 45 },
  { id: 'signal', title: 'Лови сигнал', genre: 'party', duration: 20 },
  { id: 'expedition', title: 'Снежная экспедиция', genre: 'party', duration: 30 },
];

const form = document.querySelector('#filters');
const list = document.querySelector('#games');
const status = document.querySelector('#status');

function normalize(text) {
  return text.trim().toLowerCase();
}

function selectGames(fullList, settings) {
  const query = normalize(settings.query);
  const selected = fullList.filter((game) => {
    const titleMatches = normalize(game.title).includes(query);
    const genreMatches = settings.genre === '' || game.genre === settings.genre;
    return titleMatches && genreMatches;
  });
  const titleOrder = (a, b) => a.title.localeCompare(b.title, 'ru');
  if (settings.order === 'duration') {
    return selected.sort((a, b) => a.duration - b.duration || titleOrder(a, b));
  }
  return selected.sort(titleOrder);
}

function renderGames(visible) {
  list.replaceChildren();
  for (const game of visible) {
    const li = document.createElement('li');
    li.dataset.gameId = game.id;
    li.textContent = game.title + ' · ' + game.duration + ' мин.';
    list.append(li);
  }
  status.textContent = visible.length
    ? 'Найдено: ' + visible.length
    : 'Совпадений нет. Измените или сбросьте фильтры.';
}

function update() {
  const data = new FormData(form);
  const settings = { query: data.get('query'), genre: data.get('genre'), order: data.get('order') };
  renderGames(selectGames(games, settings));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  update();
});
document.querySelector('#clear').addEventListener('click', () => {
  form.reset();
  update();
});
update();
