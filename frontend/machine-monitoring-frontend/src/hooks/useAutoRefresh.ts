import { useEffect, useCallback } from 'react';

interface UseAutoRefreshOptions {
  callback: () => void | Promise<void>;
  interval?: number; // in milliseconds
  enabled?: boolean;
}

export const useAutoRefresh = ({
  callback,
  interval = 10000, // 10 seconds default
  enabled = true
}: UseAutoRefreshOptions) => {
  const refreshCallback = useCallback(() => callback(), [callback]);

  useEffect(() => {
    if (!enabled) return;

    const intervalId = setInterval(() => {
      refreshCallback();
    }, interval);

    return () => clearInterval(intervalId);
  }, [refreshCallback, interval, enabled]);
};