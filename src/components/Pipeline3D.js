import { useRef, useState } from 'react';
import { View, PanResponder } from 'react-native';
import Svg, { G, Path, Polygon, Circle, Text as SvgText } from 'react-native-svg';

// The pipeline is laid out on a flat 360 x 670 board, then each layer is raised in 3D.
const W = 360;
const H = 670;
export const MAX_YAW = 35;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const shade = (hex, f) =>
  '#' + [1, 3, 5].map((i) => Math.round(clamp(parseInt(hex.slice(i, i + 2), 16) * f, 0, 255)).toString(16).padStart(2, '0')).join('');

export const LAYERS = [
  { name: 'Collect', y: 8, h: 88, color: '#0b4a8b', fill: '#d6edff', boxes: [[8, 96], [112, 96], [216, 96]] },
  { name: 'Ingest', y: 148, h: 88, color: '#8f0a0a', fill: '#ffd6d6', boxes: [[28, 264]] },
  { name: 'Store', y: 288, h: 92, color: '#2e0a8a', fill: '#ded0ff', boxes: [[8, 304]] },
  { name: 'Compute', y: 432, h: 88, color: '#3f7f06', fill: '#e6fccc', boxes: [[28, 264]] },
  { name: 'Consume', y: 566, h: 98, color: '#8a6a00', fill: '#fff3c4', boxes: [[4, 312]] },
];

// [layer, centre x, icon, label lines]
export const ITEMS = [
  [0, 56, 'store', ['Data Stores']], [0, 160, 'stream', ['Data Streams']], [0, 264, 'apps', ['Applications']],
  [1, 95, 'load', ['Data Load']], [1, 225, 'queue', ['Event Queue']],
  [2, 60, 'lake', ['Data Lake']], [2, 160, 'warehouse', ['Data', 'Warehouse']], [2, 260, 'lakehouse', ['Data', 'Lakehouse']],
  [3, 95, 'batch', ['Batch', 'Processing']], [3, 225, 'streaming', ['Stream', 'Processing']],
  [4, 42, 'science', ['Data', 'Science']], [4, 121, 'bi', ['Business', 'Intelligence']],
  [4, 199, 'self', ['Self-Service', 'Analytics']], [4, 278, 'ml', ['ML', 'Services']],
];

// Own line icons, drawn in a 24 x 24 box.
const ICONS = {
  store: 'M5 6c0-4 14-4 14 0s-14 4-14 0v12c0 4 14 4 14 0V6M5 12c0 4 14 4 14 0',
  stream: 'M12 12h.1M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14',
  apps: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  load: 'M20 12a8 8 0 1 1-3-6M17 2v5h-5M12 9v6M9 12l3 3 3-3',
  queue: 'M2 8h5v8H2zM9.5 8h5v8h-5zM17 8h5v8h-5z',
  lake: 'M2 13q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0M8 8c0-4 8-4 8 0s-8 4-8 0',
  warehouse: 'M3 21V9l9-6 9 6v12M7 21v-9h10v9M7 15h10M7 18h10',
  lakehouse: 'M4 13V9l8-6 8 6v4M10 13V9h4v4M2 17q2.5-3 5 0t5 0 5 0 5 0M2 21q2.5-3 5 0t5 0 5 0 5 0',
  batch: 'M3 4h7v7H3zM14 4h7v7h-7zM8.5 14h7v7h-7z',
  streaming: 'M3 17h18M5 20a1.5 1.5 0 1 0 .1 0M19 20a1.5 1.5 0 1 0 .1 0M6 8h5v6H6zM14 10h4v4h-4zM2 4h9',
  science: 'M12 12h.1M2 12c0-6 20-6 20 0S2 18 2 12M7 3c5-3 15 14 10 18S2 6 7 3',
  bi: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11z',
  self: 'M3 4h18v16H3zM3 8h18M7 17v-4M11 17v-6M15 17v-3',
  ml: 'M5 6l7 6-7 6M19 8l-7 4 7 4M5 6a1.5 1.5 0 1 0 .1 0M5 18a1.5 1.5 0 1 0 .1 0M19 8a1.5 1.5 0 1 0 .1 0M19 16a1.5 1.5 0 1 0 .1 0M12 12a1.5 1.5 0 1 0 .1 0',
};

