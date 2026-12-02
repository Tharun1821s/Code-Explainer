import React, { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#0f172a',
    color: '#e2e8f0',
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif",
    padding: '2.5rem 1.25rem',
    boxSizing: 'border-box',
  },
  container: {
    maxWidth: '880px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '2rem',
    textAlign: 'center',
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: 700,
    margin: '0 0 0.5rem 0',
    color: '#f8fafc',
    letterSpacing: '-0.025em',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#94a3b8',
    margin: 0,
  },
  card: {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: '#cbd5e1',
    marginBottom: '0.5rem',
  },
  textarea: {
    width: '100%',
    minHeight: '220px',
    padding: '0.875rem',
    borderRadius: '8px',
    border: '1px solid #475569',
    backgroundColor: '#0f172a',
    color: '#f1f5f9',
    fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
    fontSize: '0.925rem',
    lineHeight: 1.5,
    resize: 'vertical',
    boxSizing: 'border-box',
    outline: 'none',
  },
  controlsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    marginTop: '1rem',
  },
  selectGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.625rem',
  },
  select: {
    padding: '0.55rem 0.875rem',
    borderRadius: '8px',
    border: '1px solid #475569',
    backgroundColor: '#0f172a',
    color: '#f1f5f9',
    fontSize: '0.925rem',
    cursor: 'pointer',
    outline: 'none',
  },
  buttonGroup: {
    display: 'flex',
    gap: '0.75rem',
  },
  primaryButton: {
    padding: '0.625rem 1.375rem',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#3b82f6',
    color: '#ffffff',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  primaryButtonDisabled: {
    padding: '0.625rem 1.375rem',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#1d4ed8',
    color: '#93c5fd',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'not-allowed',
    opacity: 0.7,
  },
  secondaryButton: {
    padding: '0.625rem 1rem',
    borderRadius: '8px',
    border: '1px solid #475569',
    backgroundColor: 'transparent',
    color: '#cbd5e1',
    fontSize: '0.95rem',
    fontWeight: 500,
    cursor: 'pointer',
  },
  errorBox: {
    marginTop: '1.25rem',
    padding: '0.875rem 1rem',
    borderRadius: '8px',
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    border: '1px solid rgba(239, 68, 68, 0.4)',
    color: '#fca5a5',
    fontSize: '0.925rem',
  },
  resultCard: {
    marginTop: '1.5rem',
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
  },
  resultHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '1rem',
  },
  resultTitle: {
    fontSize: '1.25rem',
    fontWeight: 600,
    margin: 0,
    color: '#f8fafc',
  },
  badge: {
    fontSize: '0.75rem',
    fontWeight: 600,
    padding: '0.25rem 0.625rem',
    borderRadius: '9999px',
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    color: '#93c5fd',
    border: '1px solid rgba(59, 130, 246, 0.35)',
  },
  pre: {
    margin: 0,
    padding: '1rem',
    borderRadius: '8px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    color: '#e2e8f0',
    fontSize: '0.925rem',
    lineHeight: 1.65,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    overflowX: 'auto',
    fontFamily: "'Segoe UI', Roboto, sans-serif",
  },
};

export default function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('');
  const [explanation, setExplanation] = useState('');
  const [detectedLanguage, setDetectedLanguage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!code.trim()) {
      setError('Please paste some code first.');
      return;
    }

    setLoading(true);
    setError('');
    setExplanation('');
    setDetectedLanguage('');

    try {
      const res = await fetch(`${API_BASE}/api/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language: language || undefined }),
      });

      const text = await res.text();
      let data = {};
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text || `Server returned status ${res.status}`);
      }

      if (!res.ok) {
        throw new Error(data.error || 'Server error');
      }

      setExplanation(data.explanation || '');
      if (data.language) {
        setDetectedLanguage(data.language);
      }
    } catch (err) {
      setError(err.message || 'Failed to connect to the backend server.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setLanguage('');
    setExplanation('');
    setDetectedLanguage('');
    setError('');
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>AI Code Explainer</h1>
          <p style={styles.subtitle}>
            Paste a snippet below to get a clear, concise explanation.
          </p>
        </header>

        <form onSubmit={handleSubmit} style={styles.card}>
          <label htmlFor="code-input" style={styles.label}>
            Source Code
          </label>
          <textarea
            id="code-input"
            style={styles.textarea}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your code here..."
          />

          <div style={styles.controlsRow}>
            <div style={styles.selectGroup}>
              <label htmlFor="language-select" style={{ ...styles.label, marginBottom: 0 }}>
                Language:
              </label>
              <select
                id="language-select"
                style={styles.select}
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="">Auto-detect</option>
                <option value="Java">Java</option>
                <option value="Python">Python</option>
                <option value="C/C++">C/C++</option>
                <option value="JavaScript">JavaScript</option>
              </select>
            </div>

            <div style={styles.buttonGroup}>
              <button
                type="button"
                onClick={handleClear}
                style={styles.secondaryButton}
                disabled={loading}
              >
                Clear
              </button>
              <button
                type="submit"
                disabled={loading}
                style={loading ? styles.primaryButtonDisabled : styles.primaryButton}
              >
                {loading ? 'Explaining...' : 'Explain Code'}
              </button>
            </div>
          </div>

          {error && <div style={styles.errorBox}>Error: {error}</div>}
        </form>

        {explanation && (
          <section style={styles.resultCard}>
            <div style={styles.resultHeader}>
              <h2 style={styles.resultTitle}>Explanation</h2>
              {detectedLanguage && <span style={styles.badge}>{detectedLanguage}</span>}
            </div>
            <pre style={styles.pre}>{explanation}</pre>
          </section>
        )}
      </div>
    </div>
  );
}
