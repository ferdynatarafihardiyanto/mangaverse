import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MangaContext } from '../context/MangaContext';
import { ArrowLeft, Heart } from 'lucide-react';

const MangaDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { mangas, toggleFavorite, isFavorite } = useContext(MangaContext);
  const [manga, setManga] = useState(null);

  // Cari manga berdasarkan ID dari URL
  useEffect(() => {
    if (mangas.length > 0) {
      const foundManga = mangas.find(m => m.id === id);
      setManga(foundManga);
    }
  }, [id, mangas]);

  if (!manga && mangas.length > 0) {
    return (
      <div className="container" style={styles.center}>
        <h2>Manga tidak ditemukan</h2>
        <button onClick={() => navigate('/manga')} style={styles.backButton}>
          Kembali ke Daftar Manga
        </button>
      </div>
    );
  }

  if (!manga) {
    return <div className="container" style={styles.center}>Loading...</div>;
  }

  const favorite = isFavorite(manga.id);

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} style={styles.backButton}>
        <ArrowLeft size={16} /> Kembali
      </button>

      <div style={styles.detailContainer}>
        <div style={styles.imageContainer}>
          <img src={manga.image} alt={manga.title} style={styles.image} />
        </div>
        
        <div style={styles.infoContainer}>
          <div style={styles.header}>
            <h1 style={styles.title}>{manga.title}</h1>
            <button 
              onClick={() => toggleFavorite(manga)} 
              style={favorite ? { ...styles.favButton, ...styles.favActive } : styles.favButton}
            >
              <Heart size={24} fill={favorite ? "currentColor" : "none"} />
            </button>
          </div>
          
          <div style={styles.badge}>{manga.genre}</div>
          
          <div style={styles.section}>
            <h3>Sinopsis</h3>
            <p style={styles.description}>{manga.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  center: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '50vh',
  },
  backButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-color)',
    cursor: 'pointer',
    padding: '0.5rem 0',
    marginBottom: '2rem',
    fontSize: '1rem',
  },
  detailContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    backgroundColor: 'var(--card-bg)',
    padding: '2rem',
    borderRadius: '12px',
  },
  imageContainer: {
    width: '100%',
    maxWidth: '300px',
    margin: '0 auto',
  },
  image: {
    width: '100%',
    borderRadius: '8px',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
  infoContainer: {
    flexGrow: 1,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '2.5rem',
    margin: 0,
  },
  favButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: '0.5rem',
  },
  favActive: {
    color: 'var(--accent-color)',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    color: 'var(--primary-color)',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.875rem',
    fontWeight: '500',
    marginBottom: '2rem',
  },
  section: {
    marginTop: '2rem',
  },
  description: {
    lineHeight: '1.7',
    color: '#cbd5e1',
  }
};

// Tambahkan media query manual untuk responsivitas
if (typeof window !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `
    @media (min-width: 768px) {
      .detail-container-responsive {
        flex-direction: row !important;
      }
    }
  `;
  document.head.appendChild(styleSheet);
  
  // Update style inline untuk menggunakan class
  styles.detailContainer.className = "detail-container-responsive";
}

export default MangaDetail;
