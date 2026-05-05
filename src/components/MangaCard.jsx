import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { MangaContext } from '../context/MangaContext';
import { Heart } from 'lucide-react';

const MangaCard = ({ manga }) => {
  const { toggleFavorite, isFavorite } = useContext(MangaContext);
  const favorite = isFavorite(manga.id);

  return (
    <div style={styles.card}>
      <img src={manga.image} alt={manga.title} style={styles.image} />
      <div style={styles.content}>
        <h3 style={styles.title}>{manga.title}</h3>
        <p style={styles.genre}>{manga.genre}</p>
        
        <div style={styles.actions}>
          <Link to={`/manga/${manga.id}`} style={styles.detailButton}>
            Detail
          </Link>
          <button 
            onClick={() => toggleFavorite(manga)} 
            style={favorite ? { ...styles.favButton, ...styles.favActive } : styles.favButton}
            title={favorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart size={20} fill={favorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    transition: 'transform 0.2s',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
  },
  content: {
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  title: {
    margin: '0 0 0.5rem 0',
    fontSize: '1.25rem',
    color: 'var(--text-color)',
  },
  genre: {
    margin: '0 0 1rem 0',
    fontSize: '0.875rem',
    color: '#94a3b8',
    flexGrow: 1,
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  detailButton: {
    flexGrow: 1,
    padding: '0.5rem',
    backgroundColor: 'var(--primary-color)',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    textAlign: 'center',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'background-color 0.2s',
  },
  favButton: {
    padding: '0.5rem',
    backgroundColor: 'transparent',
    color: '#94a3b8',
    border: '1px solid #334155',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  favActive: {
    color: 'var(--accent-color)',
    borderColor: 'var(--accent-color)',
  }
};

export default MangaCard;
