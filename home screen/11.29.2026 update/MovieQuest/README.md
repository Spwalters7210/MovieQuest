# MovieQuest

MovieQuest is a JavaScript and Phaser adventure game that recommends movies based on player choices. Choose Mystery, Horror, Comedy, or Sci-Fi Island, or use Pick For Me to select an island at random.

## Run locally

Open the root `index.html` using VS Code Live Server, or run:

```sh
python -m http.server 8080
```

Visit http://localhost:8080.

## Controls

- WASD / arrow keys: move
- E: interact
- 1–3: select an answer
- J: open the journal
- Esc: close the journal

## Development

The selection screen is in `home/`, genre-specific code is in `islands/`, and shared utilities are in `shared/`. Maps are created in Tiled. Mystery and Horror have custom environments; Comedy and Sci-Fi are still in development. Recommendation scores use local preference data rather than external movie ratings.

Run `npm test` from the project root to execute the recommendation tests. Original asset credits and license files are retained with the assets.
