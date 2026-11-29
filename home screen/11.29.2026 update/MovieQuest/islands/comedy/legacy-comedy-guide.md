# MovieQuest: Comedy Island — Vegas Weekend

A standalone, playable comedy-adventure reskin of the original prototype, preserving its Phaser UI and movement/interaction system.

## Play
From this folder run `python -m http.server 8080`, then open `http://localhost:8080` in your browser. Alternatively use VS Code Live Server.

- **WASD / arrow keys:** move your vacationer
- **E:** interact with nearby objects or use a doorway
- **1 / 2 / 3:** choose a response
- **R:** restart after recommendations

Explore the Neon Strip, Grand Mirage Hotel Suite, Lucky Sevens Casino, Forever Maybe Wedding Chapel, and Sunrise Special Diner. Complete all five comedy situations to get comedy movie recommendations. You can visit the locations in any order. Interactions are marked with `?` and completed ones with a checkmark.

All scenery and the new vacationer character are original procedural shapes. Comedy-film situations are genre-inspired, with original dialogue. The recommender scores are illustrative, not real user ratings.

Run `npm test` for recommender tests.
