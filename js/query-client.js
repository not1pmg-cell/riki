// Local query client: the reference app used an external query library for
// cached reads, mutations and pagination. This is an independent implementation
// with the same shape (cache keys, staleTime, dedupe, invalidation, hooks).
// Everything stays local: query functions read the practice-mode store.
import { r as React } from './vendor/react-runtime.js';

const now = () => Date.now();

export function keyOf(key) {
  if (typeof key === 'string') return key;
  try { return JSON.stringify(key); } catch (e) { return String(key); }
}

export class QueryClient {
  constructor(options = {}) {
    this.staleTime = Number.isFinite(options.staleTime) ? options.staleTime : 30000;
    this.entries = new Map();
    this.version = 0;
    this.allListeners = new Set();
  }

  entry(key) {
    const cacheKey = keyOf(key);
    let entry = this.entries.get(cacheKey);
    if (!entry) {
      entry = { key: cacheKey, data: undefined, error: null, updatedAt: 0, fetching: false, promise: null, listeners: new Set() };
      this.entries.set(cacheKey, entry);
    }
    return entry;
  }

  peek(key) {
    const entry = this.entries.get(keyOf(key));
    return entry || { key: keyOf(key), data: undefined, error: null, fetching: false, updatedAt: 0 };
  }

  getQueryData(key) { return this.peek(key).data; }

  isStale(key, staleTime) {
    const entry = this.entries.get(keyOf(key));
    if (!entry || entry.updatedAt === 0) return true;
    const limit = Number.isFinite(staleTime) ? staleTime : this.staleTime;
    return now() - entry.updatedAt > limit;
  }

  notify(key) {
    const entry = this.entries.get(keyOf(key));
    if (!entry) return;
    entry.listeners.forEach((fn) => { try { fn(entry); } catch (e) { console.warn('query listener:', e); } });
  }

  notifyAll() {
    this.version += 1;
    this.allListeners.forEach((fn) => { try { fn(this.version); } catch (e) {} });
  }

  fetchQuery(key, queryFn, options = {}) {
    const cacheKey = keyOf(key);
    const entry = this.entry(cacheKey);
    if (!options.force && entry.data !== undefined && !this.isStale(cacheKey, options.staleTime)) {
      return Promise.resolve(entry.data);
    }
    if (entry.promise) return entry.promise;
    entry.fetching = true;
    this.notify(cacheKey);
    entry.promise = Promise.resolve()
      .then(() => queryFn())
      .then((data) => {
        entry.data = data;
        entry.error = null;
        entry.updatedAt = now();
        return data;
      })
      .catch((error) => {
        entry.error = error;
        throw error;
      })
      .finally(() => {
        entry.promise = null;
        entry.fetching = false;
        this.notify(cacheKey);
      });
    return entry.promise;
  }

  prefetchQuery(key, queryFn, options) {
    return this.fetchQuery(key, queryFn, options).catch(() => undefined);
  }

  setQueryData(key, updater) {
    const cacheKey = keyOf(key);
    const entry = this.entry(cacheKey);
    entry.data = typeof updater === 'function' ? updater(entry.data) : updater;
    entry.error = null;
    entry.updatedAt = now();
    this.notify(cacheKey);
    return entry.data;
  }

  // Invalidate by cache-key prefix: invalidate('leaderboard') covers every
  // ['leaderboard', kind] entry.
  invalidate(prefix) {
    const needle = typeof prefix === 'string' ? prefix : keyOf(prefix);
    this.entries.forEach((entry) => {
      if (!needle || entry.key.indexOf(needle) !== -1) {
        entry.updatedAt = 0;
        this.notify(entry.key);
      }
    });
    this.notifyAll();
    return this;
  }

  subscribe(key, fn) {
    const entry = this.entry(keyOf(key));
    entry.listeners.add(fn);
    return () => { entry.listeners.delete(fn); };
  }

  subscribeAll(fn) {
    this.allListeners.add(fn);
    return () => { this.allListeners.delete(fn); };
  }

  clear() {
    this.entries.forEach((entry) => entry.listeners.clear());
    this.entries.clear();
    this.notifyAll();
  }
}

export const queryClient = new QueryClient({ staleTime: 15000 });

