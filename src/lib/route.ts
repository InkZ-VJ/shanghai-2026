import { places, type Stop } from '../data/trip';

export interface RouteNode {
  n: number;
  names: string[];
  lat: number;
  lng: number;
  city: string;
  home: boolean;
}

export interface RoutePanel {
  city: string;
  nodes: RouteNode[];
  path: number[]; // node numbers, in visiting order
}

// Places closer than this share one numbered dot on the map.
const MERGE_KM = 0.6;

const km = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) =>
  Math.hypot((a.lng - b.lng) * 111.32 * Math.cos((a.lat * Math.PI) / 180), (a.lat - b.lat) * 110.57);

export const amapLink = (key: string) => {
  const p = places[key];
  return `https://uri.amap.com/search?keyword=${encodeURIComponent(p.zh)}&city=${encodeURIComponent(p.city)}&src=sh2026&callnative=1`;
};

export function buildRoute(stops: Stop[]) {
  const nodes: RouteNode[] = [];
  const stopNode = new Map<number, number>();
  const seq: number[] = [];

  stops.forEach((s, i) => {
    if (!s.at) return;
    const p = places[s.at];
    if (!p) throw new Error(`Unknown place key "${s.at}" in stop "${s.title}"`);
    let node = nodes.find((nd) => nd.city === p.city && km(nd, p) < MERGE_KM);
    if (!node) {
      node = { n: nodes.length + 1, names: [p.name], lat: p.lat, lng: p.lng, city: p.city, home: !!p.home };
      nodes.push(node);
    } else if (!node.names.includes(p.name)) {
      node.names.push(p.name);
      node.home ||= !!p.home;
    }
    stopNode.set(i, node.n);
    if (seq[seq.length - 1] !== node.n) seq.push(node.n);
  });

  const panels: RoutePanel[] = [];
  for (const n of seq) {
    const node = nodes[n - 1];
    let panel = panels[panels.length - 1];
    if (!panel || panel.city !== node.city) {
      panel = { city: node.city, nodes: [], path: [] };
      panels.push(panel);
    }
    panel.path.push(n);
    if (!panel.nodes.includes(node)) panel.nodes.push(node);
  }
  return { nodes, panels, stopNode };
}
