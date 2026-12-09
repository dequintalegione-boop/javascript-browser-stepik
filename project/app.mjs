import { games, genres } from './data.mjs';
import { parsePlayers, selectGames } from './catalog.mjs';
import { loadFavorites, saveFavorites } from './storage.mjs';
import { renderCatalog } from './view.mjs';

const form = document.querySelector('#filters');
const list = document.querySelector('#catalog');
const resultStatus = document.querySelector('#results');
const storageStatus = document.querySelector('#storage-status');
const playerField = form.elements.namedItem('players');
const ids = new Set(games.map(game => game.id));

function getStorage() {
  try { return window.localStorage; } catch { return null; }
}
const storage = getStorage();
const favorites = loadFavorites(storage, ids);

function update() {
  const data = new FormData(form);
  let players;
  try {
    players = parsePlayers(String(data.get('players') ?? ''));
  } catch {
    playerField.focus();
    resultStatus.textContent = 'Введите целое число игроков от 1 до 12.';
    return;
  }
  const filters = {
    query: String(data.get('query') ?? ''),
    genre: String(data.get('genre') ?? ''),
    order: String(data.get('order') ?? 'title'),
    players,
    onlyFavorites: data.has('onlyFavorites'),
  };
  const visible = selectGames(games, filters, favorites);
  renderCatalog(list, visible, favorites, genres);
  resultStatus.textContent = visible.length
    ? 'Найдено: ' + visible.length
    : 'Совпадений нет. Измените или сбросьте фильтры.';
}

form.addEventListener('submit', event => { event.preventDefault(); update(); });
form.addEventListener('reset', () => { setTimeout(update, 0); });
list.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest('button[data-favorite-id]');
  if (!button || !list.contains(button)) return;
  const id = button.dataset.favoriteId;
  if (!ids.has(id)) return;
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  storageStatus.textContent = saveFavorites(storage, favorites) ? '' : 'Избранное изменено, но не сохранено на устройстве.';
  update();
  const replacement = [...list.querySelectorAll('button[data-favorite-id]')].find(item => item.dataset.favoriteId === id);
  (replacement ?? form.elements.namedItem('onlyFavorites')).focus();
});
update();
