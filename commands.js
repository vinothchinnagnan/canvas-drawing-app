import { CanvasError } from './canvas.js';

export class CommandParser {
  parse(input) {
    const parts = input.trim().split(/\s+/);
    if (!input.trim()) return { type: 'EMPTY' };

    const command = parts[0].toUpperCase();

    switch (command) {
      case 'C':
        return { type: 'CREATE', args: this.#numbers(parts, 3, 'C w h') };
      case 'L':
        return { type: 'LINE', args: this.#numbers(parts, 5, 'L x1 y1 x2 y2') };
      case 'R':
        return { type: 'RECTANGLE', args: this.#numbers(parts, 5, 'R x1 y1 x2 y2') };
      case 'B':
        if (parts.length !== 4) throw new CanvasError('Usage: B x y c');
        return { type: 'FILL', args: [this.#number(parts[1]), this.#number(parts[2]), parts[3]] };
      case 'Q':
        if (parts.length !== 1) throw new CanvasError('Usage: Q');
        return { type: 'QUIT' };
      default:
        throw new CanvasError(`Unknown command: ${parts[0]}`);
    }
  }

  #numbers(parts, count, usage) {
    if (parts.length !== count) throw new CanvasError(`Usage: ${usage}`);
    return parts.slice(1).map(value => this.#number(value));
  }

  #number(value) {
    if (!/^-?\d+$/.test(value)) throw new CanvasError(`Invalid integer: ${value}`);
    return Number(value);
  }
}

export function executeCommand(state, command) {
  switch (command.type) {
    case 'EMPTY':
      return { ...state, output: null };
    case 'CREATE':
      return { ...state, canvas: new CanvasFactory(...command.args), output: null };
    case 'LINE':
      requireCanvas(state).drawLine(...command.args);
      return { ...state, output: state.canvas.render() };
    case 'RECTANGLE':
      requireCanvas(state).drawRectangle(...command.args);
      return { ...state, output: state.canvas.render() };
    case 'FILL':
      requireCanvas(state).bucketFill(...command.args);
      return { ...state, output: state.canvas.render() };
    case 'QUIT':
      return { ...state, quit: true, output: null };
    default:
      throw new CanvasError(`Unsupported command: ${command.type}`);
  }
}

// Kept as a small indirection so the command module owns command-to-domain wiring.
function CanvasFactory(width, height) {
  // eslint-free project; dynamic import is unnecessary. This function is replaced below.
  return new Canvas(width, height);
}

function requireCanvas(state) {
  if (!state.canvas) throw new CanvasError('Create a canvas first using C w h.');
  return state.canvas;
}

import { Canvas } from './canvas.js';
