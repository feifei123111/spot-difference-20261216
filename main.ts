// Paper Kite Parade — spot-the-difference entry.
// The playable game lives in game/index.html (pure canvas, no assets).
// Scenes are data: one item list per level, drawn twice; the right panel
// applies recolour/vanish/move/resize edits, and hit boxes come from the
// same coordinates, sohit boxes can never drift from the drawing.
export const entry = {
  title: "Paper Kite Parade",
  levels: 6,
  differences: [5, 6, 7, 7, 8, 9],
  features: ["streak multiplier", "hint cost", "time bonus", "difficulty ramp"],
};
