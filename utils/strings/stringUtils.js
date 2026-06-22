export function removeSpecialCharacters(text) {
  return text.replace(/[^a-zA-Z0-9\s]/g, '').trim();
}
