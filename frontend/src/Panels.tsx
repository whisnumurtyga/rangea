import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  Bell, ChartNoAxesCombined, Check, ChevronDown, CircleHelp, Copy, Database, Download, Eye, EyeOff,
  Layers3, Lock, Pencil, Plus, SlidersHorizontal, Trash2, Unlock, Upload, X,
} from 'lucide-react';
import { api, displayTime, drawingNames, price, sources, type AlertData, type Drawing, type Mapping,
  type Settings, type Source, type Status, type Style, type Template, type Workspace } from './types';

export type Tab = 'mapping' | 'workspaces' | 'alerts';

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => { dialog.current?.showModal(); }, []);
  return <dialog ref={dialog} className="dialog" aria-labelledby={titleId} onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="dialog-body">
      <header><h2 id={titleId}>{title}</h2><button className="icon-button" aria-label="Tutup dialog" onClick={onClose}><X size={18} /></button></header>
      {children}
    </div>
  </dialog>;
}

export function NameForm({ initial, label, onSave }: { initial: string; label: string; onSave: (name: string) => void }) {
  const [value, setValue] = useState(initial);
  return <form className="form-stack" onSubmit={event => { event.preventDefault(); if (value.trim()) onSave(value.trim()); }}>
    <label>Nama<input autoFocus required maxLength={100} value={value} onChange={event => setValue(event.target.value)} /></label>
    <button className="primary" type="submit">{label}</button>
  </form>;
}

export function DrawingPanel({ workspace, mapping, selected, clean, onSelectMapping, onNewMapping, onClean,
  onChoose, onChange, onDelete, onDuplicate, onHideAll, onRenameMapping, onDeleteMapping, onTemplates }:
  { workspace: Workspace; mapping?: Mapping; selected?: Drawing; clean: boolean; onSelectMapping: (id: string) => void;
    onNewMapping: () => void; onClean: () => void; onChoose: (id: string) => void;
    onChange: (d: Drawing) => void; onDelete: (id: string) => void; onDuplicate: () => void; onHideAll: () => void;
    onRenameMapping: () => void; onDeleteMapping: () => void; onTemplates: () => void }) {
  return <div className="panel-content">
    <div className="section-heading"><div><h2>Mapping</h2><p>Objek analisis XAUUSD</p></div>
      <button className="icon-button outlined" title="Mapping baru" aria-label="Mapping baru" onClick={onNewMapping}><Plus size={17} /></button>
    </div>
    <div className="mapping-card">
      <Layers3 size={17} />
      <select aria-label="Pilih mapping" value={clean ? '' : mapping?.id ?? ''} onChange={event => onSelectMapping(event.target.value)}>
        <option value="" disabled>Tampilan bersih</option>
        {workspace.mappings.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select><ChevronDown size={14} />
    </div>
    {!clean && mapping && <div className="mapping-actions">
      <button className="subtle-button" onClick={onRenameMapping}><Pencil size={13} /> Ubah nama</button>
      <button className="icon-button" title="Hapus mapping" aria-label="Hapus mapping" onClick={onDeleteMapping}><Trash2 size={14} /></button>
    </div>}
    <div className="panel-divider" />
    <div className="section-heading object-heading"><h3>Objek <span>{clean ? 0 : mapping?.drawings.length ?? 0}</span></h3>
      <button className="icon-button" aria-label={mapping?.hidden ? 'Tampilkan semua objek' : 'Sembunyikan semua objek'}
        title={mapping?.hidden ? 'Tampilkan semua objek' : 'Sembunyikan semua objek'}
        disabled={clean || !mapping?.drawings.length} onClick={onHideAll}>
        {mapping?.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
    {clean || !mapping?.drawings.length ? <div className="empty-drawings">
      <div className="empty-icon"><Layers3 size={25} strokeWidth={1.35} /></div>
      <strong>{clean ? 'Tampilan bersih aktif' : 'Belum ada objek'}</strong>
      <p>{clean ? 'Drawing baru akan disimpan ke mapping baru.' : 'Pilih alat di sisi kiri untuk menambahkan drawing ke chart.'}</p>
      {clean && <button className="text-button" onClick={onClean}>Kembali ke mapping</button>}
    </div> : <div className="objects">
      {mapping.drawings.map(d => <div className={`object-row ${d.id === selected?.id ? 'selected' : ''}`} key={d.id}>
        <button className="object-name" title={drawingNames[d.type]} onClick={() => onChoose(d.id)}><i style={{ background: d.style.color }} /><span>{d.name}</span></button>
        <button className="icon-button" title={d.hidden ? 'Tampilkan' : 'Sembunyikan'} aria-label={d.hidden ? 'Tampilkan' : 'Sembunyikan'} onClick={() => onChange({ ...d, hidden: !d.hidden })}>{d.hidden ? <EyeOff size={14} /> : <Eye size={14} />}</button>
        <button className="icon-button" title={d.locked ? 'Buka kunci' : 'Kunci'} aria-label={d.locked ? 'Buka kunci' : 'Kunci'} onClick={() => onChange({ ...d, locked: !d.locked })}>{d.locked ? <Lock size={14} /> : <Unlock size={14} />}</button>
        <button className="icon-button" title="Hapus objek" aria-label="Hapus objek" onClick={() => onDelete(d.id)}><Trash2 size={14} /></button>
      </div>)}
    </div>}
    {!clean && selected && <div className="drawing-settings">
      <div className="section-heading"><h3>Gaya drawing</h3><button className="icon-button" title="Duplikat objek" aria-label="Duplikat objek" onClick={onDuplicate}><Copy size={15} /></button></div>
      <label>Nama<input key={selected.id + selected.name} defaultValue={selected.name} maxLength={100}
        onBlur={event => { const name = event.target.value.trim(); if (name && name !== selected.name) onChange({ ...selected, name }); else if (!name) event.target.value = selected.name; }}
        onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur(); }} /></label>
      {selected.type === 'text' && <label>Teks<input key={selected.id + selected.text} defaultValue={selected.text} maxLength={500}
        onBlur={event => { if (event.target.value !== selected.text) onChange({ ...selected, text: event.target.value }); }}
        onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur(); }} /></label>}
      <StyleFields key={selected.id} style={selected.style} onStyle={style => onChange({ ...selected, style })} />
    </div>}
    <button className="outline wide template-button" onClick={onTemplates}><SlidersHorizontal size={15} /> Template gaya</button>
  </div>;
}

