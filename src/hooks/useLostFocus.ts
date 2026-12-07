import { useEffect, useRef } from 'react';

type useLostFocusProps = {
    handler: () => void,
    isActive?: boolean,
}

function useLostFocus<T extends HTMLElement = HTMLDivElement>({
    handler,
    isActive=true
}: useLostFocusProps) {
    const containerRef = useRef<T>(null);

    useEffect(() => {
        if (!isActive) return;

        function handleClickOutside(event: MouseEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                handler();
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                handler();
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isActive, handler])

    return { containerRef }
}

export default useLostFocus;