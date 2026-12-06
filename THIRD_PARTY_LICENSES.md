# Third-Party Licenses & Repository Audit — Farmers

## Open-Source Repositories Audited
1. **phaserjs/phaser** (`https://github.com/phaserjs/phaser`) — MIT License.
   - Decision: Evaluated; NOT bundled in order to avoid stacking two game engines and to keep Farmers zero-build, lightweight, and directly deployable on GitHub Pages using our existing HTML5 Canvas 2D Isometric ES-Module Engine.
2. **AliHaine/GameFarmerJS** (`https://github.com/AliHaine/GameFarmerJS`) — No explicit LICENSE file found in repository root.
   - Decision: Zero source code copied (copyright respected); only architectural concept (zero-dependency ESM MVC) noted.
3. **goncalojbsousa/Farming-Simulator-Cabacos** (`https://github.com/goncalojbsousa/Farming-Simulator-Cabacos`) — Phaser 3 / TypeScript / Vite Pixel Art project; no explicit permissive license verified.
   - Decision: Zero source code or art copied.
4. **fernforge-arcade/greens** (`https://github.com/fernforge-arcade/greens`) — No explicit permissive license verified.
   - Decision: Zero source code copied.
5. **carlomigueldy/harvest-haven-threejs**, **barezbaban/mini-market-game**, **vector-yu/Pixel-Farm** — Not publicly accessible / not found in public index at audit time.
   - Decision: Zero source code copied.

## Farmers Original Code & Asset Pack
- All gameplay, rendering, and UI modules in `js/` and `css/` are original code written for **Farmers**.
- All visual sprites and animation sheets in `assets/` are sourced directly from the user-supplied `Farmers_Asset_Pack.zip`.
