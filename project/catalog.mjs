export const normalize = (text) => text.trim().toLocaleLowerCase('ru');

export function parsePlayers(raw) {
  const clean = raw.trim();
  if (clean === '') return null;
  const count = Number(clean);
  if (!Number.isInteger(count) || count < 1 || count > 12) throw new RangeError('От 1 до 12 игроков');
  return count;
}

export function selectGames(items, filters, favorites) {
  const query = normalize(filters.query);
  const selected = items.filter((game) => {
    const titleMatches = normalize(game.title).includes(query);
    const genreMatches = filters.genre === '' || game.genre === filters.genre;
    const playersMatch = filters.players === null || (game.min <= filters.players && filters.players <= game.max);
    const favoriteMatches = !filters.onlyFavorites || favorites.has(game.id);
    return titleMatches && genreMatches && playersMatch && favoriteMatches;
  });
  const titleOrder = (a, b) => a.title.localeCompare(b.title, 'ru');
  if (filters.order === 'duration') return selected.sort((a, b) => a.minutes - b.minutes || titleOrder(a, b));
  return selected.sort(titleOrder);
}
