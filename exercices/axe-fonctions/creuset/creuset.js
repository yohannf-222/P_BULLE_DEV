// @ts-check

import {
  sumFragments,
  averageFragments,
} from "../fragments-energie/fragments.js";

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 */
export function createFormula(name, ...ingredients) {
  return {
    name: name,
    ingredients: ingredients,
    energy: sumFragments(...ingredients),
  };
}

/**
 * Répartit une énergie en parts égales.
 */
export function splitEnergy(energy, parts) {
  return {
    share: (energy - (energy % parts)) / parts,
    remainder: energy % parts,
  };
}

/**
 * Analyse les ingrédients d'une formule.
 */
export function analyzeFormula(formula) {
  let min = null;
  let max = null;
  let average = null;
  for (let ingredient of formula.ingredients) {
    if (ingredient < min || min === null) min = ingredient;
    if (ingredient > max || max === null) max = ingredient;
  }

  if (!isNaN(averageFragments(...formula.ingredients)))
    average = averageFragments(...formula.ingredients);

  return {
    name: formula.name,
    count: formula.ingredients.length,
    min: min,
    max: max,
    average: average,
  };
}

/**
 * Compare l'énergie de deux formules.
 */
export function compareFormulas(first, second) {
  let strongest = null;
  let firstScore = sumFragments(...first.ingredients);
  let secondScore = sumFragments(...second.ingredients);

  if (firstScore > secondScore) strongest = first.name;
  else if (firstScore < secondScore) strongest = second.name;

  return {
    strongest: strongest,
    gap: Math.abs(firstScore - secondScore),
  };
}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 */
export function fuseFormulas(name, first, second) {
  return createFormula(name, ...first.ingredients.concat(second.ingredients));
}
