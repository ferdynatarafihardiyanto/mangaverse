import React, { useContext } from 'react';
import { MangaContext } from '../context/MangaContext';
import MangaCard from '../components/MangaCard';

const Home = () => {
  const { mangas } = useContext(MangaContext);
  
  // Ambil 3 manga pertama untuk ditampilkan di Home
  const popularMangas = mangas.slice(0, 3);

  return (
    <div className="container">
      <section style={styles.hero}>
        <h1 style={styles.title}>Welcome to <span style={{ color: 'var(--primary-color)' }}>MangaVerse</span></h1>
        <p style={styles.subtitle}>Jelajahi dunia manga favoritmu, temukan judul baru, dan simpan koleksi kesukaanmu.</p>
      </section>

      <section>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Manga Populer</h2>
        </div>
        
        <div style={styles.grid}>
          {popularMangas.map(manga => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      </section>
    </div>
  );
};

const styles = {
  hero: {
    textAlign: 'center',
    padding: '4rem 0',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#94a3b8',
    maxWidth: '600px',
    margin: '0 auto',
  },
  sectionHeader: {
    marginBottom: '2rem',
  },
  sectionTitle: {
    fontSize: '1.8rem',
    borderBottom: '2px solid var(--primary-color)',
    display: 'inline-block',
    paddingBottom: '0.5rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '2rem',
  }
};

export default Home;
