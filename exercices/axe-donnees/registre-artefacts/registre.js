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
  let array = registry;
  for (let i = array.length - 1; i >= 0; i--) {
    if (array[i].power < minPower) array.splice(i, 1);
  }
  return array;
}

/**
 * Construit les libellés de tous les artefacts.
 */
export function registryLabels(registry) {
  // TODO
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