export function StyleFields({ style, onStyle }: { style: Style; onStyle: (style: Style) => void }) {
  return <div className="style-fields">
    <div className="style-row"><label>Garis / border<input aria-label="Warna garis" type="color" value={style.color} onChange={event => onStyle({ ...style, color: event.target.value })} /></label>
      <label>Isian<input aria-label="Warna isian" type="color" value={style.fill} onChange={event => onStyle({ ...style, fill: event.target.value })} /></label></div>
    <div className="style-row"><label>Ketebalan<select value={style.width} onChange={event => onStyle({ ...style, width: Number(event.target.value) })}>
      {[1, 1.5, 2, 3, 4, 5, 6, 7, 8].map(size => <option key={size}>{size}</option>)}
    </select></label>
      <label>Gaya garis<select value={style.dash} onChange={event => onStyle({ ...style, dash: event.target.value as Style['dash'] })}>
        <option value="solid">Utuh</option><option value="dashed">Putus</option><option value="dotted">Titik</option>
      </select></label></div>
    <div className="style-row"><label>Opasitas garis<input type="range" min="0" max="1" step=".05" value={style.opacity} onChange={event => onStyle({ ...style, opacity: Number(event.target.value) })} /></label>
      <label>Opasitas isian<input type="range" min="0" max="1" step=".05" value={style.fillOpacity} onChange={event => onStyle({ ...style, fillOpacity: Number(event.target.value) })} /></label></div>
  </div>;
}

export function WorkspacePanel({ list, current, onPick, onNew, onRename, onDuplicate, onDelete, onExport, onImport }: {
  list: Workspace[]; current: Workspace; onPick: (id: string) => void; onNew: () => void;
  onRename: () => void; onDuplicate: () => void; onDelete: () => void;
  onExport: () => void; onImport: (file: File) => void;
}) {
  const file = useRef<HTMLInputElement>(null);
  return <div className="panel-content">
    <div className="section-heading"><div><h2>Workspace</h2><p>Konteks chart tersimpan</p></div>
      <button className="icon-button outlined" title="Workspace baru" aria-label="Workspace baru" onClick={onNew}><Plus size={17} /></button></div>
    <div className="workspace-list">{list.map(w => <button className={`workspace-row ${w.id === current.id ? 'selected' : ''}`} key={w.id} onClick={() => onPick(w.id)}>
      <Layers3 size={17} /><span><strong>{w.name}</strong><small>{w.symbol} · {w.mappings.length} mapping</small></span>{w.id === current.id && <Check size={16} />}
    </button>)}</div>
    <div className="panel-divider" />
    <div className="workspace-operations">
      <button className="outline" onClick={onRename}><Pencil size={14} /> Ubah nama</button>
      <button className="outline" onClick={onDuplicate}><Copy size={14} /> Duplikat</button>
      <button className="outline danger" disabled={list.length <= 1} onClick={onDelete}><Trash2 size={14} /> Hapus</button>
    </div>
    <div className="panel-divider" />
    <div className="workspace-operations">
      <button className="outline" onClick={onExport}><Download size={14} /> Ekspor workspace</button>
      <button className="outline" onClick={() => file.current?.click()}><Upload size={14} /> Impor workspace</button>
      <input ref={file} type="file" accept=".json,application/json" hidden onChange={event => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) onImport(selectedFile);
        event.target.value = '';
      }} />
    </div>
  </div>;
}

