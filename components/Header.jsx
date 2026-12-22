import { Link } from 'react-router-dom';

export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h1>
              DevBlog<span>.local</span>
            </h1>
          </Link>
        </div>
        <nav className="theme-nav">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onToggleTheme}
          >
            <span>{theme === 'dark' ? '☀️' : '🌙'}</span> Тема
          </button>
        </nav>
      </div>
    </header>
  );
}