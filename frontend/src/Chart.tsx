import { useEffect, useRef, useState } from 'react';
import {
  CandlestickSeries, ColorType, CrosshairMode, TickMarkType, createChart,
  type IChartApi, type ISeriesApi, type ISeriesPrimitive, type Logical, type Time, type UTCTimestamp,
} from 'lightweight-charts';
import { RotateCcw, Minus, Plus, MoveHorizontal } from 'lucide-react';
import { hitDrawing, renderDrawing } from './drawing';
import {
  type Bar, type Drawing, type Point, type Settings, type Tool, type Style, type Frame,
  drawingNames, frames, price,
} from './types';

const simple = new Set<Tool>(['horizontal', 'horizontalRay', 'vertical', 'text']);
const position = new Set<Tool>(['long', 'short']);
const step: Record<Frame, number> = { '1h': 3600, '4h': 14400, '1d': 86400, '1w': 604800, '1mo': 2629800 };

type Props = {
  bars: Bar[]; frame: Frame; settings: Settings; chartKey: string; tool: Tool; style: Style;
  drawings: Drawing[]; selected: string | null; onSelect: (id: string | null) => void;
  onCommit: (drawing: Drawing, isNew: boolean) => void; onEarlier: () => void;
  onView: (range: [number, number]) => void; savedView?: [number, number];
};
type XY = { x: number; y: number };
type Gesture = { drawing: Drawing; at: Point; client: XY; handle: number; isNew: boolean };
const times = (bar: Bar) => bar.time as UTCTimestamp;

