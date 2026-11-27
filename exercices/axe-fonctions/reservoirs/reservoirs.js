// @ts-check

// TODO : importer calculateOutput depuis ../catalyseur/catalyseur.js

/**
 * @typedef {{name: string, capacity: number, level: number, history: number[]}} Reservoir
 */

/**
 * Crée un réservoir vide.
 */
export function createReservoir(name, capacity) {
  return {
    name: name,
    capacity: capacity,
    level: 0,
    history: [],
  };
}

/**
 * Remplit un réservoir sans dépasser sa capacité.
 * Le réservoir reçu est modifié.
 */
export function fillReservoir(reservoir, amount) {
  let realAmount;
  if (amount <= 0) throw new Error("Quantité invalide");

  realAmount = Math.min(amount, reservoir.capacity - reservoir.level);
  if (realAmount > 0) reservoir.history.push(realAmount);
  reservoir.level += realAmount;
  return realAmount;
}

/**
 * Vide un réservoir sans descendre sous zéro.
 * Le réservoir reçu est modifié.
 */
export function drainReservoir(reservoir, amount) {
  let realAmount;
  if (amount <= 0) throw new Error("Quantité invalide");

  realAmount = Math.max(amount, 0);
  if (realAmount > 0) reservoir.history.push(-realAmount);
  reservoir.level -= realAmount;
  return realAmount;
}

/**
 * Applique une fuite à plusieurs réservoirs.
 * Les réservoirs reçus sont modifiés.
 */
export function applyLeak(reservoirs, loss) {
  // TODO
}

/**
 * Transfère de l'énergie d'un réservoir à un autre.
 * Les deux réservoirs sont modifiés.
 */
export function transferEnergy(source, target, amount) {
  // TODO
}

/**
 * Remet un réservoir à zéro et retourne ce même réservoir.
 */
export function resetReservoir(reservoir) {
  // TODO
}
