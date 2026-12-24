import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ArticleDetailsPage from './pages/ArticleDetailsPage';

export default function App() {
  const [theme, setTheme] = useLocalStorage('theme_preference', 'light');

  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
  }, [theme]);

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/articles/:id" element={<ArticleDetailsPage />} />
      </Routes>
      <footer className="site-footer">
        <p>&copy; 2026 Кафедра АПОТ, ХНУРЕ. Лабораторна робота №4 з ТВР (Redux Toolkit).</p>
      </footer>
    </>
  );
}