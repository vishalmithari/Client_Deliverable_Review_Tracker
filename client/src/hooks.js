import { useEffect, useState, useCallback } from 'react'; import { getSubmissions } from './services/api.js';
export function useSubmissions() {
  const [data, setData] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState('');
  const load = useCallback(() => { setError(''); return getSubmissions().then(setData).catch((e) => setError(e.message)).finally(() => setLoading(false)); }, []);
  useEffect(() => { load(); }, [load]); return { data, loading, error, reload: load };
}