const conditionNames = { up: 'Melintas naik', down: 'Melintas turun', touch: 'Sentuh level' };
const stateNames = { active: 'Aktif', inactive: 'Nonaktif', triggered: 'Terpicu' };
const feedNames = { active: 'Feed BID terhubung', stale: 'Feed terlambat atau terputus', waiting: 'Menunggu tick live', unconfigured: 'Feed live belum dikonfigurasi' };

export function AlertPanel({ level, zone, onError }: { level?: number; zone: string; onError: (message: string) => void }) {
  const [data, setData] = useState<AlertData>();
  const [form, showForm] = useState(false);
  const [filter, setFilter] = useState<'all' | keyof typeof stateNames>('all');
  const callback = useRef(onError);
  callback.current = onError;

  async function load() {
    try {
      const result = await api<AlertData>('/alerts');
      setData(result);
    } catch (error) { callback.current((error as Error).message); }
  }
  useEffect(() => {
    void load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, []);
  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const limit = Number(fields.get('level'));
    try {
      await api('/alerts', 'POST', {
        label: String(fields.get('label')).trim() || `XAUUSD ${price(limit)}`, level: limit,
        condition: fields.get('condition'), repeat: fields.get('repeat') === 'on',
      });
      showForm(false);
      await load();
    } catch (error) { onError((error as Error).message); }
  }
  const items = data?.alerts.filter(a => filter === 'all' || a.state === filter);
  return <div className="panel-content">
    <div className="section-heading"><div><h2>Alert harga</h2><p>Pengawasan level XAUUSD</p></div><button className="icon-button outlined" aria-label="Alert baru" title="Alert baru" onClick={() => showForm(!form)}><Plus size={17} /></button></div>
    <div className="feed-badge"><span className={data?.live.state === 'active' ? 'status-green' : 'status-amber'} />{data ? feedNames[data.live.state] : 'Memeriksa feed…'}</div>
    {form && <form className="form-stack alert-form" onSubmit={add}>
      <label>Nama alert<input name="label" maxLength={100} placeholder="Contoh: Zona atas" /></label>
      <label>Level harga<input name="level" type="number" min="0.001" max="999999" step="0.001" required defaultValue={level === undefined ? '' : price(level)} /></label>
      <label>Kondisi<select name="condition">{Object.entries(conditionNames).map(([v, name]) => <option value={v} key={v}>{name}</option>)}</select></label>
      <label className="check-row"><input type="checkbox" name="repeat" /> Ulangi setelah harga kembali</label>
      <button className="primary">Simpan alert</button>
    </form>}
    <select className="alert-filter" aria-label="Filter alert" value={filter} onChange={event => setFilter(event.target.value as typeof filter)}>
      <option value="all">Semua alert</option><option value="active">Aktif</option><option value="triggered">Terpicu</option><option value="inactive">Nonaktif</option>
    </select>
    {items?.length ? items.map(item => <div className="alert-item" key={item.id}>
      <div><strong>{item.label}</strong><small>{price(item.level)} · {conditionNames[item.condition]} · {item.repeat ? 'Berulang' : 'Sekali'}</small></div>
      <button className="status-pill" title={item.state === 'active' ? 'Nonaktifkan alert' : 'Aktifkan alert'}
        onClick={async () => { try { await api(`/alerts/${item.id}`, 'PATCH', { active: item.state !== 'active' }); await load(); } catch (error) { onError((error as Error).message); } }}>{stateNames[item.state]}</button>
      <button className="icon-button" title="Hapus alert" aria-label="Hapus alert" onClick={async () => {
        try { await api(`/alerts/${item.id}`, 'DELETE'); await load(); } catch (error) { onError((error as Error).message); }
      }}><Trash2 size={14} /></button>
    </div>) : <div className="empty-drawings"><div className="empty-icon"><Bell size={23} strokeWidth={1.4} /></div><strong>Belum ada alert di daftar ini</strong></div>}
    <div className="panel-divider" /><h3>Riwayat pemicu</h3>
    {data?.events.length ? data.events.map(event => <div className="event-row" key={event.id}><strong>{event.label}</strong><span>{price(event.price)} · {displayTime(event.tick, zone)}</span></div>) : <p className="muted">Belum ada pemicu.</p>}
  </div>;
}

