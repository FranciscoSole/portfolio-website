import { useEffect, useRef, type FocusEvent, type KeyboardEvent, type RefObject } from 'react';

export function useDismiss<T extends HTMLElement>(
  open: boolean,
  close: () => void,
  trigger?: RefObject<HTMLElement>,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) close();
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open, close]);

  function onBlur(event: FocusEvent<T>) {
    if (open && !event.currentTarget.contains(event.relatedTarget)) close();
  }

  function onKeyDown(event: KeyboardEvent<T>) {
    if (open && event.key === 'Escape') {
      close();
      trigger?.current?.focus({ preventScroll: true });
    }
  }

  return { ref, onBlur, onKeyDown };
}
