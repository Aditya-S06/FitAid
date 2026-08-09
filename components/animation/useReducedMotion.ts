import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

/** Prefer static phase browsing when OS reduced-motion is on */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled?.()
      .then((v) => {
        if (mounted) setReduced(Boolean(v));
      })
      .catch(() => {
        if (Platform.OS === 'web' && typeof window !== 'undefined') {
          const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
          if (mounted) setReduced(Boolean(mq?.matches));
        }
      });

    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (v: boolean) => {
      setReduced(Boolean(v));
    });

    return () => {
      mounted = false;
      if (sub && typeof (sub as { remove?: () => void }).remove === 'function') {
        (sub as { remove: () => void }).remove();
      }
    };
  }, []);

  return reduced;
}
