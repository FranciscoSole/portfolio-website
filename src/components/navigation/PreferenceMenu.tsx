import { useCallback, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { useDismiss } from '../../hooks/useDismiss';

interface Choice<T> {
  value: T;
  label: string;
  icon: ReactNode;
  lang?: string;
}

interface PreferenceMenuProps<T> {
  label: string;
  options: readonly Choice<T>[];
  value: T;
  onChange: (choice: T) => void;
  children: ReactNode;
}

export function PreferenceMenu<T extends string>({
  label,
  options,
  value,
  onChange,
  children,
}: PreferenceMenuProps<T>) {
  const [initialFocus, setInitialFocus] = useState<number | null>(null);
  const open = initialFocus !== null;
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<Array<HTMLButtonElement | null>>([]);
  const menuId = useId();
  const close = useCallback(() => setInitialFocus(null), []);
  const dismiss = useDismiss<HTMLDivElement>(open, close, trigger);
  const current = options.findIndex((item) => item.value === value);

  function choose(choice: T) {
    close();
    trigger.current?.focus({ preventScroll: true });
    if (choice !== value) onChange(choice);
  }

  function navigate(event: KeyboardEvent, index: number) {
    const count = options.length;
    const positions: Partial<Record<string, number>> = {
      ArrowDown: (index + 1) % count,
      ArrowUp: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    };
    const target = positions[event.key];
    if (target === undefined) return;
    event.preventDefault();
    items.current[target]?.focus();
  }

  return (
    <div className="preference" {...dismiss}>
      <button
        type="button"
        className="preference-trigger"
        ref={trigger}
        aria-label={`${label} · ${options[current]?.label ?? value}`}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setInitialFocus(open ? null : Math.max(current, 0))}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setInitialFocus(event.key === 'ArrowDown' ? 0 : options.length - 1);
          }
        }}
      >
        {children}
      </button>
      {open && (
        <div className="preference-options" id={menuId} role="menu" aria-label={label}>
          {options.map((item, index) => (
            <button
              key={item.value}
              type="button"
              role="menuitemradio"
              aria-checked={item.value === value}
              autoFocus={index === initialFocus}
              tabIndex={-1}
              lang={item.lang}
              ref={(node) => {
                items.current[index] = node;
              }}
              onClick={() => choose(item.value)}
              onKeyDown={(event) => navigate(event, index)}
            >
              <span aria-hidden>{item.icon}</span>
              {item.label}
              {item.value === value && <Check size={16} aria-hidden />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
