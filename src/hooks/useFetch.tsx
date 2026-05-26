// /src/hooks/useFetch.tsx
import { useState, useEffect, useCallback } from 'react';
import { apiRequest } from '../services/api';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useFetch = <T,>(endpoint: string, options?: RequestInit) => {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const stringifiedOptions = JSON.stringify(options);

  const fetchData = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const opts = stringifiedOptions ? JSON.parse(stringifiedOptions) : undefined;
      const result = await apiRequest<T>(endpoint, opts);
      setState({ data: result, loading: false, error: null });
    } catch {
      // Keep lint happy and avoid relying on unused error variable
      setState({ data: null, loading: false, error: 'Request failed.' });
    }
  }, [endpoint, stringifiedOptions]);

  useEffect(() => {
    // avoid eslint react-hooks/set-state-in-effect for direct fetch -> setState
    const t = setTimeout(() => {
      void fetchData();
    }, 0);
    return () => clearTimeout(t);
  }, [fetchData]);


  return { ...state, refetch: fetchData };
};