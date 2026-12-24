import { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchArticles, deleteArticle } from '../features/articlesSlice';
import ArticleCard from './ArticleCard';

export default function ArticleList({ onEdit, editingId, onDeletedEditing }) {
  const dispatch = useDispatch();
  const { items: articles, status, error } = useSelector((state) => state.articles);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchArticles());
    }
  }, [status, dispatch]);

  const allTags = useMemo(() => {
    const tagSet = new Set();
    articles.forEach((article) => article.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  }, [articles]);

  const filteredList = useMemo(() => {
    let result = [...articles];
    if (searchQuery.trim()) {
      const escaped = searchQuery.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      result = result.filter((article) => regex.test(article.title));
    }
    if (selectedTag) {
      result = result.filter((article) => article.tags.includes(selectedTag));
    }
    return result;
  }, [articles, searchQuery, selectedTag]);

  const handleDelete = (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цю публікацію?')) {
      dispatch(deleteArticle(id));
      if (editingId === id) onDeletedEditing?.();
    }
  };

  return (
    <section className="feed-section">
      <div className="controls-card">
        <div className="search-box">
          <label htmlFor="search-input" className="sr-only">
            Пошук за заголовком
          </label>
          <input
            type="text"
            id="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Пошук статей за назвою..."
          />
        </div>
        <div className="filter-box">
          <label htmlFor="tag-filter-select">Фільтр за тегом:</label>
          <select
            id="tag-filter-select"
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
          >
            <option value="">Усі теги</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>
                #{tag}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="feed-header">
        <h2>Стрічка публікацій ({filteredList.length})</h2>
      </div>

      {status === 'loading' && (
        <div className="empty-placeholder">Завантаження статей із сервера...</div>
      )}

      {status === 'failed' && (
        <div className="empty-placeholder" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
          <p>Помилка: {error}</p>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            style={{ marginTop: '0.75rem' }}
            onClick={() => dispatch(fetchArticles())}
          >
            Спробувати ще раз
          </button>
        </div>
      )}

      {status !== 'loading' && status !== 'failed' && (
        <div className="articles-grid">
          {filteredList.length === 0 ? (
            <div className="empty-placeholder">
              Публікацій не знайдено. Створіть нову або змініть фільтри.
            </div>
          ) : (
            filteredList.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onEdit={onEdit}
                onDelete={handleDelete}
                onTagClick={(tag) => setSelectedTag(tag)}
              />
            ))
          )}
        </div>
      )}
    </section>
  );
}