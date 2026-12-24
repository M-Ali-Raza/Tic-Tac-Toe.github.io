# Tic-Tac-Toe

A two-player tic-tac-toe game with win and draw detection, a scoreboard and full keyboard support.

**Live demo:** https://m-ali-raza.github.io/Tic-Tac-Toe.github.io/

## Features

- Win detection with the winning line highlighted
- Draw detection ("It's a draw!")
- The board locks after the game ends
- Scoreboard for X wins, draws and O wins, with "New game" and "Reset scores"
- Cells are real `<button>` elements with labels such as "Row 1, column 2, empty", so the game works with a keyboard and screen readers
- Status messages are announced through an `aria-live` region
- Responsive board that fits phones
- Optional sounds and a celebration image

## Tech

HTML5, CSS3 (grid), vanilla JavaScript.

## Run it

```bash
git clone https://github.com/M-Ali-Raza/Tic-Tac-Toe.github.io
cd tic-tac-toe
# open index.html in a browser
```

Optional media, placed next to `index.html`: `ding.mp3`, `gameOver.wav`, `congratulation.gif`. The game works without them, but a missing GIF shows a broken image on a win, so remove the `<img>` if you skip it.

## How it works

Game state is a plain array of nine cells plus whose turn it is. One function (`findResult`) checks the eight winning lines and returns a winner, a draw or nothing. The DOM is only a view of that state.

## Project structure

```
index.html   markup
style.css    layout and states
script.js    state, rules and rendering
```

## What I learned

- Keeping state in data, not in the DOM
- Having one function decide the outcome of a move, so a win cannot be counted twice
- Making a simple game accessible

## Media credits

TODO: list the source and license of the sounds and the GIF you use. Use only media you made or that is licensed for reuse.

## License

Code is MIT (see `LICENSE`). Media files keep their own terms.
