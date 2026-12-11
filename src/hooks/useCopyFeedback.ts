import { useCallback, useEffect, useRef, useState } from 'react';
import { copyToClipboard } from '../services/portfolioData';

export function useCopyFeedback(resetMs = 2000): {
  copiedKey: string | null;
  copyText: (key: string, value: string) => Promise<void>;
} {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(
    async (key: string, value: string) => {
      const ok = await copyToClipboard(value);
      if (!ok) {
        return;
      }
      setCopiedKey(key);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedKey(null);
      }, resetMs);
    },
    [resetMs]
  );

  return { copiedKey, copyText };
}
