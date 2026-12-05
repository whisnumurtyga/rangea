import { type Drawing, type Point } from './types';

type XY = { x: number; y: number };
type Line = { a: XY; b: XY; color?: string };
type Box = { a: XY; b: XY; color?: string };
type Label = { at: XY; text: string };
type Shape = { lines: Line[]; boxes: Box[]; labels: Label[] };
type Project = (point: Point) => XY;

const dx = (a: XY, b: XY) => Math.hypot(a.x - b.x, a.y - b.y);
const from = (x: number, y: number): XY => ({ x, y });
const span = (a: XY, b: XY, width: number) => {
  const target = b.x < a.x ? 0 : width;
  return Math.abs(b.x - a.x) < 0.001 ? from(a.x, b.y < a.y ? -10_000 : 10_000) :
    from(target, a.y + (target - a.x) * (b.y - a.y) / (b.x - a.x));
};

export function shape(drawing: Drawing, project: Project, width: number, height: number): Shape {
  const [a, b = a, c = b, ...rest] = drawing.points.map(project);
  const { type, name, text } = drawing;
  const labels: Label[] = [];
  let lines: Line[] = [];
  let boxes: Box[] = [];
  switch (type) {
    case 'horizontal':
      lines = [{ a: from(0, a.y), b: from(width, a.y) }];
      break;
    case 'horizontalRay':
      lines = [{ a, b: from(width, a.y) }];
      break;
    case 'vertical':
      lines = [{ a: from(a.x, 0), b: from(a.x, height) }];
      break;
    case 'trend':
    case 'ray':
      lines = [{ a, b: type === 'ray' ? span(a, b, width) : b }];
      break;
    case 'rectangle':
      boxes = [{ a, b }];
      break;
    case 'brush': {
      const path = [a, b, c, ...rest];
      lines = path.slice(1).map((point, index) => ({ a: path[index], b: point }));
      break;
    }
    case 'text':
      labels.push({ at: a, text: text || name });
      break;
    case 'fib':
      for (const ratio of [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1]) {
        const y = a.y + (b.y - a.y) * ratio;
        lines.push({ a: from(a.x, y), b: from(b.x, y) });
        labels.push({ at: from(Math.min(a.x, b.x) + 4, y - 5), text: String(ratio) });
      }
      break;
    case 'priceRange': {
      const change = drawing.points.at(-1)!.price - drawing.points[0].price;
      boxes = [{ a, b }];
      const x = (a.x + b.x) / 2;
      lines = [{ a: from(x, a.y), b: from(x, b.y) }];
      labels.push({ at: from(x + 5, (a.y + b.y) / 2), text: `${change >= 0 ? '+' : ''}${change.toFixed(3)} USD` });
      break;
    }
    case 'dateRange': {
      boxes = [{ a: from(a.x, Math.min(a.y, b.y) - 13), b: from(b.x, Math.max(a.y, b.y) + 13) }];
      const hours = Math.round(Math.abs(drawing.points.at(-1)!.time - drawing.points[0].time) / 3600);
      labels.push({ at: from(Math.min(a.x, b.x) + 4, Math.min(a.y, b.y) - 18), text: hours < 24 ? `${hours} jam` : `${Math.floor(hours / 24)}h ${hours % 24}j` });
      break;
    }
    case 'long':
    case 'short': {
      const high = Math.min(a.y, b.y, c.y), low = Math.max(a.y, b.y, c.y);
      boxes = [
        { a: from(a.x, high), b: from(b.x, a.y), color: type === 'long' ? '#41d7ae' : '#ee666f' },
        { a: from(a.x, a.y), b: from(b.x, low), color: type === 'long' ? '#ee666f' : '#41d7ae' },
      ];
      lines = [{ a, b: from(b.x, a.y) }];
      const reward = type === 'long' ? a.y - high : low - a.y;
      const risk = type === 'long' ? low - a.y : a.y - high;
      if (risk > 0) labels.push({ at: from(Math.min(a.x, b.x) + 5, a.y - 6), text: `R/R ${(reward / risk).toFixed(2)}` });
      break;
    }
  }
  return { lines, boxes, labels };
}

export function renderDrawing(ctx: CanvasRenderingContext2D, drawing: Drawing, project: Project, width: number, height: number, selected: boolean) {
  const { lines, boxes, labels } = shape(drawing, project, width, height);
  const style = drawing.style;
  ctx.save();
  ctx.lineWidth = style.width;
  ctx.setLineDash(style.dash === 'dashed' ? [7, 5] : style.dash === 'dotted' ? [2, 4] : []);
  for (const box of boxes) {
    const w = box.b.x - box.a.x, h = box.b.y - box.a.y;
    ctx.globalAlpha = style.fillOpacity;
    ctx.fillStyle = box.color ?? style.fill;
    ctx.fillRect(box.a.x, box.a.y, w, h);
    ctx.globalAlpha = style.opacity;
    ctx.strokeStyle = box.color ?? style.color;
    ctx.strokeRect(box.a.x, box.a.y, w, h);
  }
  const strokes = new Map<string, Line[]>();
  for (const line of lines) {
    const color = line.color ?? style.color;
    if (!strokes.has(color)) strokes.set(color, []);
    strokes.get(color)!.push(line);
  }
  ctx.globalAlpha = style.opacity;
  for (const [color, group] of strokes) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    group.forEach(({ a, b }, index) => {
      if (drawing.type !== 'brush' || index === 0) ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    });
    ctx.stroke();
  }
  ctx.fillStyle = style.color;
  ctx.font = '12px system-ui';
  labels.forEach(({ at, text }) => ctx.fillText(text, at.x, at.y));
  if (selected && !drawing.locked) {
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    const points = drawing.type === 'brush' ? drawing.points.filter((_, i) => i === 0 || i === drawing.points.length - 1) : drawing.points;
    for (const point of points) {
      const p = project(point);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#151620';
      ctx.fill();
      ctx.strokeStyle = style.color;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function distanceToLine(p: XY, { a, b }: Line) {
  const sq = dx(a, b) ** 2;
  if (sq === 0) return dx(p, a);
  const scale = Math.min(1, Math.max(0, ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / sq));
  return dx(p, from(a.x + scale * (b.x - a.x), a.y + scale * (b.y - a.y)));
}

export function hitDrawing(drawing: Drawing, project: Project, p: XY, width: number, height: number, selected: boolean) {
  if (selected && !drawing.locked) {
    const anchor = drawing.points.findIndex((point, i) =>
      (drawing.type !== 'brush' || i === 0 || i === drawing.points.length - 1) && dx(project(point), p) <= 9);
    if (anchor >= 0) return anchor;
  }
  const { lines, boxes, labels } = shape(drawing, project, width, height);
  const contains = ({ a, b }: Box) => p.x >= Math.min(a.x, b.x) - 4 && p.x <= Math.max(a.x, b.x) + 4
    && p.y >= Math.min(a.y, b.y) - 4 && p.y <= Math.max(a.y, b.y) + 4;
  if (lines.some(line => distanceToLine(p, line) <= 6) || boxes.some(contains) ||
      labels.some(({ at, text }) => p.x >= at.x - 6 && p.x <= at.x + text.length * 7 && Math.abs(at.y - p.y) < 16)) return -1;
  return null;
}
