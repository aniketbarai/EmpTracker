import { useEffect, useRef, useState } from "react";
import { IDLE_THRESHOLD_MS } from "@/constants";
import { trackingApi } from "@/api/trackingApi";

/**
 * Detects browser-level inactivity (no mouse/keyboard events) and reports
 * idle sessions to the backend once the user becomes active again.
 */
export const useIdleDetection = (thresholdMs: number = IDLE_THRESHOLD_MS) => {
  const [isIdle, setIsIdle] = useState(false);
  const idleStartRef = useRef<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const resetTimer = () => {
      if (isIdle && idleStartRef.current) {
        trackingApi
          .logIdle(idleStartRef.current.toISOString(), new Date().toISOString())
          .catch(() => {});
        idleStartRef.current = null;
      }
      setIsIdle(false);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        idleStartRef.current = new Date();
        setIsIdle(true);
      }, thresholdMs);
    };

    const events = ["mousemove", "keydown", "mousedown", "scroll", "touchstart"];
    events.forEach((e) => window.addEventListener(e, resetTimer));
    resetTimer();

    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [thresholdMs, isIdle]);

  return isIdle;
};
