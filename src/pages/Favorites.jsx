import React, { useContext } from 'react';
import { MangaContext } from '../context/MangaContext';
import MangaCard from '../components/MangaCard';
import { Link } from 'react-router-dom';

const Favorites = () => {
  const { favorites } = useContext(MangaContext);

  return (
    <div className="container">
      <h1 style={styles.title}>Koleksi Favorit</h1>
      
      {favorites.length === 0 ? (
        <div style={styles.emptyState}>
          <p>Kamu belum memiliki manga favorit.</p>
          <Link to="/manga" style={styles.linkButton}>
            Jelajahi Manga
          </Link>
        </div>
      ) : (
        <>
          <p style={styles.subtitle}>Kamu memiliki {favorites.length} manga favorit tersimpan.</p>
          <div style={styles.grid}>
            {favorites.map(manga => (
              <MangaCard key={manga.id} manga={manga} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  title: {
    fontSize: '2.5rem',
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: '#94a3b8',
    marginBottom: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '2rem',
  },
  emptyState: {
    textAlign: 'center',
    padding: '4rem 0',
    backgroundColor: 'var(--card-bg)',
    borderRadius: '8px',
    marginTop: '2rem',
  },
  linkButton: {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: 'var(--primary-color)',
    color: 'white',
    borderRadius: '6px',
    fontWeight: '500',
  }
};

export default Favorites;
