import assert from 'node:assert/strict';
import test from 'node:test';
import { games } from './data.mjs';
import { normalize, parsePlayers, selectGames } from './catalog.mjs';
import { KEY, loadFavorites, saveFavorites } from './storage.mjs';

const defaults = { query: '', genre: '', players: null, order: 'title', onlyFavorites: false };
const ids = new Set(games.map(game => game.id));
const selected = (filters = {}, favorites = new Set()) =>
  selectGames(games, { ...defaults, ...filters }, favorites).map(game => game.id);

test('нормализация и пустой запрос', () => { assert.equal(normalize('  МОСТЫ '), 'мосты'); assert.equal(selected().length, games.length); });
test('совместное применение жанра, названия и числа игроков', () => {
  assert.deepEqual(selected({ query: ' ТУМАНОВ ', genre: 'strategy', players: 2 }), ['mist']);
  assert.deepEqual(selected({ query: ' ТУМАНОВ ', genre: 'party', players: 2 }), []);
});
test('обе границы количества игроков включены', () => {
  assert.deepEqual(selected({ query:'мосты', players:3 }), ['bridges']);
  assert.deepEqual(selected({ query:'мосты', players:6 }), ['bridges']);
  assert.deepEqual(selected({ query:'мосты', players:7 }), []);
});
test('сортировка по длительности и сохранность исходного порядка', () => {
  const before = games.map(g => g.id);
  assert.deepEqual(selected({ order:'duration' }), ['signal','snow','train','word','bridges','mist']);
  assert.deepEqual(games.map(g => g.id), before);
});
test('фильтр избранного', () => { assert.deepEqual(selected({ onlyFavorites:true }, new Set(['signal'])), ['signal']); });
test('проверка пустого, дробного и недопустимого ввода игрока', () => {
  assert.equal(parsePlayers(' '),null);
  assert.equal(parsePlayers('12'),12);
  for(const s of ['0','13','-1','1.5','NaN']) assert.throws(() => parsePlayers(s), RangeError);
});
test('хранилище: запись и восстановление', () => {
  const backing = new Map(), storage = { getItem: key => backing.get(key) ?? null, setItem: (key, val) => backing.set(key,val) };
  assert.equal(saveFavorites(storage, new Set(['mist'])), true);
  assert.equal(backing.get(KEY), '["mist"]');
  assert.deepEqual([...loadFavorites(storage, ids)], ['mist']);
});
test('неизвестные ID, дубли, повреждённые записи', () => {
  assert.deepEqual([...loadFavorites({ getItem: () => '["mist","mist","missing",4]' }, ids)], ['mist']);
  for(const payload of ['{','{}','null']) assert.equal(loadFavorites({ getItem: () => payload }, ids).size,0);
});
test('отключённое хранилище не ломает каталог', () => {
  assert.equal(loadFavorites(null, ids).size,0);
  assert.equal(saveFavorites(null, ids),false);
});
