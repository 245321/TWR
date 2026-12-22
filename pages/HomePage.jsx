import { useState } from 'react';
import ArticleForm from '../components/ArticleForm';
import ArticleList from '../components/ArticleList';

export default function HomePage({ articles, onAdd, onUpdate, onDelete }) {
  const [editingArticle, setEditingArticle] = useState(null);

  const handleFormSubmit = (data) => {
    if (editingArticle) {
      onUpdate(editingArticle.id, data);
      setEditingArticle(null);
    } else {
      onAdd(data);
    }
  };

  const handleEdit = (article) => {
    setEditingArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цю публікацію?')) {
      onDelete(id);
      if (editingArticle?.id === id) setEditingArticle(null);
    }
  };

  return (
    <main className="main-layout">
      <section className="editor-section">
        <ArticleForm
          editingArticle={editingArticle}
          onSubmit={handleFormSubmit}
          onCancelEdit={() => setEditingArticle(null)}
        />
      </section>

      <ArticleList
        articles={articles}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </main>
  );
}