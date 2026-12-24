import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addArticle, updateArticle } from '../features/articlesSlice';
import { renderMarkdown } from '../utils/markdown';

const PATTERNS = {
  title: /^.{5,120}$/,
  tag: /^[a-zA-Zа-яА-ЯіїєґІЇЄҐ0-9_-]{2,20}$/,
  contentMinLength: 10,
};

function parseTags(rawString) {
  if (!rawString.trim()) return [];
  return rawString
    .split(/[,\s]+/)
    .map((tag) => tag.trim().toLowerCase())
    .filter((tag) => tag.length > 0);
}

export default function ArticleForm({ editingArticle, onFinishEdit }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({ title: '', tags: '', content: '' });

  useEffect(() => {
    if (editingArticle) {
      setTitle(editingArticle.title);
      setTagsInput(editingArticle.tags.join(', '));
      setContent(editingArticle.content);
      setErrors({ title: '', tags: '', content: '' });
    } else {
      setTitle('');
      setTagsInput('');
      setContent('');
      setErrors({ title: '', tags: '', content: '' });
    }
  }, [editingArticle]);

  const validateTitle = (val) =>
    !PATTERNS.title.test(val.trim())
      ? 'Заголовок має містити від 5 до 120 символів.'
      : '';

  const validateTags = (val) => {
    const tags = parseTags(val);
    if (tags.length === 0) return 'Вкажіть хоча б один тег.';
    const invalidTag = tags.find((t) => !PATTERNS.tag.test(t));
    return invalidTag
      ? `Некоректний тег "${invalidTag}". Дозволені літери, цифри, дефіс (2-20 симв.).`
      : '';
  };

  const validateContent = (val) =>
    val.trim().length < PATTERNS.contentMinLength
      ? `Текст має бути довшим за ${PATTERNS.contentMinLength} символів.`
      : '';

  const handleSubmit = (event) => {
    event.preventDefault();
    const titleErr = validateTitle(title);
    const tagsErr = validateTags(tagsInput);
    const contentErr = validateContent(content);

    setErrors({ title: titleErr, tags: tagsErr, content: contentErr });
    if (titleErr || tagsErr || contentErr) return;

    const payload = {
      title,
      tags: parseTags(tagsInput),
      content,
    };

    if (editingArticle) {
      dispatch(updateArticle({ id: editingArticle.id, updatedData: payload }));
      onFinishEdit?.();
    } else {
      dispatch(addArticle(payload));
    }

    setTitle('');
    setTagsInput('');
    setContent('');
    setErrors({ title: '', tags: '', content: '' });
  };

  return (
    <div className="card">
      <div className="editor-header">
        <h2>{editingArticle ? 'Редагувати публікацію' : 'Створити публікацію'}</h2>
        {editingArticle && (
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={onFinishEdit}
          >
            Скасувати
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="article-title">Заголовок статті:</label>
          <input
            type="text"
            id="article-title"
            value={title}
            className={errors.title ? 'input-error' : ''}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrors((prev) => ({ ...prev, title: validateTitle(e.target.value) }));
            }}
            placeholder="Наприклад: Вступ до Redux Toolkit"
            autoComplete="off"
          />
          <span className="error-message">{errors.title}</span>
        </div>

        <div className="form-group">
          <label htmlFor="article-tags">Теги (через кому або пробіл):</label>
          <input
            type="text"
            id="article-tags"
            value={tagsInput}
            className={errors.tags ? 'input-error' : ''}
            onChange={(e) => {
              setTagsInput(e.target.value);
              setErrors((prev) => ({ ...prev, tags: validateTags(e.target.value) }));
            }}
            placeholder="redux, react, api"
            autoComplete="off"
          />
          <span className="error-message">{errors.tags}</span>
        </div>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="article-content">Вміст (Markdown):</label>
            <span className="char-counter">{content.length} / 3000</span>
          </div>
          <textarea
            id="article-content"
            rows="9"
            value={content}
            className={errors.content ? 'input-error' : ''}
            onChange={(e) => {
              setContent(e.target.value);
              setErrors((prev) => ({ ...prev, content: validateContent(e.target.value) }));
            }}
            placeholder="Використовуйте #, ##, **жирний**, *курсив*, [текст](посилання)"
          />
          <span className="error-message">{errors.content}</span>
        </div>

        <div className="preview-wrapper">
          <span className="preview-badge">Live Markdown Preview</span>
          <div className="markdown-preview">
            {content.trim() ? (
              renderMarkdown(content)
            ) : (
              <em style={{ color: 'gray' }}>
                Тут відображатиметься форматований текст...
              </em>
            )}
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          {editingArticle ? 'Зберегти зміни' : 'Опублікувати'}
        </button>
      </form>
    </div>
  );
}