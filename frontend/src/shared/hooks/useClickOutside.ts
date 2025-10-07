import { useEffect, type RefObject } from "react";

interface UseClickOutsideArgs {
    refs: RefObject<HTMLElement | SVGElement | null>[];
    callback: () => void;
}

export function useClickOutside({refs, callback}: UseClickOutsideArgs){
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const isOutside = refs.every(ref => ref.current && !ref.current.contains(e.target as Node));
            if (isOutside) {
                callback();
            }
        };
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
      }, [refs, callback]);
}
