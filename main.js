/**
 * 
 * @param {string} typeId ID of the type table
 * @param {string} creatureId ID of the creature table
 * @param {string} placeId ID of the place table
 * @param {Array<string>} specialEncounters List of special encounters (loot, rumeur, histoire)
 * @returns {Promise<void>}
 * @throws {Error} If one of the tables is not found
 */
export async function randomEncounterPrompt(typeId, creatureId, placeId, specialEncounters) {
  // Get pack tables
  const pack = game.packs.get("lazybobcat-pf2e-tharion-la-saison-du-feu.tables");
  await pack.getIndex();
  
  // Récupération des tables
  for (const id of [typeId, creatureId, placeId]) {
    const entry = pack.index.get(id);
  }
  const typeTable = await pack.getDocument(typeId);
  const creatureTable = await pack.getDocument(creatureId);
  const placeTable = await pack.getDocument(placeId);
  
  if (null === typeTable) {
    throw new Error("La table aléatoire des types de rencontre n'a pas été trouvée !")
  }
  if (null === creatureTable) {
    throw new Error("La table aléatoire des créatures n'a pas été trouvée !")
  }
  if (null === placeTable) {
    throw new Error("La table aléatoire des lieux n'a pas été trouvée !")
  }
  
  // Type de rencontre
  const {roll, results} = await typeTable.draw({
    displayChat: false,
    recursive: false,
  });
  const encounterType = specialEncounters[roll.total -  1] ?? "encounter";
  const type = results[0];
  
  // Jets
  const creature = (await creatureTable.draw({
    displayChat: false,
    recursive: false,
  })).results[0];
  const place = (await placeTable.draw({
    displayChat: false,
    recursive: false,
  })).results[0];
  
  // Chat message
  let message = "";
  switch (encounterType) {
    case "loot":
    case "rumeur":
      message = `
      <h3>🎲 <em>${type.name}</em></h3>
      <hr />
      <p><strong>${type.name}</strong></p>
      ${type.description}`
      break;
  
    case "histoire":
      message = `
      <h3>🎲 <em>${type.name}</em> dans <em>${place.name}</em></h3>
      <hr />
      <p><strong>${type.name}</strong></p>
      ${type.description}
      <hr />
      <p><strong>${place.name}</strong></p>
      ${place.description}`;
      break;
  
    case "encounter":
    default:
      message = `
      <h3>🎲 <em>${type.name}</em> avec <em>${creature.name}</em> dans <em>${place.name}</em></h3>
      <hr />
      <p><strong>${type.name}</strong></p>
      ${type.description}
      <hr />
      <p><strong>${creature.name}</strong></p>
      ${creature.description}
      <hr />
      <p><strong>${place.name}</strong></p>
      ${place.description}`;
      break;
  }
  ChatMessage.create({
    content: message,
    whisper: ChatMessage.getWhisperRecipients("GM")
  });
}

/**
 * When Foundry loads the module, put your functions somewhere global.
 * Attaching to globalThis is the simplest.
 */
Hooks.once("init", () => {
  console.log("✅ lazybobcat | Initializing");
  globalThis.Lazybobcat = {
    randomEncounterPrompt
  };
});
