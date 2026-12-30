import { useEffect, useState } from 'react';
import { Moon, Sun } from './Icons';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    const saved = typeof window === 'undefined' ? 'light' : window.localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#17101d' : '#fdf7f3');
    try {
      window.localStorage.setItem('theme', theme);
    } catch {
      // Local storage can be unavailable in private or restricted contexts; keep the in-memory theme.
    }

    root.classList.add('theme-anim');
    const timer = window.setTimeout(() => root.classList.remove('theme-anim'), 700);
    return () => window.clearTimeout(timer);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {isDark ? <Sun size={15} /> : <Moon size={15} />}
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}
