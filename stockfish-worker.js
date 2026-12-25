/* Witty Alien Chess v0.3.1
   Stockfish.js 19.0.2 ASM-JS worker loader.
   ASM-JS is a single JavaScript asset and does not need a separate WASM file. */
"use strict";
try {
  importScripts("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-asm.js");
} catch (error) {
  self.postMessage("ENGINE_LOAD_ERROR: " + (error && error.message ? error.message : String(error)));
}
