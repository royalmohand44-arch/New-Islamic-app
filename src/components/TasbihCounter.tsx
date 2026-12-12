import React, { useEffect, useRef, useState } from 'react';
import { toArabicDigits } from './NeoDesignPrimitives';
import './../styles/tasbih.css';

interface TasbihCounterProps {
  count: number;
  targetCount: number;
  todayCount: number;
  dailyGoal: number;
  onTap: () => void;
  reduceMotion?: boolean;
}

const SIZE = 168;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2 - 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * A live counter: the ring fills toward the daily cycle target, the number
 * animates toward its new value, and every press emits a soft ripple.
 */
export const TasbihCounter: React.FC<TasbihCounterProps> = ({
  count,
  targetCount,
  todayCount,
  dailyGoal,
  onTap,
  reduceMotion = false,
}) => {
  const [displayed, setDisplayed] = useState(count);
  const [pulse, setPulse] = useState(0);
  const frameRef = useRef<number | null>(null);
  const fromRef = useRef(count);

  useEffect(() => {
    if (reduceMotion) {
      fromRef.current = count;
      setDisplayed(count);
      return;
    }
    const from = fromRef.current;
    const delta = count - from;
    if (delta === 0) return;
    const duration = Math.min(420, 160 + Math.abs(delta) * 8);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayed(Math.round(from + delta * eased));
      if (t < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        fromRef.current = count;
        setDisplayed(count);
      }
    };
    frameRef.current = requestAnimationFrame(step);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [count, reduceMotion]);

  const safeTarget = Math.max(1, targetCount);
  const progress = Math.min(1, count / safeTarget);
  const offset = CIRCUMFERENCE * (1 - progress);
  const isComplete = count >= safeTarget;

  const handleTap = () => {
    onTap();
    setPulse((value) => value + 1);
  };

  return (
    <div
      className={`tasbih-counter ${isComplete ? 'is-complete' : ''}`}
      aria-live="polite"
      aria-label={`${toArabicDigits(count)} تسبيحة`}
    >
      <svg className="tasbih-counter__ring" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
        <circle className="tasbih-counter__track" cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} />
        <circle
          className="tasbih-counter__progress"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
      </svg>
      <span
        key={pulse}
        className={`tasbih-counter__tap ${pulse > 0 ? 'is-active' : ''}`}
        aria-hidden="true"
      />
      <button type="button" className="tasbih-counter__button" onClick={handleTap}>
        <span className="tasbih-counter__content">
          <span className="tasbih-counter__label">تسبيحة</span>
          <span className="tasbih-counter__value">{toArabicDigits(displayed)}</span>
        </span>
      </button>
      <p className="tasbih-counter__meta">
        اليوم: {toArabicDigits(todayCount)} / {toArabicDigits(dailyGoal)}
      </p>
    </div>
  );
};