// Curves from one layer to the next: LINKS[i] leaves layer i.
const down = (x1, y1, x2, y2) => [[x1, y1], [x1, y1 + 30], [x2, y2 - 30], [x2, y2]];
const LINKS = [
  [down(56, 96, 160, 148), down(160, 96, 160, 148), down(264, 96, 160, 148)],
  [down(160, 236, 60, 288), down(160, 236, 160, 288), down(160, 236, 260, 288)],
  [down(160, 380, 100, 432), down(160, 380, 160, 432), down(160, 380, 220, 432)],
  [down(160, 520, 42, 566), down(160, 520, 121, 566), down(160, 520, 199, 566), down(160, 520, 278, 566)],
];
const bez = (c, t) => {
  const m = 1 - t;
  const w = [m * m * m, 3 * m * m * t, 3 * m * t * t, t * t * t];
  return [0, 1].map((k) => w.reduce((s, v, i) => s + v * c[i][k], 0));
};

// Turn a board point (x, y) raised by "lift" towards the viewer into a screen point.
function camera(yaw, tilt, width) {
  const a = (yaw * Math.PI) / 180;
  const p = (tilt * Math.PI) / 180;
  const s = width / (W + 36);
  const project = (x, y, lift = 0) => {
    const x0 = x - W / 2;
    const y0 = y - H / 2;
    const z = -lift;
    const x1 = x0 * Math.cos(a) - z * Math.sin(a);
    const z1 = x0 * Math.sin(a) + z * Math.cos(a);
    const y1 = y0 * Math.cos(p) - z1 * Math.sin(p);
    const f = 1500 / (1500 + y0 * Math.sin(p) + z1 * Math.cos(p));
    return { x: width / 2 + x1 * f * s, y: (H * s) / 2 + 18 + y1 * f * s, s: s * f };
  };
  const visible = (nx, ny) => ny * Math.sin(p) + nx * Math.sin(a) * Math.cos(p) < 0;
  return { project, visible, height: Math.round(H * s) + 36, s };
}

const pts = (list) => list.map((q) => q.x.toFixed(1) + ',' + q.y.toFixed(1)).join(' ');

