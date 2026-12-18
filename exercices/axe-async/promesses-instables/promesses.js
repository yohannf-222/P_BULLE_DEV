// @ts-check

/**
 * Crée une promesse immédiatement résolue avec un message.
 */
export function createSignal(message) {
  return new Promise((resolve) => {
    resolve(message);
  });
}

/**
 * Retourne une valeur après un délai.
 */
export function delayValue(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

/**
 * Vérifie un code temporel.
 */
export function checkTemporalCode(code) {
  return new Promise((resolve, reject) => {
    if (code === "NYX") resolve("Code accepté");
    else reject(new Error("Code refusé"));
  });
}

/**
 * Prépare un message à partir d'un signal asynchrone.
 */
export function prepareMessage(message) {
  return createSignal(message).then((message) => `Signal : ${message}`);
}

/**
 * Vérifie un code et transforme un rejet en message de refus.
 */
export function safeTemporalCode(code) {
  return checkTemporalCode(code)
    .then((message) => message)
    .catch((error) => error.message);
}
