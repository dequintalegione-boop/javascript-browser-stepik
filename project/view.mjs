export function renderCatalog(list, items, favorites, genres) {
  const fragment = document.createDocumentFragment();
  for (const game of items) {
    const card = document.createElement('li');
    const heading = document.createElement('h2');
    heading.textContent = game.title;
    const details = document.createElement('p');
    details.textContent = genres[game.genre] + ' · ' + game.min + '–' + game.max + ' игроков · ' + game.minutes + ' мин.';
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.favoriteId = game.id;
    button.textContent = 'Избранное: ' + game.title;
    button.setAttribute('aria-pressed', String(favorites.has(game.id)));
    card.append(heading, details, button);
    fragment.append(card);
  }
  list.replaceChildren(fragment);
}
