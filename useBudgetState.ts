import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from './supabase';
import { BudgetState, defaultState, makeId } from './types';

const DEVICE_KEY = 'htc-device-id';
const LOCAL_KEY = 'htc-budget-state';

const getDeviceId = (): string => {
  let id = localStorage.getItem(DEVICE_KEY);
  if (!id) {
    id = makeId();
    localStorage.setItem(DEVICE_KEY, id);
  }
  return id;
};

const loadLocal = (): BudgetState | null => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BudgetState;
    if (typeof parsed !== 'object' || parsed === null) return null;
    return { ...defaultState(), ...parsed };
  } catch {
    return null;
  }
};

export function useBudgetState() {
  const [state, setState] = useState<BudgetState>(defaultState);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const deviceId = useRef<string>('');
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef<BudgetState>(state);

  latest.current = state;

  useEffect(() => {
    const local = loadLocal();
    if (local) setState(local);
    deviceId.current = getDeviceId();

    supabase
      .from('budget_state')
      .select('data')
      .eq('device_id', deviceId.current)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!error && data && data.data) {
          const remote = { ...defaultState(), ...(data.data as BudgetState) };
          const l = loadLocal();
          if (l) {
            const lUpdated = localStorage.getItem(`${LOCAL_KEY}-ts`);
            if (!lUpdated || Date.now() - Number(lUpdated) < 5 * 60 * 1000) {
              setState(remote);
            }
          } else {
            setState(remote);
          }
          localStorage.setItem(LOCAL_KEY, JSON.stringify(remote));
        }
        setLoading(false);
      });
  }, []);

  const update = useCallback((updater: (prev: BudgetState) => BudgetState) => {
    setState((prev) => updater(prev));
    setSaveStatus('saving');
  }, []);

  useEffect(() => {
    if (loading) return;
    const payload = state;
    localStorage.setItem(LOCAL_KEY, JSON.stringify(payload));
    localStorage.setItem(`${LOCAL_KEY}-ts`, String(Date.now()));

    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      try {
        const id = deviceId.current || getDeviceId();
        const { error } = await supabase.from('budget_state').upsert({
          device_id: id,
          data: payload,
          updated_at: new Date().toISOString(),
        });
        setSaveStatus(error ? 'error' : 'saved');
      } catch {
        setSaveStatus('error');
      }
    }, 600);
  }, [state, loading]);

  const reset = useCallback(() => {
    setState(defaultState());
  }, []);

  return { state, update, reset, loading, saveStatus };
}
