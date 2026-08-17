export class CanvasError extends Error {}

export class Canvas {
  constructor(width, height) {
    validateDimension(width, 'width');
    validateDimension(height, 'height');

    this.width = width;
    this.height = height;
    this.pixels = Array.from({ length: height }, () => Array(width).fill(' '));
  }

  drawLine(x1, y1, x2, y2) {
    this.#validatePoint(x1, y1);
    this.#validatePoint(x2, y2);

    if (x1 !== x2 && y1 !== y2) {
      throw new CanvasError('Only horizontal or vertical lines are supported.');
    }

    const startX = Math.min(x1, x2);
    const endX = Math.max(x1, x2);
    const startY = Math.min(y1, y2);
    const endY = Math.max(y1, y2);

    for (let y = startY; y <= endY; y += 1) {
      for (let x = startX; x <= endX; x += 1) {
        this.pixels[y - 1][x - 1] = 'x';
      }
    }
  }

  drawRectangle(x1, y1, x2, y2) {
    this.#validatePoint(x1, y1);
    this.#validatePoint(x2, y2);

    if (x1 >= x2 || y1 >= y2) {
      throw new CanvasError('Rectangle requires x1 < x2 and y1 < y2.');
    }

    this.drawLine(x1, y1, x2, y1);
    this.drawLine(x1, y2, x2, y2);
    this.drawLine(x1, y1, x1, y2);
    this.drawLine(x2, y1, x2, y2);
  }

  bucketFill(x, y, color) {
    this.#validatePoint(x, y);
    validateColor(color);

    const target = this.pixels[y - 1][x - 1];
    if (target === color) return;

    const queue = [[x - 1, y - 1]];
    let head = 0;

    while (head < queue.length) {
      const [cx, cy] = queue[head++];

      if (cx < 0 || cx >= this.width || cy < 0 || cy >= this.height) continue;
      if (this.pixels[cy][cx] !== target) continue;

      this.pixels[cy][cx] = color;
      queue.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
    }
  }

  render() {
    const border = '-'.repeat(this.width + 2);
    return [border, ...this.pixels.map(row => `|${row.join('')}|`), border].join('\n');
  }

  #validatePoint(x, y) {
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 1 || x > this.width || y < 1 || y > this.height) {
      throw new CanvasError(`Point (${x},${y}) is outside the canvas.`);
    }
  }
}

function validateDimension(value, name) {
  if (!Number.isInteger(value) || value <= 0) {
    throw new CanvasError(`${name} must be a positive integer.`);
  }
}

function validateColor(color) {
  if (typeof color !== 'string' || color.length !== 1 || /\s/.test(color)) {
    throw new CanvasError('Bucket fill colour must be a single non-whitespace character.');
  }
}
