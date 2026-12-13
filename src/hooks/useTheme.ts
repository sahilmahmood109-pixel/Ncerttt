import { useCallback, useEffect, useState } from 'react';
import type React from 'react';
import { loadTheme, saveTheme } from '../utils/storage';

export function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => loadTheme());

  // Sync dark/light class on <html> and PWA status-bar theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0A0A0B' : '#FAFAFA');
    }
    saveTheme(theme);
  }, [theme]);

  // Circular View Transitions API theme toggle anchored to the button click point
  const handleToggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready?: Promise<unknown>;
          finished?: Promise<unknown>;
          updateCallbackDone?: Promise<unknown>;
        };
      };

      if (
        !prefersReduced &&
        document.visibilityState === 'visible' &&
        typeof docWithTransition.startViewTransition === 'function'
      ) {
        let x = window.innerWidth / 2;
        let y = 28;
        if (e) {
          const rect = e.currentTarget.getBoundingClientRect();
          x = e.clientX || rect.left + rect.width / 2;
          y = e.clientY || rect.top + rect.height / 2;
        }
        document.documentElement.style.setProperty('--theme-reveal-x', `${x}px`);
        document.documentElement.style.setProperty('--theme-reveal-y', `${y}px`);
        try {
          const transition = docWithTransition.startViewTransition(() => {
            document.documentElement.classList.toggle('dark', nextTheme === 'dark');
            setTheme(nextTheme);
          });
          // Safely silence expected browser aborts (e.g. viewport resize / mobile address bar shift)
          transition?.ready?.catch(() => undefined);
          transition?.finished?.catch(() => undefined);
          transition?.updateCallbackDone?.catch(() => undefined);
        } catch {
          document.documentElement.classList.toggle('dark', nextTheme === 'dark');
          setTheme(nextTheme);
        }
      } else {
        setTheme(nextTheme);
      }
    },
    [theme]
  );

  return { theme, handleToggleTheme };
}
