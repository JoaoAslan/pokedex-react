import { useCallback, useEffect, useRef, useState } from 'react';

function useOnScreen<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = {}
) {
  const { threshold = 0, root = null, rootMargin = '0px' } = options;
  const [element, setElement] = useState<T | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const ref = useCallback((node: T | null) => {
    setElement(node);
  }, []);

  useEffect(() => {
    if (!element) {
      setIsIntersecting(false);
      return;
    }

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
  }, [element, threshold, root, rootMargin]);

  return { ref, isIntersecting };
}

export default useOnScreen;