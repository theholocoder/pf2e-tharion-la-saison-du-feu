import { randomEncounterPrompt } from "./macros/random-encounter.js";

import "./styles/global.css";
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

// Local only warning
Hooks.once("ready", () => {
  if (location.hostname !== "localhost") return;

  const banner = document.createElement("div");
  banner.textContent = "🛠 Local development only";
  banner.className = "local-banner";
  document.body.appendChild(banner);
});
