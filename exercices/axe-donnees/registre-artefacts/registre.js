// @ts-check

import { artifactLabel, createArtifact } from "../fiches-artefacts/artefacts";
import {
  isArchiveCode,
  normalizeArtifactName,
} from "../inventaire-archives/inventaire";

/**
 * Transforme une ligne du registre en fiche d'artefact.
 */
export function parseEntry(line) {
  let discovery = line.split(";");

  for (let i = 0; i < discovery.length; i++) {
    discovery[i] = discovery[i].trim();
  }

  if (!isArchiveCode(discovery[0]))
    throw new Error(`Code invalide : ${discovery[0]}`);

  if (discovery[2] != Number(discovery[2]))
    throw new Error(`Puissance invalide : ${discovery[1]}`);

  return createArtifact(
    Number(discovery[0].split("-")[1]),
    discovery[1],
    Number(discovery[2]),
  );
}

/**
 * Construit le registre à partir d'un texte de plusieurs lignes.
 */
export function buildRegistry(text) {
  let array = text.split("\n");

  for (let i = array.length - 1; i >= 0; i--) {
    if (array[i] != "") array[i] = parseEntry(array[i]);
    else array.splice(i, 1);
  }
  return array;
}

/**
 * Sélectionne et trie les artefacts les plus puissants, sans modifier le registre.
 */
export function strongestArtifacts(registry, minPower = 0) {
  let array = [];
  for (let i = 0; i < registry.length; i++) {
    if (registry[i].power > minPower) array.push(registry[i]);
  }

  array.sort((a, b) => {
    if (a.name > b.name) return 1;
    else if (a.name == b.name) return 0;
    else return -1;
  });

  return array.sort((a, b) => b.power - a.power);
}

/**
 * Construit les libellés de tous les artefacts.
 */
export function registryLabels(registry) {
  return registry.map((line) => artifactLabel(line));
}

/**
 * Calcule la puissance totale du registre.
 */
export function totalPower(registry) {
  // TODO
}

/**
 * Regroupe les noms des artefacts par niveau de puissance.
 */
export function groupByPowerLevel(registry) {
  // TODO
}

/**
 * Recherche un artefact par son nom, sans tenir compte des majuscules ni des espaces externes.
 */
export function findByName(registry, name) {
  // TODO
}
