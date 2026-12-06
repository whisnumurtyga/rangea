export const frames = { '1h': 'H1', '4h': 'H4', '1d': 'D', '1w': 'W', '1mo': 'M' } as const;
export type Frame = keyof typeof frames;
export type Source = 'demo' | 'dukascopy' | 'csv';
export const sources: Record<Source, string> = { demo: 'Demo', dukascopy: 'Dukascopy BID', csv: 'Impor CSV' };
export type Bar = {
  time: number; end: number; open: number; high: number; low: number; close: number;
  raw_open: number; effective_open: number; volume: number; missing_hours: number;
  adjusted: boolean; normalization_pending: boolean; closed: boolean; status: 'complete' | 'running' | 'incomplete';
};
export type CandlePage = { bars: Bar[]; gaps: [number, number][]; older: number | null; first: number | null; last: number | null };
export type Point = { time: number; price: number };
export type Style = { color: string; fill: string; width: number; opacity: number; fillOpacity: number; dash: 'solid' | 'dashed' | 'dotted' };
export const defaultStyle: Style = { color: '#bda2f9', fill: '#a782ed', width: 1.5, opacity: 0.85, fillOpacity: 0.15, dash: 'solid' };
export const drawingNames = {
  horizontal: 'Garis horizontal', horizontalRay: 'Sinar horizontal', trend: 'Garis tren',
  ray: 'Sinar tren', vertical: 'Garis vertikal', rectangle: 'Zona persegi',
  brush: 'Kuas', text: 'Teks', fib: 'Fibonacci', priceRange: 'Rentang harga',
  dateRange: 'Rentang waktu', long: 'Posisi long', short: 'Posisi short',
};
export type DrawingType = keyof typeof drawingNames;
export type Tool = DrawingType | 'cursor';
export type Drawing = { id: string; type: DrawingType; name: string; points: Point[]; style: Style; text: string; hidden: boolean; locked: boolean };
export type Mapping = { id: string; name: string; drawings: Drawing[]; hidden: boolean };
export type Settings = { source: Source; normalize: boolean; zone: 'Asia/Jakarta' | 'America/New_York' | 'UTC'; grid: boolean };
export type Workspace = { id: string; name: string; symbol: 'XAUUSD'; frame: Frame; settings: Settings; mappings: Mapping[]; activeMapping: string | null; view: Record<string, [number, number]> };
export type Template = { id: string; name: string; style: Style };
export type Live = { state: 'unconfigured' | 'waiting' | 'stale' | 'active'; last_tick: number | null };
export type Download = { start: number; end: number; cursor: number; message: string; updated: number; state: 'running' | 'paused' | 'done'; retry_at: number | null };
export type Status = { download: Download | null; live: Live; history?: { last: number | null; revision: number | null; issue: string | null } };
export type Alert = { id: string; label: string; level: number; condition: 'up' | 'down' | 'touch'; repeat: boolean; state: 'active' | 'triggered' | 'inactive' };
export type AlertEvent = { id: number; label: string; price: number; tick: number; telegram: string };
export type AlertData = { alerts: Alert[]; events: AlertEvent[]; live: Live };

export async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const raw = body instanceof File;
  // Community Cloud serves the app backend under this proxy prefix.
  const prefix = window.location.hostname.endsWith('.streamlit.app') || window.location.pathname.startsWith('/~/+/')
    ? '/~/+' : '';
  const response = await fetch(`${prefix}/api${path}`, {
    method, body: raw ? body : body === undefined ? undefined : JSON.stringify(body),
    headers: raw ? { 'Content-Type': 'text/csv' } : body === undefined ? undefined : { 'Content-Type': 'application/json' },
  });
  if (response.status === 204) return undefined as T;
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error(`Server Rangea tidak mengirim data JSON (HTTP ${response.status}).`);
  }
  if (!response.ok) {
    let message = `Server mengembalikan HTTP ${response.status}.`;
    const detail = (await response.json().catch(() => ({}))).detail;
    if (typeof detail === 'string') message = detail;
    else if (Array.isArray(detail)) message = detail[0]?.msg ?? message;
    throw new Error(message);
  }
  return response.json();
}

export function newMapping(name = 'Mapping utama'): Mapping {
  return { id: crypto.randomUUID(), name, drawings: [], hidden: false };
}

export function newWorkspace(name: string): Workspace {
  const mapping = newMapping();
  return { id: crypto.randomUUID(), name, symbol: 'XAUUSD', frame: '1h',
    settings: { source: 'dukascopy', normalize: true, zone: 'Asia/Jakarta', grid: true },
    mappings: [mapping], activeMapping: mapping.id, view: {} };
}

export const price = (value: number) => value.toFixed(3);
export const displayTime = (time: number, zone: string) => new Intl.DateTimeFormat('id-ID', {
  timeZone: zone, day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  hourCycle: 'h23',
}).format(new Date(time * 1000));
