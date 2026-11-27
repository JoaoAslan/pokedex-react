import { useEffect, useRef, useState } from 'react';

function useOnScreen<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = {}
) {
  const { threshold = 0, root = null, rootMargin = '0px' } = options;
  const ref = useRef<T | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold, root, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin]);

  return { ref, isIntersecting };
}

export default useOnScreen;