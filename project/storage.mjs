export const KEY = 'legion-board-games:favorites:v1';

export function loadFavorites(storage, validIds) {
  try {
    const raw = storage.getItem(KEY);
    if (raw === null) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter(id => typeof id === 'string' && validIds.has(id)));
  } catch {
    return new Set();
  }
}

export function saveFavorites(storage, ids) {
  try {
    storage.setItem(KEY, JSON.stringify([...ids]));
    return true;
  } catch {
    return false;
  }
}
