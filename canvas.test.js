import test from 'node:test';
import assert from 'node:assert/strict';
import { Canvas, CanvasError } from '../src/canvas.js';

test('creates and renders an empty canvas', () => {
  const canvas = new Canvas(4, 2);
  assert.equal(canvas.render(), '------\n|    |\n|    |\n------');
});

test('draws horizontal and vertical lines', () => {
  const canvas = new Canvas(6, 4);
  canvas.drawLine(1, 2, 6, 2);
  canvas.drawLine(6, 3, 6, 4);
  assert.equal(canvas.render(), '--------\n|      |\n|xxxxxx|\n|     x|\n|     x|\n--------');
});

test('draws rectangles', () => {
  const canvas = new Canvas(20, 4);
  canvas.drawRectangle(14, 1, 18, 3);
  assert.equal(canvas.render(), '----------------------\n|             xxxxx  |\n|             x   x  |\n|             xxxxx  |\n|                    |\n----------------------');
});

test('bucket fills a connected region without crossing lines', () => {
  const canvas = new Canvas(6, 4);
  canvas.drawLine(3, 1, 3, 4);
  canvas.bucketFill(1, 1, 'o');
  assert.equal(canvas.render(), '--------\n|oox   |\n|oox   |\n|oox   |\n|oox   |\n--------');
});

test('rejects diagonal lines', () => {
  const canvas = new Canvas(5, 5);
  assert.throws(() => canvas.drawLine(1, 1, 3, 3), CanvasError);
});

test('rejects out-of-bounds points', () => {
  const canvas = new Canvas(5, 5);
  assert.throws(() => canvas.drawLine(0, 1, 2, 1), CanvasError);
});
