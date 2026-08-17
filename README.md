# Canvas Drawing Program

A simple command-line drawing application implemented in Node.js using only the standard library.

## Requirements

- Node.js 18+ (latest Node.js is supported)
- No third-party dependencies

## Run

From the project root:

```bash
./start.sh
```

The application starts with a fresh in-memory canvas every time. No files or persistent state are created by the application.

## Commands

| Command | Meaning |
|---|---|
| `C w h` | Create a canvas with width `w` and height `h`. |
| `L x1 y1 x2 y2` | Draw a horizontal or vertical line using `x`. |
| `R x1 y1 x2 y2` | Draw a rectangle using `x`. |
| `B x y c` | Bucket-fill the connected region containing `(x,y)` with character `c`. |
| `Q` | Quit. |

Coordinates are **1-based**, with `(1,1)` at the upper-left corner of the drawable area.

## Example

```text
enter command: C 20 4
----------------------
|                    |
|                    |
|                    |
|                    |
----------------------

enter command: L 1 2 6 2
----------------------
|                    |
|xxxxxx              |
|                    |
|                    |
----------------------

enter command: L 6 3 6 4
----------------------
|                    |
|xxxxxx              |
|     x              |
|     x              |
----------------------

enter command: R 14 1 18 3
----------------------
|             xxxxx  |
|xxxxxx       x   x  |
|     x       xxxxx  |
|     x              |
----------------------

enter command: B 10 3 o
----------------------
|oooooooooooooxxxxxoo|
|xxxxxxooooooox   xoo|
|     xoooooooxxxxxoo|
|     xoooooooooooooo|
----------------------

enter command: Q
```

## Design decisions and assumptions

1. **CLI implementation:** The problem allows CLI or browser UI. CLI was chosen because it keeps the solution focused on the required drawing domain and is easy to execute in a clean environment.
2. **In-memory state:** Canvas state exists only for the current process. Running `start.sh` again always creates a fresh state.
3. **Coordinates:** Coordinates are 1-based and inclusive, matching the supplied example.
4. **Line restrictions:** Diagonal lines are rejected because only horizontal and vertical lines are currently supported.
5. **Rectangle validation:** A rectangle must have `x1 < x2` and `y1 < y2`, matching the stated upper-left/lower-right definition. Degenerate rectangles are rejected.
6. **Bucket fill:** A four-direction flood fill is used. Diagonal adjacency does not connect regions. Filling a cell with the same character is treated as a no-op.
7. **Colours:** Since the output is character-based, a colour is represented by exactly one non-whitespace character.
8. **Invalid commands:** Invalid input does not terminate the program; a useful error is printed and the program remains interactive.
9. **Canvas prerequisite:** Drawing/filling before creating a canvas is rejected with a clear error.
10. **Dependencies:** No external package is required. This minimizes setup and supply-chain risk.

## Testing

Run:

```bash
npm test
```

Tests cover canvas creation/rendering, horizontal and vertical lines, rectangles, bucket fill boundaries, validation, and command parsing.

## Submission contents

- `start.sh` — executable application launcher
- `src/` — application/domain code
- `test/` — automated tests
- `README.md` — operation manual and design decisions
- `package.json` — project metadata/scripts

No binary files are included.
