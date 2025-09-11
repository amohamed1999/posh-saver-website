import { useEffect, useState } from "react";

interface UseAnimatedCounterOptions {
  duration?: number;
  startValue?: number;
  easing?: (progress: number) => number;
}

export const useAnimatedCounter = (
  targetValue: number,
  shouldAnimate: boolean,
  options: UseAnimatedCounterOptions = {}
): number => {
  const { duration = 2000, startValue = 0, easing } = options;
  const [currentValue, setCurrentValue] = useState(startValue);

  useEffect(() => {
    if (!shouldAnimate) {
      setCurrentValue(startValue);
      return;
    }

    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      const easedProgress = easing
        ? easing(progress)
        : progress < 0.5
          ? 2 * progress * progress
          : -1 + (4 - 2 * progress) * progress;

      const value = Math.floor(
        startValue + easedProgress * (targetValue - startValue)
      );
      setCurrentValue(value);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [targetValue, shouldAnimate, duration, startValue, easing]);

  return currentValue;
};
