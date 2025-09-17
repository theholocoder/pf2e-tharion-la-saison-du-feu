import {randomEncounterPrompt} from "./src/macros/random-encounter.js";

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