export function Chart(props: Props) {
  const latest = useRef(props);
  latest.current = props;
  const host = useRef<HTMLDivElement>(null);
  const chart = useRef<IChartApi | null>(null);
  const series = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const currentBars = useRef<Bar[]>([]);
  const previousKey = useRef('');
  const [hover, setHover] = useState<Bar>();
  const [guide, setGuide] = useState('');
  const refresh = useRef(() => {});
  const preview = useRef<Drawing | undefined>(undefined);
  const pending = useRef<Drawing | undefined>(undefined);
  const gesture = useRef<Gesture | undefined>(undefined);
  const interactive = useRef(false);
  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const saveCurrentView = useRef(() => {});

  function chartTime(index: number) {
    const bars = currentBars.current;
    if (bars.length === 0) return 0;
    const left = Math.min(Math.max(Math.floor(index), 0), bars.length - 1);
    const right = bars[left + 1];
    const size = right ? right.time - bars[left].time : step[latest.current.frame];
    return bars[left].time + (index - left) * size;
  }

  function logical(time: number) {
    const bars = currentBars.current;
    if (bars.length === 0) return 0;
    if (time < bars[0].time) return (time - bars[0].time) / step[latest.current.frame];
    let lo = 0, hi = bars.length - 1;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (bars[mid].time <= time) lo = mid;
      else hi = mid - 1;
    }
    const distance = bars[lo + 1] ? bars[lo + 1].time - bars[lo].time : step[latest.current.frame];
    return lo + (time - bars[lo].time) / distance;
  }

  useEffect(() => {
    const el = host.current!;
    const instance = createChart(el, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: '#12131b' }, textColor: '#8c90a3',
        fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, attributionLogo: true,
      },
      crosshair: { mode: CrosshairMode.Normal,
        vertLine: { color: '#727689', labelBackgroundColor: '#373345' },
        horzLine: { color: '#727689', labelBackgroundColor: '#373345' },
      },
      rightPriceScale: { borderColor: '#262733', minimumWidth: 77, scaleMargins: { top: 0.15, bottom: 0.13 } },
      timeScale: { borderColor: '#262733', timeVisible: true, secondsVisible: false, rightOffset: 7, minBarSpacing: 1 },
    });
    const candles = instance.addSeries(CandlestickSeries, {
      upColor: '#46cdb1', downColor: '#ec7181', borderVisible: false, wickUpColor: '#46cdb1',
      wickDownColor: '#ec7181', priceFormat: { type: 'price', precision: 3, minMove: 0.001 },
      lastValueVisible: true, priceLineVisible: true, priceLineWidth: 1,
    });
    chart.current = instance;
    series.current = candles;
    const scale = instance.timeScale();
    const pane = instance.panes()[0];
    const width = () => scale.width();
    const height = () => pane.getHeight();
    const project = (p: Point): XY => ({ x: scale.logicalToCoordinate(logical(p.time) as Logical) ?? 0,
      y: candles.priceToCoordinate(p.price) ?? 0 });
    const unproject = (p: XY): Point | null => {
      const index = scale.coordinateToLogical(p.x), value = candles.coordinateToPrice(p.y);
      if (index == null || value == null || !currentBars.current.length) return null;
      return { time: Math.min(4102444800, Math.max(0, chartTime(index))), price: value };
    };
    const renderer: ReturnType<NonNullable<ISeriesPrimitive<Time>['paneViews']>>[number] = {
      zOrder: () => 'top',
      renderer: () => ({
        draw: target => target.useMediaCoordinateSpace(({ context, mediaSize }) => {
          if (!currentBars.current.length) return;
          const temporary = preview.current;
          for (const d of latest.current.drawings) {
            if (!d.hidden && d.id !== temporary?.id)
              renderDrawing(context, d, project, mediaSize.width, mediaSize.height, d.id === latest.current.selected);
          }
          if (temporary) renderDrawing(context, temporary, project, mediaSize.width, mediaSize.height, true);
        }),
      }),
    };
    const primitive: ISeriesPrimitive<Time> = {
      attached: ({ requestUpdate }) => { refresh.current = requestUpdate; },
      paneViews: () => [renderer],
    };
    candles.attachPrimitive(primitive);
    instance.subscribeCrosshairMove(param => {
      if (typeof param.time !== 'number') { setHover(undefined); return; }
      const at = Math.round(logical(param.time));
      setHover(currentBars.current[at]);
    });

    saveCurrentView.current = () => {
      const visible = scale.getVisibleLogicalRange();
      if (!visible || !currentBars.current.length) return;
      latest.current.onView([Math.max(0, Math.round(chartTime(visible.from))), Math.round(chartTime(visible.to))]);
    };
    const visibleChanged = (range: { from: number; to: number } | null) => {
      if (range && range.from < 12 && currentBars.current.length && interactive.current) latest.current.onEarlier();
      if (interactive.current) {
        clearTimeout(debounce.current);
        debounce.current = setTimeout(saveCurrentView.current, 400);
      }
    };
    scale.subscribeVisibleLogicalRangeChange(visibleChanged);
    const coords = (event: PointerEvent): XY => {
      const rect = el.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const consume = (event: PointerEvent) => { event.preventDefault(); event.stopPropagation(); };
    function stopPending() {
      preview.current = undefined;
      pending.current = undefined;
      gesture.current = undefined;
      setGuide('');
      refresh.current();
    }
    function commit(drawing: Drawing, isNew: boolean) {
      stopPending();
      latest.current.onCommit(drawing, isNew);
    }
    function down(event: PointerEvent) {
      if (event.button !== 0 || (event.target as Element).closest('a,button')) return;
      const pixel = coords(event);
      if (pixel.x < 0 || pixel.x > width() || pixel.y < 0 || pixel.y > height()) return;
      const at = unproject(pixel);
      if (!at) return;
      const state = latest.current;
      const tool = state.tool;
      if (tool !== 'cursor') {
        consume(event);
        if (simple.has(tool)) {
          commit({ id: crypto.randomUUID(), type: tool, name: drawingNames[tool], points: [at], style: state.style,
            text: tool === 'text' ? 'Catatan' : '', hidden: false, locked: false }, true);
          return;
        }
        if (pending.current) {
          const drawing = pending.current;
          if (position.has(drawing.type) && drawing.points.length === 1) {
            pending.current = { ...drawing, points: [drawing.points[0], at] };
            setGuide('Klik untuk menentukan stop');
          } else commit({ ...drawing, points: [...drawing.points, at] }, true);
          return;
        }
        const drawing: Drawing = { id: crypto.randomUUID(), type: tool, name: drawingNames[tool], points: [at],
          style: state.style, text: '', hidden: false, locked: false };
        gesture.current = { drawing, at, handle: -1, isNew: true, client: pixel };
        preview.current = drawing;
        el.setPointerCapture(event.pointerId);
        refresh.current();
        return;
      }
      const selected = state.drawings.find(d => d.id === state.selected && !d.hidden);
      const others = [...state.drawings].reverse().filter(d => !d.hidden && d.id !== state.selected);
      for (const d of selected ? [selected, ...others] : others) {
        const handle = hitDrawing(d, project, pixel, width(), height(), d.id === state.selected);
        if (handle === null) continue;
        consume(event);
        state.onSelect(d.id);
        if (!d.locked) {
          gesture.current = { drawing: d, at, handle, isNew: false, client: pixel };
          el.setPointerCapture(event.pointerId);
        }
        return;
      }
      interactive.current = true;
      state.onSelect(null);
    }
    function move(event: PointerEvent) {
      const pixel = coords(event);
      const g = gesture.current;
      const waiting = pending.current;
      if (!g && !waiting) return;
      const at = unproject(pixel);
      if (!at) return;
      if (!g && waiting) {
        preview.current = { ...waiting, points: [...waiting.points, at] };
      } else if (g) {
        consume(event);
        if (g.isNew) {
          const points = preview.current?.points ?? g.drawing.points;
          if (g.drawing.type === 'brush') {
            const last = project(points.at(-1)!);
            if (Math.hypot(last.x - pixel.x, last.y - pixel.y) >= 3 && points.length < 1500)
              preview.current = { ...g.drawing, points: [...points, at] };
          } else preview.current = { ...g.drawing, points: [g.at, at] };
        } else if (g.handle >= 0) {
          let points = g.drawing.points.map((p, i) => i === g.handle ? at : p);
          if (g.drawing.type === 'brush' && points.length > 2) {
            const selectedPoint = g.drawing.points[g.handle];
            const last = points.length - 1;
            points = g.drawing.points.map((p, i) => {
              const weight = g.handle === 0 ? 1 - i / last : i / last;
              return { time: Math.max(0, p.time + (at.time - selectedPoint.time) * weight),
                price: p.price + (at.price - selectedPoint.price) * weight };
            });
          }
          preview.current = { ...g.drawing, points };
        } else {
          preview.current = { ...g.drawing, points: g.drawing.points.map(p => ({
            time: Math.max(0, p.time + at.time - g.at.time), price: p.price + at.price - g.at.price,
          })) };
        }
      }
      refresh.current();
    }
    function up(event: PointerEvent) {
      const g = gesture.current;
      if (!g) return;
      consume(event);
      gesture.current = undefined;
      const pixel = coords(event), at = unproject(pixel);
      if (!g.isNew) {
        if (preview.current) commit(preview.current, false);
        return;
      }
      const moved = Math.hypot(pixel.x - g.client.x, pixel.y - g.client.y) > 4;
      if (g.drawing.type === 'brush') {
        if (preview.current && preview.current.points.length > 1) commit(preview.current, true);
        else stopPending();
      } else if (moved && at && !position.has(g.drawing.type)) {
        commit({ ...g.drawing, points: [g.at, at] }, true);
      } else {
        pending.current = moved && at ? { ...g.drawing, points: [g.at, at] } : g.drawing;
        setGuide(moved && at ? 'Klik untuk menentukan stop' :
          position.has(g.drawing.type) ? 'Klik untuk menentukan target' : 'Klik titik kedua atau tekan Esc');
        refresh.current();
      }
    }
    function key(event: KeyboardEvent) { if (event.key === 'Escape') stopPending(); }
    function wheel() { interactive.current = true; }
    el.addEventListener('pointerdown', down, true);
    el.addEventListener('pointermove', move, true);
    el.addEventListener('pointerup', up, true);
    el.addEventListener('pointercancel', stopPending);
    el.addEventListener('wheel', wheel, { capture: true, passive: true });
    window.addEventListener('keydown', key);
    return () => {
      el.removeEventListener('pointerdown', down, true);
      el.removeEventListener('pointermove', move, true);
      el.removeEventListener('pointerup', up, true);
      el.removeEventListener('pointercancel', stopPending);
      el.removeEventListener('wheel', wheel, true);
      window.removeEventListener('keydown', key);
      clearTimeout(debounce.current);
      instance.remove();
      chart.current = null;
    };
  }, []);

  useEffect(() => {
    clearTimeout(debounce.current);
    const instance = chart.current;
    if (!instance || !series.current) return;
    const scale = instance.timeScale();
    const old = currentBars.current;
    const before = scale.getVisibleLogicalRange();
    const change = previousKey.current !== props.chartKey || old.length === 0;
    interactive.current = false;
    currentBars.current = props.bars;
    previousKey.current = props.chartKey;
    series.current.setData(props.bars.map(bar => ({ time: times(bar), open: bar.open, high: bar.high, low: bar.low, close: bar.close })));
    setHover(undefined);
    if (props.bars.length) {
      if (change && props.savedView && props.savedView[0] < props.savedView[1]) {
        scale.setVisibleLogicalRange({ from: logical(props.savedView[0]), to: logical(props.savedView[1]) });
      } else if (!change && before) {
        const offset = props.bars.findIndex(bar => bar.time === old[0].time);
        if (offset >= 0) scale.setVisibleLogicalRange({ from: before.from + offset, to: before.to + offset });
      } else {
        scale.setVisibleLogicalRange({ from: Math.max(-2, props.bars.length - 100), to: props.bars.length + 6 });
      }
    }
    refresh.current();
  }, [props.bars, props.chartKey]);

  useEffect(() => {
    const zone = props.settings.zone;
    const fmt = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: zone });
    const date = fmt({ day: '2-digit', month: 'short', year: 'numeric' });
    const time = fmt({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const day = fmt({ day: 'numeric' }), month = fmt({ month: 'short' }), year = fmt({ year: 'numeric' });
    chart.current?.applyOptions({
      grid: { vertLines: { color: '#20212b', visible: props.settings.grid }, horzLines: { color: '#20212b', visible: props.settings.grid } },
      localization: { timeFormatter: (value: Time) => typeof value === 'number' ? `${date.format(value * 1000)} ${time.format(value * 1000)}` : String(value) },
      timeScale: { tickMarkFormatter: (value: Time, kind: TickMarkType) => {
        if (typeof value !== 'number') return null;
        const stamp = value * 1000;
        if (kind === TickMarkType.Year) return year.format(stamp);
        if (kind === TickMarkType.Month) return month.format(stamp);
        if (kind === TickMarkType.DayOfMonth) return day.format(stamp);
        return time.format(stamp);
      } },
    });
  }, [props.settings.zone, props.settings.grid]);

  useEffect(() => {
    preview.current = undefined; pending.current = undefined; gesture.current = undefined;
    setGuide(''); refresh.current();
  }, [props.tool, props.chartKey]);
  useEffect(() => { refresh.current(); }, [props.drawings, props.selected]);

  function zoom(factor: number) {
    const scale = chart.current?.timeScale(), current = scale?.getVisibleLogicalRange();
    if (!scale || !current) return;
    const half = Math.max(3, (current.to - current.from) / 2 * factor), center = (current.to + current.from) / 2;
    interactive.current = true;
    scale.setVisibleLogicalRange({ from: center - half, to: center + half });
    saveCurrentView.current();
  }
  function reset() {
    const count = currentBars.current.length;
    if (!count) return;
    interactive.current = false;
    chart.current?.timeScale().setVisibleLogicalRange({ from: Math.max(-2, count - 100), to: count + 6 });
    chart.current?.priceScale('right').setAutoScale(true);
    saveCurrentView.current();
  }

  const bar = hover ?? props.bars.at(-1);
  const positive = bar ? bar.close >= bar.open : true;
  return <div className="chart-wrap">
    <div ref={host} className={`chart-host ${props.tool !== 'cursor' ? 'chart-drawing' : ''}`} role="figure" aria-label="Chart harga XAUUSD" />
    <div className="chart-legend">
      <div className="legend-first"><span className="legend-dot" /><strong>Gold / US Dollar</strong><span>·</span><span>{frames[props.frame]}</span><span>·</span><span>BID</span></div>
      {bar && <div className={`ohlc ${positive ? 'up' : 'down'}`}>
        {(['open', 'high', 'low', 'close'] as const).map(key => <span key={key}><b>{key[0].toUpperCase()}</b> {price(bar[key])}</span>)}
        {!bar.closed && <span className="chart-warn">Berjalan</span>}
        {bar.missing_hours > 0 && <span className="chart-warn">Kurang {bar.missing_hours} H1</span>}
        {bar.normalization_pending && <span className="chart-warn">Open mentah · close sebelumnya belum ada</span>}
        {bar.adjusted && <span className="chart-note">Open asli {price(bar.raw_open)}</span>}
      </div>}
    </div>
    {guide && <div className="draw-guide" role="status">{guide}</div>}
    {props.bars.length > 0 && <div className="chart-controls">
      <button title="Perkecil chart" aria-label="Perkecil chart" onClick={() => zoom(1.25)}><Minus size={15} /></button>
      <button title="Perbesar chart" aria-label="Perbesar chart" onClick={() => zoom(.8)}><Plus size={15} /></button>
      <button title="Skala harga otomatis" aria-label="Skala harga otomatis" onClick={() => chart.current?.priceScale('right').setAutoScale(true)}><MoveHorizontal size={15} /></button>
      <button title="Reset tampilan" aria-label="Reset tampilan" onClick={reset}><RotateCcw size={14} /></button>
    </div>}
  </div>;
}
