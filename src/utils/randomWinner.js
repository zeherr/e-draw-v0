/**
 * Gets a random winner from participants list
 * @param {object[]} participants - Array of participant objects
 * @returns {object} Random participant object with { id, name, phoneNumber }
 */
export function getRandomWinner(participants) {
  if (!participants || participants.length === 0) {
    throw new Error('No participants available');
  }
  const randomIndex = Math.floor(Math.random() * participants.length);
  return participants[randomIndex];
}

/**
 * Gets multiple random winners without duplicates
 * @param {object[]} participants - Array of participant objects
 * @param {number} count - Number of winners to select
 * @returns {object[]} Array of unique random participants
 */
export function getRandomWinners(participants, count) {
  if (count > participants.length) {
    throw new Error(`Cannot select more winners than available participants (${participants.length})`);
  }

  const shuffled = [...participants].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

