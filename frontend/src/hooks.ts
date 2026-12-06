import { useEffect, useRef, useState } from 'react';
import { api, type CandlePage, type Workspace, type Status } from './types';

const empty: CandlePage = { bars: [], gaps: [], older: null, first: null, last: null };
type ChartData = { key: string; page: CandlePage; loading: boolean; error: string };

export function useCandles(workspace: Workspace | undefined, refresh: number) {
  const frame = workspace?.frame ?? '1h';
  const source = workspace?.settings.source ?? 'demo';
  const normalize = workspace?.settings.normalize ?? true;
  const key = workspace ? `${workspace.id}:${source}:${frame}:${normalize}` : '';
  const query = `/candles?source=${source}&frame=${frame}&normalize=${normalize}`;
  const [state, set] = useState<ChartData>({ key: '', page: empty, loading: false, error: '' });
  const revision = useRef(0);
  const busy = useRef(false);
  const anchor = useRef<number | undefined>(undefined);
  anchor.current = workspace?.view[`${source}:${frame}`]?.[0];

  useEffect(() => {
    if (!key) return;
    const id = ++revision.current;
    busy.current = true;
    set(prior => ({ key, page: prior.key === key ? prior.page : empty, loading: true, error: '' }));
    const suffix = anchor.current === undefined ? '' : `&anchor=${anchor.current}`;
    api<CandlePage>(query + suffix).then(page => {
      if (id === revision.current) set({ key, page, loading: false, error: '' });
    }).catch(error => {
      if (id === revision.current) set(prior => ({ ...prior, loading: false, error: error.message }));
    }).finally(() => { if (id === revision.current) busy.current = false; });
    return () => { revision.current++; busy.current = false; };
  }, [key, query, refresh]);

  function earlier() {
    const cursor = state.key === key ? state.page.older : null;
    if (cursor === null || busy.current) return;
    const id = revision.current;
    busy.current = true;
    api<CandlePage>(`${query}&before=${cursor}`).then(page => {
      if (id !== revision.current) return;
      set(prior => ({
        key, loading: false, error: '', page: { ...prior.page, older: page.older,
          gaps: [...page.gaps, ...prior.page.gaps],
          bars: [...page.bars.filter(bar => bar.time < (prior.page.bars[0]?.time ?? Infinity)), ...prior.page.bars],
        },
      }));
    }).catch(error => {
      if (id === revision.current) set(prior => ({ ...prior, error: error.message }));
    }).finally(() => { if (id === revision.current) busy.current = false; });
  }
  return { page: state.key === key ? state.page : empty, error: state.error, loading: state.key !== key || state.loading, earlier, key };
}

export function useServerStatus(refreshData: () => void) {
  const [status, setStatus] = useState<Status>();
  const [online, setOnline] = useState(true);
  const lastJob = useRef<string | undefined>(undefined);
  const lastHistory = useRef<string | undefined>(undefined);
  const callback = useRef(refreshData);
  callback.current = refreshData;
  async function poll() {
    try {
      const result = await api<Status>('/status');
      const job = result.download;
      const nextJob = job ? `${job.start}/${job.end}/${job.state}/${job.cursor}` : undefined;
      const history = result.history;
      const nextHistory = history ? `${history.last}/${history.revision}` : undefined;
      if ((nextJob !== lastJob.current && job && job.state !== 'running') ||
          (lastHistory.current !== undefined && nextHistory !== lastHistory.current)) callback.current();
      lastJob.current = nextJob;
      lastHistory.current = nextHistory;
      setStatus(result);
      setOnline(true);
    } catch { setOnline(false); }
  }
  useEffect(() => {
    void poll();
    const timer = setInterval(poll, 3500);
    return () => clearInterval(timer);
  }, []);
  return { status, online, poll };
}

export function useWorkspaces() {
  const [workspaces, set] = useState<Workspace[]>([]);
  const [id, setId] = useState(() => localStorage.getItem('aurum:last') ?? '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const records = useRef<Workspace[]>([]);
  const queue = useRef(Promise.resolve());
  const outstanding = useRef(0);
  const failed = useRef(new Map<string, Workspace>());

  function replace(next: Workspace[]) { records.current = next; set(next); }
  function pick(next: string) { setId(next); localStorage.setItem('aurum:last', next); }
  async function load() {
    try {
      const result = await api<Workspace[]>('/workspaces');
      replace(result);
      if (!result.some(w => w.id === id) && result[0]) pick(result[0].id);
      setError('');
    } catch (err) { setError((err as Error).message); }
  }
  useEffect(() => { void load(); }, []);

  function save(value: Workspace) {
    outstanding.current++;
    setSaving(true);
    queue.current = queue.current.then(async () => {
      try {
        await api<Workspace>(`/workspaces/${value.id}`, 'PUT', value);
        failed.current.delete(value.id);
        if (!failed.current.size) setError('');
      } catch (err) {
        failed.current.set(value.id, value);
        setError((err as Error).message);
      } finally {
        outstanding.current--;
        if (!outstanding.current) setSaving(false);
      }
    });
    return queue.current;
  }
  function edit(workspaceId: string, change: (value: Workspace) => Workspace) {
    const prior = records.current.find(item => item.id === workspaceId);
    if (!prior) return;
    const next = change(prior);
    if (prior === next) return;
    replace(records.current.map(item => item.id === workspaceId ? next : item));
    void save(next);
  }
  async function create(value: Workspace) {
    const added = await api<Workspace>('/workspaces', 'POST', value);
    replace([...records.current, added]);
    pick(added.id);
  }
  async function remove(value: Workspace) {
    await queue.current;
    await api<void>(`/workspaces/${value.id}`, 'DELETE');
    failed.current.delete(value.id);
    if (!failed.current.size) setError('');
    const kept = records.current.filter(item => item.id !== value.id);
    replace(kept);
    if (id === value.id) pick(kept[0].id);
  }

  useEffect(() => {
    function protect(event: BeforeUnloadEvent) {
      if (outstanding.current || failed.current.size) { event.preventDefault(); event.returnValue = ''; }
    }
    window.addEventListener('beforeunload', protect);
    return () => window.removeEventListener('beforeunload', protect);
  }, []);

  return { workspaces, workspace: workspaces.find(w => w.id === id) ?? workspaces[0], pick, edit, create,
    remove, saving, error, retry: () => records.current.length ? failed.current.forEach(value => { void save(value); }) : void load() };
}
