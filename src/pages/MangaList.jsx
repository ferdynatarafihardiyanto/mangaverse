import React, { useContext } from 'react';
import { MangaContext } from '../context/MangaContext';
import MangaCard from '../components/MangaCard';

const MangaList = () => {
  const { mangas } = useContext(MangaContext);

  return (
    <div className="container">
      <h1 style={styles.title}>Daftar Manga</h1>
      <p style={styles.subtitle}>Temukan semua koleksi manga kami di sini.</p>
      
      <div style={styles.grid}>
        {mangas.map(manga => (
          <MangaCard key={manga.id} manga={manga} />
        ))}
      </div>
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
  }
};

export default MangaList;