// active: Set of layer indexes. concepts: { layer: text }. t: position 0..4 down the pipeline.
export default function Pipeline3D({ width, active, concepts, selected, item, t, onSelect, yaw, tilt, onYaw }) {
  const { project, visible, height, s } = camera(yaw, tilt, width);
  const yawRef = useRef(yaw);
  yawRef.current = yaw;
  const start = useRef(0);
  const [pan] = useState(() =>
    PanResponder.create({
      // Only claim sideways drags, so the page still scrolls up and down.
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
      onPanResponderGrant: () => { start.current = yawRef.current; },
      onPanResponderMove: (_, g) => onYaw(clamp(start.current + g.dx / 5, -MAX_YAW, MAX_YAW)),
      onPanResponderTerminationRequest: () => false,
    })
  );

  const lift = (i) => (i === selected ? 26 : active.has(i) ? 14 : 6);

  const slab = (x, w, y, h, d, fill, color, thick) => {
    const quad = (list) => pts(list.map(([px, py, l]) => project(px, py, l)));
    const sides = [
      [0, -1, [[x, y, 0], [x + w, y, 0], [x + w, y, d], [x, y, d]]],
      [0, 1, [[x, y + h, d], [x + w, y + h, d], [x + w, y + h, 0], [x, y + h, 0]]],
      [-1, 0, [[x, y, 0], [x, y, d], [x, y + h, d], [x, y + h, 0]]],
      [1, 0, [[x + w, y, d], [x + w, y, 0], [x + w, y + h, 0], [x + w, y + h, d]]],
    ];
    return (
      <G key={x}>
        {sides.filter(([nx, ny]) => visible(nx, ny)).map(([nx, ny, list]) => (
          <Polygon key={nx + ',' + ny} points={quad(list)} fill={shade(color, ny < 0 ? 1.25 : 0.85)} />
        ))}
        <Polygon points={quad([[x, y, d], [x + w, y, d], [x + w, y + h, d], [x, y + h, d]])} fill={fill} stroke={color} strokeWidth={thick} />
      </G>
    );
  };

  const curve = (c, l0, l1) => {
    const q = [project(...c[0], l0), project(...c[1]), project(...c[2]), project(...c[3], l1)];
    return `M${q[0].x} ${q[0].y}C${q[1].x} ${q[1].y} ${q[2].x} ${q[2].y} ${q[3].x} ${q[3].y}`;
  };

  const k = Math.min(3, Math.floor(t));
  const frac = t - k;

  return (
    <View {...pan.panHandlers}>
      <Svg width={width} height={height}>
        {LINKS.map((group, i) =>
          group.map((c, j) => (
            <Path key={i + '-' + j} d={curve(c, lift(i), lift(i + 1))} stroke={i < t ? LAYERS[i].color : '#b6bcc8'} strokeWidth={(i < t ? 2.5 : 1.5) * s} fill="none" />
          ))
        )}
        {frac > 0 &&
          LINKS[k].map((c, j) =>
            [0, 0.18, 0.36].map((lag) => {
              if (frac - lag < 0) return null;
              const at = frac - lag;
              const q = project(...bez(c, at), lift(k) * (1 - at) + lift(k + 1) * at);
              return <Circle key={j + '-' + lag} cx={q.x} cy={q.y} r={(5 - lag * 6) * q.s} fill="#1a73e8" stroke="#fff" strokeWidth={1} />;
            })
          )}

        {LAYERS.map((layer, i) => {
          const d = lift(i);
          const on = active.has(i);
          const edge = i === selected ? '#f59e0b' : layer.color;
          const tag = concepts[i];
          const label = project(160, layer.y + layer.h - 9, d);
          return (
            <G key={layer.name} onPress={() => onSelect(i)}>
              {layer.boxes.map(([x, w]) => slab(x, w, layer.y, layer.h, d, on || i === selected ? layer.fill : '#e4e6eb', edge, i === selected ? 3 : 1.2))}
              {tag ? (
                <G>
                  <Polygon points={pts([[36, -18], [284, -18], [284, -3], [36, -3]].map(([x, dy]) => project(x, layer.y + layer.h + dy, d)))} fill={layer.color} />
                  <SvgText x={label.x} y={label.y + 3.5 * label.s} fontSize={10 * label.s} fontWeight="bold" textAnchor="middle" fill="#fff">
                    {tag}
                  </SvgText>
                </G>
              ) : null}
            </G>
          );
        })}

        {ITEMS.map(([layer, cx, icon, lines], n) => {
          const l = LAYERS[layer];
          const d = lift(layer);
          const c = project(cx, l.y + (lines.length > 1 ? 52 : 40), d);
          const size = 1.25 * c.s;
          const color = active.has(layer) || layer === selected ? l.color : '#6b7280';
          const half = layer === 4 ? 38 : layer === 1 || layer === 3 ? 62 : 48;
          return (
            <G key={icon} onPress={() => onSelect(layer, n)}>
              <Polygon
                points={pts([[-half, 4], [half, 4], [half, 70], [-half, 70]].map(([dx, dy]) => project(cx + dx, l.y + dy, d)))}
                fill={item === n ? '#ffffff' : '#ffffff01'}
                stroke={item === n ? '#f59e0b' : 'none'}
                strokeWidth={2}
              />
              {lines.map((line, j) => {
                const q = project(cx, l.y + 17 + j * 12, d);
                return (
                  <SvgText key={line} x={q.x} y={q.y} fontSize={(layer === 4 ? 10 : 11.5) * q.s} fontWeight="bold" textAnchor="middle" fill="#111827">
                    {line}
                  </SvgText>
                );
              })}
              <G transform={`translate(${c.x - 12 * size} ${c.y - 7 * size}) scale(${size})`}>
                <Path d={ICONS[icon]} stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </G>
            </G>
          );
        })}

        {LAYERS.map((l, i) => {
          const top = l.y - 6;
          const end = l.y + l.h + 30 > H ? H : l.y + l.h + 30;
          const shape = [[326, top], [341, top + 14], [356, top], [356, end - 22], [341, end], [326, end - 22]];
          const mid = project(341, (top + end) / 2, 12);
          return (
            <G key={l.name} onPress={() => onSelect(i)}>
              <Polygon points={pts(shape.map(([x, y]) => project(x + 2, y + 3, 4)))} fill={shade(l.color, 0.5)} />
              <Polygon points={pts(shape.map(([x, y]) => project(x, y, 12)))} fill={l.color} stroke={i === selected ? '#f59e0b' : '#fff'} strokeWidth={i === selected ? 3 : 1} />
              <SvgText x={mid.x} y={mid.y + 4 * mid.s} transform={`rotate(-90 ${mid.x} ${mid.y})`} fontSize={12.5 * mid.s} fontWeight="bold" textAnchor="middle" fill="#fff">
                {l.name}
              </SvgText>
            </G>
          );
        })}
      </Svg>
    </View>
  );
}
