import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Home() {
  const [recs, setRecs] = useState([]);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState('');
  const { token } = useAuth();

  useEffect(() => {
    async function load() {
      try {
        const { data } = await api.get('/auth/recommendations', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMeta(data.user);
        setRecs(data.recommendations);
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load recommendations');
      }
    }
    load();
  }, [token]);

  return (
    <div>
      <h2>Recommended Courses</h2>
      {meta && (
        <p style={{ color: '#666' }}>
          Tailored for {meta.name} — level: {meta.level}, interests: {meta.interests?.join(', ') || 'none'}
        </p>
      )}
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <ul>
        {recs.map((c) => (
          <li key={c.id}>
            <strong>{c.title}</strong> <em>({c.level})</em> — tags: {c.tags.join(', ')}
          </li>
        ))}
      </ul>
      {recs.length === 0 && !error && <p>No recommendations yet. Update your interests when signing up.</p>}
    </div>
  );
}


