export function removeUnChangedKeys<T extends Record<string, any>>(
  original: T,
  updated: T
): Partial<T> {
  const result: Partial<T> = {};
  for (const key in original) {
    if (Object.prototype.hasOwnProperty.call(original, key)) {
      if (original[key] !== updated[key]) {
        result[key] = updated[key];
      }
    }
  }
  return result;
}
