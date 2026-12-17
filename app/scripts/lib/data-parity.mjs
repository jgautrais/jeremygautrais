// Parity check of the content data between locales: same fields, same
// lists with the same ids in the same order, whatever the nesting. New
// data (experiences, education, ...) is covered as soon as it is added to
// src/data/*.ts, without touching this file.
//
// Objects: same keys. Lists of objects with an `id`: same ids, same order,
// then compared item by item. Other lists: same length. Texts are free.
// Messages name the faulty data, e.g. "missing data fr.projects[aest].context".

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const kind = (value) => (Array.isArray(value) ? "list" : isObject(value) ? "object" : typeof value);
const hasIds = (list) => list.length > 0 && list.every((item) => isObject(item) && "id" in item);

export function checkDataParity(reference, other, where) {
  if (kind(reference) !== kind(other)) {
    throw new Error(`data ${where} is a ${kind(other)}, expected a ${kind(reference)}`);
  }
  if (Array.isArray(reference)) return checkList(reference, other, where);
  if (!isObject(reference)) return;
  for (const key of new Set([...Object.keys(reference), ...Object.keys(other)])) {
    const at = `${where}.${key}`;
    if (!(key in other)) throw new Error(`missing data ${at}`);
    if (!(key in reference)) throw new Error(`unknown data ${at}`);
    checkDataParity(reference[key], other[key], at);
  }
}

function checkList(reference, other, where) {
  if (!hasIds(reference) && !hasIds(other)) {
    if (reference.length !== other.length) {
      throw new Error(`data ${where} has ${other.length} items, expected ${reference.length}`);
    }
    reference.forEach((item, i) => checkDataParity(item, other[i], `${where}[${i}]`));
    return;
  }
  if (!hasIds(reference) || !hasIds(other)) throw new Error(`data ${where}: every item needs an id`);
  const ids = (list) => list.map((item) => item.id);
  for (const id of ids(reference)) {
    if (!ids(other).includes(id)) throw new Error(`missing data ${where}[${id}]`);
  }
  for (const id of ids(other)) {
    if (!ids(reference).includes(id)) throw new Error(`unknown data ${where}[${id}]`);
  }
  if (ids(reference).join() !== ids(other).join()) {
    throw new Error(`data ${where} must keep the same order: ${ids(reference).join(", ")}`);
  }
  reference.forEach((item, i) => checkDataParity(item, other[i], `${where}[${item.id}]`));
}
