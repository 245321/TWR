import React from 'react';

function parseInline(text, keyPrefix) {
  const tokenRegex = /(\*\*.*?\*\*|\*[^*]+?\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (linkMatch) {
      return (
        <a key={key} href={linkMatch[2]} target="_blank" rel="noopener noreferrer">
          {linkMatch[1]}
        </a>
      );
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export function renderMarkdown(markdownText = '') {
  if (!markdownText) return null;

  return markdownText.split('\n').map((line, index) => {
    if (line.startsWith('## ')) {
      return <h2 key={index}>{parseInline(line.slice(3), `h2-${index}`)}</h2>;
    }
    if (line.startsWith('# ')) {
      return <h1 key={index}>{parseInline(line.slice(2), `h1-${index}`)}</h1>;
    }
    if (line === '') {
      return <br key={index} />;
    }
    return <p key={index}>{parseInline(line, `p-${index}`)}</p>;
  });
}