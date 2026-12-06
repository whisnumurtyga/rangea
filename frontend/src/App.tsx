import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Activity, Bell, CalendarDays, Check, ChevronDown, ChevronRight, ChevronsUpDown, CircleAlert,
  Crosshair, Database, Eye, EyeOff, FolderOpen, Layers3, Minus, MoveVertical, PanelRightClose, PanelRightOpen,
  Pencil, Redo2, Settings2, Square, TrendingDown, TrendingUp, Type, Undo2, X, ArrowUpRight, MoveRight,
  SlidersHorizontal, ScanLine, LineChart, AlignHorizontalSpaceAround,
} from 'lucide-react';
import { Chart } from './Chart';
import { AlertPanel, DataPanel, DrawingPanel, Modal, NameForm, StyleFields, TemplatesPanel, WorkspacePanel, type Tab } from './Panels';
import { useCandles, useServerStatus, useWorkspaces } from './hooks';
import { api, defaultStyle, displayTime, drawingNames, frames, newMapping, newWorkspace, price, sources, type AlertData,
  type Drawing, type Mapping, type Settings, type Style, type Tool, type Workspace } from './types';
import './style.css';

const tools = [
  { id: 'cursor', icon: Crosshair, label: 'Kursor' }, { id: 'trend', icon: LineChart },
  { id: 'ray', icon: ArrowUpRight }, { id: 'horizontal', icon: Minus }, { id: 'horizontalRay', icon: MoveRight },
  { id: 'vertical', icon: AlignHorizontalSpaceAround }, { id: 'rectangle', icon: Square }, { id: 'brush', icon: Pencil },
  { id: 'text', icon: Type }, { id: 'fib', icon: ScanLine }, { id: 'priceRange', icon: MoveVertical },
  { id: 'dateRange', icon: CalendarDays }, { id: 'long', icon: TrendingUp }, { id: 'short', icon: TrendingDown },
] as const;

type Snapshot = Pick<Workspace, 'mappings' | 'activeMapping'>;
type History = { undo: Snapshot[]; redo: Snapshot[] };
type Action = { title: string; initial: string; label: string; run: (name: string) => void | Promise<void> };
type Confirmation = { title: string; copy: string; run: () => void | Promise<void> };
type Dialog = 'data' | 'settings' | 'templates' | 'newStyle';

