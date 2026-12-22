import { Link } from 'react-router-dom';
import { renderMarkdown } from '../utils/markdown';

export default function ArticleCard({ article, onEdit, onDelete, onTagClick }) {
  const formattedDate = new Date(article.createdAt).toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <article className="article-card">
      <div className="article-header">
        <Link
          to={`/articles/${article.id}`}
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <h3 className="article-title">{article.title}</h3>
        </Link>
        <span className="article-meta">{formattedDate}</span>
      </div>

      <div className="article-content">{renderMarkdown(article.content)}</div>

      <div className="article-tags">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="tag-badge"
            onClick={() => onTagClick(tag)}
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="article-actions">
        <Link to={`/articles/${article.id}`} className="btn btn-sm btn-ghost">
          Відкрити →
        </Link>
        <button
          type="button"
          className="btn btn-sm btn-secondary"
          onClick={() => onEdit(article)}
        >
          Редагувати
        </button>
        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(article.id)}
        >
          Видалити
        </button>
      </div>
    </article>
  );
}