function dateInput(days = 0) {
  const d = new Date(Date.now() - days * 86_400_000);
  return d.toISOString().slice(0, 10);
}

export function DataPanel({ settings, status, onSource, onImport, onDownload, onResume, gapRanges }:
  { settings: Settings; status?: Status; onSource: (source: Source) => void; onImport: (file: File) => void;
    onDownload: (start: string, end: string) => void; onResume: () => void; gapRanges: [number, number][] }) {
  const file = useRef<HTMLInputElement>(null);
  const [start, setStart] = useState(dateInput(30)), [end, setEnd] = useState(dateInput());
  const job = status?.download;
  return <div className="form-stack data-panel">
    <label>Sumber chart<select value={settings.source} onChange={event => onSource(event.target.value as Source)}>
      {Object.entries(sources).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </select></label>
    <div className="data-block">
      <h3><Database size={16} /> Unduh Dukascopy BID H1</h3>
      <form className="date-form" onSubmit={event => { event.preventDefault(); onDownload(start, end); }}>
        <div className="date-fields"><label>Dari<input type="date" required max={end} value={start} onChange={e => setStart(e.target.value)} /></label>
          <label>Sampai<input type="date" required min={start} max={dateInput()} value={end} onChange={e => setEnd(e.target.value)} /></label></div>
        <button className="primary" disabled={job?.state === 'running'}>{job?.state === 'running' ? 'Mengunduh…' : 'Unduh arsip'}</button>
      </form>
      {job && <div className="job-info" role="status">
        <progress value={Math.min(Math.max(job.cursor - job.start, 0), job.end - job.start)} max={job.end - job.start} />
        <p>{job.message}</p>
        {job.state === 'paused' && <button className="outline" onClick={onResume} disabled={!!job.retry_at && job.retry_at > Date.now() / 1000}>
          {job.retry_at && job.retry_at > Date.now() / 1000 ? `Lanjut setelah ${displayTime(job.retry_at, settings.zone)}` : 'Lanjutkan unduhan'}
        </button>}
      </div>}
    </div>
    <div className="data-block">
      <h3><ChartNoAxesCombined size={16} /> Impor CSV H1</h3>
      <p className="muted">Kolom timestamp, open, high, low, close. Timestamp memakai UTC atau offset eksplisit.</p>
      <input type="file" accept=".csv,text/csv" ref={file} hidden onChange={event => {
        const imported = event.target.files?.[0]; if (imported) onImport(imported); event.target.value = '';
      }} />
      <button className="outline" onClick={() => file.current?.click()}>Pilih file CSV</button>
    </div>
    {!!gapRanges.length && <div className="data-block">
      <h3><CircleHelp size={16} /> {gapRanges.length} rentang H1 belum lengkap</h3>
      <div className="gap-list">{gapRanges.map(([a, b]) => <span key={a}>{displayTime(a, settings.zone)} → {displayTime(b, settings.zone)}</span>)}</div>
    </div>}
  </div>;
}

export function TemplatesPanel({ style, onApply, onError }: { style: Style; onApply: (style: Style) => void; onError: (message: string) => void }) {
  const [list, setList] = useState<Template[]>([]);
  const [name, setName] = useState('');
  useEffect(() => { api<Template[]>('/templates').then(setList).catch(error => onError(error.message)); }, []);
  return <div className="form-stack">
    <form className="form-stack" onSubmit={async event => {
      event.preventDefault();
      if (!name.trim()) return;
      try { const added = await api<Template>('/templates', 'POST', { name, style }); setList([...list, added]); setName(''); }
      catch (error) { onError((error as Error).message); }
    }}>
      <label>Nama template<input value={name} onChange={event => setName(event.target.value)} required maxLength={100} /></label>
      <button className="primary">Simpan gaya saat ini</button>
    </form>
    {!list.length && <p className="muted">Belum ada template tersimpan.</p>}
    {list.map(template => <div className="template-row" key={template.id}>
      <i style={{ backgroundColor: template.style.color }} /><span>{template.name}</span>
      <button className="outline" onClick={() => onApply(template.style)}>Terapkan</button>
      <button className="icon-button" title="Hapus template" aria-label="Hapus template" onClick={async () => {
        try { await api(`/templates/${template.id}`, 'DELETE'); setList(list.filter(item => item.id !== template.id)); }
        catch (error) { onError((error as Error).message); }
      }}><Trash2 size={15} /></button>
    </div>)}
  </div>;
}
