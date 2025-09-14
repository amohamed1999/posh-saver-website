import { RefObject, useEffect, useState } from "react";

interface UseIntersectionObserverOptions {
  threshold?: number;
  root?: Element | null;
  rootMargin?: string;
}

export const useIntersectionObserver = (
  ref: RefObject<Element | null>,
  options: UseIntersectionObserverOptions = {}
): boolean => {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    //Create the IntersectionObserver instance
    const observer = new IntersectionObserver(
      // Callback function that executes when intersection occurs
      ([entry]) => {
        //  Update state based on visibility
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: options.threshold ?? 0.5, ...options }
    );

    const currentRef = ref.current;
    //If the ref points to a valid DOM element, start observing it
    if (currentRef) {
      observer.observe(currentRef);
    }

    // Cleanup function: automatically called when component unmounts or dependencies change
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef); // Stop observing the element
      }
    };
  }, [ref, options]);

  return isIntersecting;
};
