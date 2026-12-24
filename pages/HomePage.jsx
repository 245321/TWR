import { useState } from 'react';
import ArticleForm from '../components/ArticleForm';
import ArticleList from '../components/ArticleList';

export default function HomePage() {
  const [editingArticle, setEditingArticle] = useState(null);

  const handleEdit = (article) => {
    setEditingArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="main-layout">
      <section className="editor-section">
        <ArticleForm
          editingArticle={editingArticle}
          onFinishEdit={() => setEditingArticle(null)}
        />
      </section>

      <ArticleList
        onEdit={handleEdit}
        editingId={editingArticle?.id}
        onDeletedEditing={() => setEditingArticle(null)}
      />
    </main>
  );
}