export function useQueryClient() { return queryClient; }

export function useQuery({ key, queryFn, enabled = true, staleTime, initialData, refetchInterval = 0 }) {
  const cacheKey = keyOf(key);
  const fnRef = React.useRef(queryFn);
  fnRef.current = queryFn;
  const [, force] = React.useState(0);
  const [version, setVersion] = React.useState(queryClient.version);

  React.useEffect(() => {
    const offEntry = queryClient.subscribe(cacheKey, () => force((n) => n + 1));
    const offAll = queryClient.subscribeAll((v) => setVersion(v));
    return () => { offEntry(); offAll(); };
  }, [cacheKey]);

  React.useEffect(() => {
    if (!enabled) return undefined;
    queryClient.fetchQuery(cacheKey, () => fnRef.current(), { staleTime }).catch(() => {});
    if (!refetchInterval) return undefined;
    const timer = setInterval(() => {
      queryClient.fetchQuery(cacheKey, () => fnRef.current(), { force: true }).catch(() => {});
    }, refetchInterval);
    return () => clearInterval(timer);
  }, [cacheKey, enabled, staleTime, refetchInterval, version]);

  const entry = queryClient.peek(cacheKey);
  const data = entry.data !== undefined ? entry.data : initialData;
  return {
    key: cacheKey,
    data,
    error: entry.error || null,
    isFetching: !!entry.fetching,
    isLoading: data === undefined,
    status: entry.error ? 'error' : data === undefined ? (entry.fetching ? 'loading' : 'idle') : 'success',
    refetch: () => queryClient.fetchQuery(cacheKey, () => fnRef.current(), { force: true })
  };
}

export function useMutation({ mutationFn, onSuccess, onError } = {}) {
  const [state, setState] = React.useState({ status: 'idle', data: undefined, error: null, variables: undefined });
  const fnRef = React.useRef(mutationFn);
  fnRef.current = mutationFn;
  const successRef = React.useRef(onSuccess);
  successRef.current = onSuccess;
  const errorRef = React.useRef(onError);
  errorRef.current = onError;

  const mutate = React.useCallback(async (variables) => {
    setState({ status: 'pending', data: undefined, error: null, variables });
    try {
      const data = await fnRef.current(variables);
      setState({ status: 'success', data, error: null, variables });
      if (successRef.current) successRef.current(data, variables);
      return data;
    } catch (error) {
      setState({ status: 'error', data: undefined, error, variables });
      if (errorRef.current) errorRef.current(error, variables);
      throw error;
    }
  }, []);

  return Object.assign({}, state, {
    mutate,
    isPending: state.status === 'pending',
    reset: () => setState({ status: 'idle', data: undefined, error: null, variables: undefined })
  });
}

export function useInfiniteQuery({ key, queryFn, initialPageParam = 0, getNextPageParam }) {
  const cacheKey = keyOf(key);
  const base = useQuery({
    key: cacheKey,
    queryFn: () => queryFn({ pageParam: initialPageParam }).then((page) => ({ pages: [page], params: [initialPageParam] }))
  });
  const [busy, setBusy] = React.useState(false);

  const fetchNextPage = React.useCallback(async () => {
    const state = queryClient.getQueryData(cacheKey);
    if (busy || !state) return undefined;
    const last = state.params[state.params.length - 1];
    const next = getNextPageParam ? getNextPageParam(state.pages[state.pages.length - 1], state.params) : undefined;
    if (next === undefined || next === null) return undefined;
    setBusy(true);
    try {
      const page = await queryFn({ pageParam: next });
      queryClient.setQueryData(cacheKey, (old) => (old ? { pages: old.pages.concat([page]), params: old.params.concat([next]) } : old));
      return page;
    } finally {
      setBusy(false);
    }
  }, [cacheKey, busy, getNextPageParam, queryFn]);

  const state = base.data || { pages: [], params: [] };
  const nextParam = getNextPageParam ? getNextPageParam(state.pages[state.pages.length - 1], state.params) : undefined;
  return Object.assign({}, base, {
    pages: state.pages,
    pageParams: state.params,
    hasNextPage: nextParam !== undefined && nextParam !== null,
    isFetchingNextPage: busy,
    fetchNextPage
  });
}
