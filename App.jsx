import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ArticleDetailsPage from './pages/ArticleDetailsPage';

export default function App() {
  const [articles, setArticles] = useLocalStorage('blog_articles', []);
  const [theme, setTheme] = useLocalStorage('theme_preference', 'light');

  // Синхронізація класу body.dark-mode
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleAdd = (data) => {
    const newArticle = {
      id: crypto.randomUUID(),
      title: data.title.trim(),
      content: data.content.trim(),
      tags: data.tags,
      createdAt: new Date().toISOString(),
    };
    setArticles((prev) => [newArticle, ...prev]);
  };

  const handleUpdate = (id, updatedData) => {
    setArticles((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              title: updatedData.title.trim(),
              content: updatedData.content.trim(),
              tags: updatedData.tags,
            }
          : a
      )
    );
  };

  const handleDelete = (id) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              articles={articles}
              onAdd={handleAdd}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          }
        />
        <Route
          path="/articles/:id"
          element={
            <ArticleDetailsPage
              articles={articles}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          }
        />
      </Routes>
      <footer className="site-footer">
        <p>&copy; 2026 Кафедра АПОТ, ХНУРЕ. Лабораторна робота №3 з ТВР.</p>
      </footer>
    </>
  );
}