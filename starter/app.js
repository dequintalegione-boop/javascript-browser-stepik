'use strict';

const game = { title: 'Остров туманов', minPlayers: 2, maxPlayers: 4 };
const button = document.querySelector('#show-game');
const status = document.querySelector('#status');

button.addEventListener('click', () => {
  status.textContent = game.title + ': ' + game.minPlayers + '–' + game.maxPlayers + ' игрока.';
});
