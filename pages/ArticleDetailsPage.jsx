import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ArticleForm from '../components/ArticleForm';
import { renderMarkdown } from '../utils/markdown';

export default function ArticleDetailsPage({ articles, onUpdate, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <main className="main-layout" style={{ gridTemplateColumns: '1fr' }}>
        <div className="empty-placeholder">
          <h2>Статтю не знайдено</h2>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem', maxWidth: '220px' }}>
            ← До стрічки
          </Link>
        </div>
      </main>
    );
  }

  const formattedDate = new Date(article.createdAt).toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const handleSave = (updatedData) => {
    onUpdate(article.id, updatedData);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Ви впевнені, що хочете видалити цю публікацію?')) {
      onDelete(article.id);
      navigate('/');
    }
  };

  return (
    <main className="main-layout" style={{ gridTemplateColumns: '1fr', maxWidth: '880px' }}>
      <div style={{ marginBottom: '0.5rem' }}>
        <Link to="/" className="btn btn-secondary btn-sm">
          ← Повернутися до стрічки
        </Link>
      </div>

      {isEditing ? (
        <ArticleForm
          editingArticle={article}
          onSubmit={handleSave}
          onCancelEdit={() => setIsEditing(false)}
        />
      ) : (
        <article className="article-card">
          <div className="article-header">
            <h1 className="article-title" style={{ fontSize: '1.6rem' }}>
              {article.title}
            </h1>
            <span className="article-meta">{formattedDate}</span>
          </div>

          <div className="article-content">{renderMarkdown(article.content)}</div>

          <div className="article-tags">
            {article.tags.map((tag) => (
              <span key={tag} className="tag-badge">
                #{tag}
              </span>
            ))}
          </div>

          <div className="article-actions">
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => setIsEditing(true)}
            >
              Редагувати
            </button>
            <button
              type="button"
              className="btn btn-sm btn-danger"
              onClick={handleDelete}
            >
              Видалити
            </button>
          </div>
        </article>
      )}
    </main>
  );
}