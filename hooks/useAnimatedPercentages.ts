import { useEffect, useState } from "react";

interface PercentageItem {
  percentage: number;
}

export const useAnimatedPercentages = <T extends PercentageItem>(
  items: T[],
  shouldAnimate: boolean
): number[] => {
  const [animatedValues, setAnimatedValues] = useState<number[]>(
    items.map(() => 0)
  );

  useEffect(() => {
    if (!shouldAnimate) {
      setAnimatedValues(items.map(() => 0));
      return;
    }

    const animationFrameIds: number[] = [];
    const startTimestamps: (number | null)[] = items.map(() => null);
    const durations = items.map(() => 2000);

    const animateAll = () => {
      const newValues: number[] = [];
      let allComplete = true;

      items.forEach((item, index) => {
        const currentTime = performance.now();

        if (startTimestamps[index] === null) {
          startTimestamps[index] = currentTime;
        }

        const elapsed = currentTime - (startTimestamps[index] as number);
        const progress = Math.min(elapsed / durations[index], 1);

        if (progress < 1) {
          allComplete = false;
        }

        const easedProgress =
          progress < 0.5
            ? 2 * progress * progress
            : -1 + (4 - 2 * progress) * progress;

        const value = Math.floor(easedProgress * item.percentage);
        newValues[index] = value;
      });

      setAnimatedValues(newValues);

      if (!allComplete) {
        const animationFrameId = requestAnimationFrame(animateAll);
        animationFrameIds.push(animationFrameId);
      }
    };

    const animationFrameId = requestAnimationFrame(animateAll);
    animationFrameIds.push(animationFrameId);

    return () => {
      animationFrameIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, [items, shouldAnimate]);

  return animatedValues;
};
