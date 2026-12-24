/* Stockfish.js 19.0.2 browser worker loader.
   The engine JS and matching WASM are served by jsDelivr. */
self.Module = {
  locateFile: function (path) {
    return "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/" + path;
  }
};
importScripts("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.js");
