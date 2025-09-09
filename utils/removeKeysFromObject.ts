function removeKeysFromObject<T>(obj: T, keys: (keyof T)[]) {
  const objClone = structuredClone(obj);
  keys.forEach((key) => {
    delete objClone[key];
  });
  return objClone;
}

export default removeKeysFromObject;
