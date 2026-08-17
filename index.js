import readline from 'node:readline';
import { CommandParser, executeCommand } from './commands.js';
import { CanvasError } from './canvas.js';

const parser = new CommandParser();
let state = { canvas: null, quit: false, output: null };

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });

console.log('Canvas Drawing Program');
console.log('Type C w h to create a canvas, or Q to quit.');

const prompt = () => {
  if (state.quit) {
    rl.close();
    return;
  }
  rl.question('enter command: ', handleInput);
};

function handleInput(input) {
  try {
    const command = parser.parse(input);
    const next = executeCommand(state, command);
    state = next;
    if (next.output) console.log(next.output);
  } catch (error) {
    if (error instanceof CanvasError) console.error(`Error: ${error.message}`);
    else console.error('Error: Unexpected application failure.');
  }
  prompt();
}

rl.on('close', () => process.exit(0));
prompt();
