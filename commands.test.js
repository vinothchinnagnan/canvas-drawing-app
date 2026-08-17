import test from 'node:test';
import assert from 'node:assert/strict';
import { CommandParser } from '../src/commands.js';

const parser = new CommandParser();

test('parses create command', () => {
  assert.deepEqual(parser.parse('C 20 4'), { type: 'CREATE', args: [20, 4] });
});

test('parses fill command', () => {
  assert.deepEqual(parser.parse('B 10 3 o'), { type: 'FILL', args: [10, 3, 'o'] });
});

test('rejects malformed commands', () => {
  assert.throws(() => parser.parse('L 1 2 3'), /Usage/);
  assert.throws(() => parser.parse('X 1 2'), /Unknown command/);
});
