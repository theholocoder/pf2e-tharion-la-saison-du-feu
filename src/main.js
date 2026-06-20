import { randomEncounterPrompt } from "./macros/random-encounter.js";

import "./styles/journal.css";

/**
 * When Foundry loads the module, put your functions somewhere global.
 * Attaching to globalThis is the simplest.
 */
Hooks.once("init", () => {
  console.log("✅ lazybobcat | Initializing");
  globalThis.Lazybobcat = {
    randomEncounterPrompt,
  };
});