export function App() {
  const store = useWorkspaces();
  const workspace = store.workspace;
  const [tool, setTool] = useState<Tool>('cursor');
  const [tab, setTab] = useState<Tab>('mapping');
  const [panel, setPanel] = useState(() => window.innerWidth > 820);
  const [selectedId, select] = useState<string | null>(null);
  const [clean, setClean] = useState(false);
  const [dialog, setDialog] = useState<Dialog>();
  const [action, setAction] = useState<Action>();
  const [confirmation, setConfirmation] = useState<Confirmation>();
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [style, setStyle] = useState<Style>(defaultStyle);
  const histories = useRef(new Map<string, History>());
  const previousId = useRef<string | undefined>(undefined);
  const requests = useRef(new Set<number>());
  const lastAlert = useRef<number | undefined>(undefined);
  const data = useCandles(workspace, refresh);
  const network = useServerStatus(() => setRefresh(value => value + 1));

  const mapping = workspace?.mappings.find(item => item.id === workspace.activeMapping) ?? workspace?.mappings[0];
  const selected = clean ? undefined : mapping?.drawings.find(d => d.id === selectedId);
  const history = workspace ? histories.current.get(workspace.id) : undefined;

  useEffect(() => {
    if (previousId.current !== workspace?.id) {
      previousId.current = workspace?.id;
      setClean(false); select(null); setTool('cursor');
    }
  }, [workspace?.id]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 4500);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    const run = async () => {
      try {
        const result = await api<AlertData>('/alerts');
        const latest = result.events[0];
        if (latest && lastAlert.current !== undefined && latest.id > lastAlert.current) {
          setNotice(`Alert terpicu · ${latest.label} · ${price(latest.price)}`);
        }
        lastAlert.current = latest?.id ?? 0;
      } catch { /* Connection status is polled separately. */ }
    };
    void run();
    const timer = setInterval(run, 5000);
    return () => clearInterval(timer);
  }, []);

  function patchSettings(patch: Partial<Settings>) {
    if (workspace) store.edit(workspace.id, w => ({ ...w, settings: { ...w.settings, ...patch } }));
  }

  function editMappings(update: (w: Workspace) => Snapshot) {
    if (!workspace) return;
    store.edit(workspace.id, w => {
      const stack = histories.current.get(w.id) ?? { undo: [], redo: [] };
      stack.undo.push({ mappings: w.mappings, activeMapping: w.activeMapping });
      if (stack.undo.length > 75) stack.undo.shift();
      stack.redo = [];
      histories.current.set(w.id, stack);
      return { ...w, ...update(w) };
    });
  }
  function applyHistory(direction: 'undo' | 'redo') {
    if (!workspace || !history) return;
    const snapshot = history[direction].pop();
    if (!snapshot) return;
    store.edit(workspace.id, w => {
      history[direction === 'undo' ? 'redo' : 'undo'].push({ mappings: w.mappings, activeMapping: w.activeMapping });
      return { ...w, ...snapshot };
    });
    setClean(false); select(null);
  }
  function editMapping(update: (item: Mapping) => Mapping) {
    if (!mapping) return;
    editMappings(w => ({ mappings: w.mappings.map(item => item.id === mapping.id ? update(item) : item), activeMapping: mapping.id }));
  }
  function updateDrawing(drawing: Drawing) {
    editMapping(item => ({ ...item, drawings: item.drawings.map(d => d.id === drawing.id ? drawing : d) }));
  }
  function removeDrawing(id: string) {
    editMapping(item => ({ ...item, drawings: item.drawings.filter(d => d.id !== id) }));
    if (selectedId === id) select(null);
  }
  function addDrawing(drawing: Drawing, isNew: boolean) {
    if (!isNew) { updateDrawing(drawing); return; }
    if (clean || !mapping) {
      editMappings(w => {
        const next = newMapping(clean ? `Mapping bersih ${w.mappings.length + 1}` : 'Mapping utama');
        return { mappings: [...w.mappings, { ...next, drawings: [drawing] }], activeMapping: next.id };
      });
      setClean(false);
      setNotice('Drawing tersimpan di mapping baru.');
    } else editMapping(item => ({ ...item, hidden: false, drawings: [...item.drawings, drawing] }));
    select(drawing.id); setTool('cursor');
    if (drawing.type === 'text') { setTab('mapping'); setPanel(true); }
  }
  function duplicateDrawing() {
    if (!selected) return;
    addDrawing({ ...selected, id: crypto.randomUUID(), name: `${selected.name.slice(0, 90)} · salin`,
      points: selected.points.map(point => ({ time: point.time, price: point.price + 0.25 })), locked: false }, true);
  }
  function chooseMapping(id: string) {
    if (!workspace) return;
    store.edit(workspace.id, w => ({ ...w, activeMapping: id }));
    select(null); setClean(false); setTool('cursor');
  }
  function createMapping() {
    setAction({ title: 'Mapping baru', initial: '', label: 'Buat mapping', run: name => {
      const next = newMapping(name);
      editMappings(w => ({ mappings: [...w.mappings, next], activeMapping: next.id }));
      select(null); setClean(false);
    } });
  }
  function toggleClean() {
    setClean(value => !value);
    select(null); setTool('cursor');
  }
  function changeTab(next: Tab) { setTab(next); setPanel(true); }
  function addWorkspace() {
    setAction({ title: 'Workspace baru', initial: '', label: 'Buat workspace', run: name => store.create(newWorkspace(name)) });
  }
  function run(operation: () => void | Promise<void>) {
    setError('');
    return Promise.resolve().then(operation).catch(err => setError((err as Error).message));
  }

  function exportWorkspace(workspace: Workspace) {
    const file = new Blob([JSON.stringify({ version: 1, workspace }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rangea-${workspace.name.replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 80)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importWorkspace(file: File) {
    void run(async () => {
      if (file.size > 8_000_000) throw new Error('Ukuran cadangan workspace maksimal 8 MB.');
      const backup = JSON.parse(await file.text());
      const source = backup?.workspace;
      if (backup?.version !== 1 || typeof source?.name !== 'string' || !Array.isArray(source.mappings)) {
        throw new Error('Pilih file cadangan workspace Rangea.');
      }
      const name = store.workspaces.some(item => item.name === source.name)
        ? `${source.name.slice(0, 90)} · impor` : source.name;
      await store.create({ ...source, id: crypto.randomUUID(), name });
      setNotice('Workspace diimpor beserta mapping.');
    });
  }

  useEffect(() => {
    function handle(event: KeyboardEvent) {
      const target = event.composedPath()[0];
      if (event.defaultPrevented || target instanceof Element && target.closest('input,textarea,select,dialog,[contenteditable]')) return;
      if (event.key === 'Escape') { setTool('cursor'); select(null); }
      if (event.key === 'Delete' && selected) removeDrawing(selected.id);
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault(); applyHistory(event.shiftKey ? 'redo' : 'undo');
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') {
        event.preventDefault(); applyHistory('redo');
      }
    }
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  });

  function requestEarlier() {
    if (data.page.older !== null) { data.earlier(); return; }
    const first = data.page.first;
    if (!workspace || workspace.settings.source !== 'dukascopy' || !first || requests.current.has(first) ||
        network.status?.download?.state === 'running') return;
    requests.current.add(first);
    const end = new Date(first * 1000);
    end.setUTCDate(0);
    const start = new Date(end);
    start.setUTCDate(5);
    void api(`/download?start=${start.toISOString().slice(0, 10)}&end=${end.toISOString().slice(0, 10)}`, 'POST')
      .then(network.poll).catch(() => requests.current.delete(first));
  }

  function saveView(range: [number, number]) {
    if (!workspace || range[0] >= range[1]) return;
    const key = `${workspace.settings.source}:${workspace.frame}`;
    store.edit(workspace.id, w => {
      const previous = w.view[key];
      if (previous?.[0] === range[0] && previous[1] === range[1]) return w;
      return { ...w, view: { ...w.view, [key]: range } };
    });
  }

  if (!workspace) return <main className="boot">
    <div className="brand-mark"><Activity size={22} /></div><h1>Rangea</h1>
    <p>{store.error || 'Membuka workspace…'}</p>
    {store.error && <button className="primary" onClick={store.retry}>Coba lagi</button>}
  </main>;

  const { settings, frame } = workspace;
  const last = data.page.bars.at(-1);
  const previous = data.page.bars.at(-2);
  const delta = last && previous ? last.close - previous.close : undefined;
  const positive = delta === undefined || delta >= 0;
  const job = network.status?.download;
  const historyIssue = network.status?.history?.issue;
  const activeDrawings = !clean && !mapping?.hidden ? mapping?.drawings ?? [] : [];
  const saveText = store.error ? 'Gagal menyimpan' : store.saving ? 'Menyimpan…' : 'Tersimpan';
  const timezone = { 'Asia/Jakarta': 'WIB', 'America/New_York': 'New York', UTC: 'UTC' }[settings.zone];
  const tabs: { id: Tab; name: string; icon: typeof Layers3 }[] = [
    { id: 'mapping', name: 'Mapping', icon: Layers3 }, { id: 'workspaces', name: 'Workspace', icon: FolderOpen },
    { id: 'alerts', name: 'Alert', icon: Bell },
  ];
  let modal: ReactNode;
  if (dialog === 'data') modal = <Modal title="Sumber dan cakupan data" onClose={() => setDialog(undefined)}>
    <DataPanel settings={settings} status={network.status} gapRanges={data.page.gaps} onSource={source => patchSettings({ source })}
      onImport={file => void run(async () => {
        const result = await api<{ count: number }>('/import', 'POST', file);
        patchSettings({ source: 'csv' }); setRefresh(value => value + 1); setNotice(`${result.count} candle H1 diimpor.`); setDialog(undefined);
      })}
      onDownload={(start, end) => void run(async () => {
        await api(`/download?start=${start}&end=${end}`, 'POST'); patchSettings({ source: 'dukascopy' }); await network.poll();
      })}
      onResume={() => void run(async () => { await api('/download?resume=true', 'POST'); await network.poll(); })} />
    {error && <p className="error-text" role="alert">{error}</p>}
  </Modal>;
  if (dialog === 'settings') modal = <Modal title="Pengaturan chart" onClose={() => setDialog(undefined)}>
    <div className="form-stack">
      <label>Zona waktu<select value={settings.zone} onChange={e => patchSettings({ zone: e.target.value as Settings['zone'] })}>
        <option>Asia/Jakarta</option><option>America/New_York</option><option>UTC</option>
      </select></label>
      <label className="check-row"><input type="checkbox" checked={settings.normalize} onChange={e => patchSettings({ normalize: e.target.checked })} /> Normalisasi open Daily, Weekly, dan Monthly</label>
      <label className="check-row"><input type="checkbox" checked={settings.grid} onChange={e => patchSettings({ grid: e.target.checked })} /> Tampilkan grid chart</label>
    </div>
  </Modal>;
  if (dialog === 'templates') modal = <Modal title="Template gaya" onClose={() => setDialog(undefined)}>
    <TemplatesPanel style={selected?.style ?? style} onError={setError} onApply={next => {
      if (selected) updateDrawing({ ...selected, style: next }); else setStyle(next);
      setNotice('Template gaya diterapkan.'); setDialog(undefined);
    }} />
  </Modal>;
  if (dialog === 'newStyle') modal = <Modal title="Gaya drawing baru" onClose={() => setDialog(undefined)}>
    <StyleFields style={style} onStyle={setStyle} />
    <button className="outline wide" onClick={() => setDialog('templates')}>Template gaya</button>
  </Modal>;
  if (action) modal = <Modal title={action.title} onClose={() => setAction(undefined)}>
    <NameForm initial={action.initial} label={action.label} onSave={name => void run(async () => { await action.run(name); setAction(undefined); })} />
    {error && <p className="error-text" role="alert">{error}</p>}
  </Modal>;
  if (confirmation) modal = <Modal title={confirmation.title} onClose={() => setConfirmation(undefined)}>
    <p className="muted">{confirmation.copy}</p>
    <div className="confirm-row"><button className="outline" onClick={() => setConfirmation(undefined)}>Batal</button>
      <button className="danger-button" onClick={() => void run(async () => { await confirmation.run(); setConfirmation(undefined); })}>Hapus</button></div>
    {error && <p className="error-text" role="alert">{error}</p>}
  </Modal>;

  return <div className="app">
    <header className="masthead">
      <div className="brand"><div className="brand-mark"><Activity size={20} strokeWidth={2.2} /></div><span>Rangea</span></div>
      <span className="header-separator" />
      <button className="workspace-picker" title="Kelola workspace" onClick={() => changeTab('workspaces')}><FolderOpen size={16} /><span>{workspace.name}</span><ChevronsUpDown size={13} /></button>
      <div className="header-right">
        <button className="save-status" disabled={!store.error} onClick={store.retry}>{store.error ? <CircleAlert size={14} /> : <Check size={15} />}{saveText}</button>
        <button className="outline header-data" aria-label="Kelola data" onClick={() => { setError(''); setDialog('data'); }}><Database size={15} /><span>Kelola data</span></button>
        <button className="icon-button top-settings" title="Pengaturan chart" aria-label="Pengaturan chart" onClick={() => setDialog('settings')}><Settings2 size={18} /></button>
      </div>
    </header>
    <div className="chart-toolbar">
      <div className="symbol-chip"><div className="gold-icon"><span /><span /><span /></div><strong>XAUUSD</strong><span className="symbol-currency">BID</span></div>
      <span className="header-separator" />
      <div className="timeframes" aria-label="Timeframe">
        {(Object.entries(frames) as [Workspace['frame'], string][]).map(([id, label]) => <button
          key={id} aria-pressed={id === frame} className={id === frame ? 'active' : ''}
          onClick={() => store.edit(workspace.id, w => ({ ...w, frame: id }))}>{label}</button>)}
      </div>
      <span className="header-separator" />
      <div className="history-buttons">
        <button className="icon-button" title="Urungkan (Ctrl+Z)" aria-label="Urungkan" disabled={!history?.undo.length} onClick={() => applyHistory('undo')}><Undo2 size={17} /></button>
        <button className="icon-button" title="Ulangi (Ctrl+Shift+Z)" aria-label="Ulangi" disabled={!history?.redo.length} onClick={() => applyHistory('redo')}><Redo2 size={17} /></button>
      </div>
      <div className="toolbar-right">
        <button className={`outline clean-button ${clean ? 'active-outline' : ''}`} aria-label="Clean view" aria-pressed={clean} onClick={toggleClean}>{clean ? <EyeOff size={15} /> : <Eye size={15} />}<span>Clean view</span></button>
        <button className="outline toolbar-alert" aria-label="Alert" onClick={() => changeTab('alerts')}><Bell size={15} /><span>Alert</span></button>
        <button className="icon-button" title={panel ? 'Tutup panel' : 'Buka panel'} aria-label={panel ? 'Tutup panel' : 'Buka panel'} onClick={() => setPanel(!panel)}>{panel ? <PanelRightClose size={19} /> : <PanelRightOpen size={19} />}</button>
      </div>
    </div>
    <div className={`workbench ${panel ? 'has-panel' : ''}`}>
      <nav className="drawing-toolbar" aria-label="Alat drawing">
        {tools.map(({ id, icon: Icon, ...item }, index) => <div className={`tool-slot ${[1, 6, 10, 12].includes(index) ? 'tool-separator' : ''}`} key={id}>
          <button className={`tool-button ${tool === id ? 'active' : ''}`} title={'label' in item ? item.label : drawingNames[id as keyof typeof drawingNames]}
            aria-label={'label' in item ? item.label : drawingNames[id as keyof typeof drawingNames]} aria-pressed={tool === id}
            onClick={() => setTool(tool === id ? 'cursor' : id)}><Icon size={18} strokeWidth={1.65} /></button>
        </div>)}
        <button className="tool-button style-tool" title="Gaya drawing baru" aria-label="Gaya drawing baru" onClick={() => setDialog('newStyle')}><SlidersHorizontal size={17} /></button>
      </nav>
      <main className="chart-area">
        <div className="instrument">
          <div><div className="instrument-title"><h1>XAUUSD</h1>
            <button className={`source-badge ${settings.source === 'demo' ? 'demo' : ''}`} onClick={() => setDialog('data')}><span />{sources[settings.source]}<ChevronDown size={12} /></button></div>
            <p>Gold / US Dollar</p></div>
          <div className="metric"><strong>{last ? price(last.close) : '—'}</strong><span>USD</span>
            {delta !== undefined && previous && <small className={positive ? 'up' : 'down'}>{positive ? '+' : ''}{delta.toFixed(3)} ({positive ? '+' : ''}{(delta / previous.close * 100).toFixed(2)}%)</small>}</div>
        </div>
        <div className="chart-card">
          <Chart bars={data.page.bars} frame={frame} settings={settings} chartKey={data.key}
            savedView={workspace.view[`${settings.source}:${frame}`]} tool={tool} style={style} drawings={activeDrawings}
            selected={selectedId} onSelect={select} onCommit={addDrawing} onView={saveView} onEarlier={requestEarlier} />
          {!last && <div className="chart-empty"><div className="empty-icon"><LineChart size={26} /></div>
            <strong>{data.loading ? 'Memuat candle…' : 'Belum ada candle'}</strong>
            {!data.loading && <><p>{data.error || (settings.source === 'dukascopy'
              ? historyIssue || 'Rangea sedang mengambil data historis Dukascopy BID secara otomatis.' : 'Impor file CSV H1.')}</p>
              <button className="outline" onClick={() => setDialog('data')}><Database size={15} /> Kelola data</button></>}
          </div>}
        </div>
        <div className="chart-footer">
          <div className="chart-footer-left">
            <span><span className={network.online ? settings.source === 'demo' ? 'status-violet' : 'status-green' : 'status-amber'} />
              {!network.online ? 'Backend terputus' : settings.source === 'demo' ? 'Demo · sintetis' : 'Historical'}</span>
            {data.page.last !== null && settings.source !== 'demo' && <span className="last-update">Data terakhir {displayTime(data.page.last, settings.zone)}</span>}
            {settings.source === 'dukascopy' && historyIssue && <span className="chart-warn" title={historyIssue}>Data terbaru belum tersedia</span>}
            {settings.normalize && !['1h', '4h'].includes(frame) && <span className="chart-note">Open sesi diolah</span>}
            {data.page.gaps.length > 0 && <button className="warn-link" onClick={() => setDialog('data')}>{data.page.gaps.length} rentang gap</button>}
            {settings.source === 'dukascopy' && job && job.state !== 'done' && <button className="warn-link" onClick={() => setDialog('data')}>{job.state === 'paused' ? 'Unduhan terjeda' : 'Mengunduh arsip…'}</button>}
          </div>
          <button className="timezone-button" title="Zona waktu chart" onClick={() => setDialog('settings')}>{timezone}<ChevronDown size={12} /></button>
        </div>
      </main>
      {panel && <aside className="side-panel">
        <div className="panel-tabs" role="tablist" aria-label="Panel kanan">
          {tabs.map(({ id, name, icon: Icon }) => <button key={id} role="tab" aria-selected={id === tab} className={id === tab ? 'active' : ''} onClick={() => setTab(id)}><Icon size={14} />{name}</button>)}
        </div>
        <div className="panel-scroll">
          {tab === 'mapping' && <DrawingPanel workspace={workspace} mapping={mapping} selected={selected} clean={clean}
            onSelectMapping={chooseMapping} onNewMapping={createMapping} onClean={toggleClean} onChoose={select}
            onChange={updateDrawing} onDelete={removeDrawing} onDuplicate={duplicateDrawing}
            onHideAll={() => editMapping(item => ({ ...item, hidden: !item.hidden }))}
            onRenameMapping={() => mapping && setAction({ title: 'Ubah nama mapping', initial: mapping.name, label: 'Simpan', run: name => editMapping(item => ({ ...item, name })) })}
            onDeleteMapping={() => mapping && setConfirmation({ title: 'Hapus mapping?', copy: `Objek di ${mapping.name} akan ikut dihapus. Anda dapat mengurungkan tindakan ini dalam sesi ini.`, run: () => {
              editMappings(w => {
                const remaining = w.mappings.filter(item => item.id !== mapping.id);
                return { mappings: remaining, activeMapping: remaining[0]?.id ?? null };
              });
              select(null);
            } })}
            onTemplates={() => setDialog('templates')} />}
          {tab === 'workspaces' && <WorkspacePanel list={store.workspaces} current={workspace} onPick={store.pick} onNew={addWorkspace}
            onExport={() => exportWorkspace(workspace)} onImport={importWorkspace}
            onRename={() => setAction({ title: 'Ubah nama workspace', initial: workspace.name, label: 'Simpan', run: name => store.edit(workspace.id, w => ({ ...w, name })) })}
            onDuplicate={() => setAction({ title: 'Duplikat workspace', initial: `${workspace.name.slice(0, 91)} · salin`, label: 'Duplikat', run: name => store.create({ ...workspace, id: crypto.randomUUID(), name }) })}
            onDelete={() => setConfirmation({ title: 'Hapus workspace?', copy: `${workspace.name} beserta seluruh mapping akan dihapus dari database.`, run: () => store.remove(workspace) })} />}
          {tab === 'alerts' && <AlertPanel level={selected && ['horizontal', 'horizontalRay'].includes(selected.type) ? selected.points[0].price : last?.close}
            zone={settings.zone} onError={setError} />}
        </div>
        <div className="panel-bottom"><span><Layers3 size={14} /> {workspace.symbol}</span><button title="Pengaturan chart" onClick={() => setDialog('settings')}><ChevronRight size={15} /></button></div>
      </aside>}
    </div>
    {(notice || (error && !modal) || data.error && last) && <div className={`toast ${error || data.error ? 'error-toast' : ''}`} role="status">
      {error || data.error ? <CircleAlert size={17} /> : <Check size={17} />}<span>{error || data.error || notice}</span>
      <button className="icon-button" aria-label="Tutup notifikasi" onClick={() => { setNotice(''); setError(''); }}><X size={15} /></button>
    </div>}
    {modal}
  </div>;
}
