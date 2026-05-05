import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container" style={styles.container}>
      <h1 style={styles.errorCode}>404</h1>
      <h2 style={styles.title}>Halaman Tidak Ditemukan</h2>
      <p style={styles.message}>
        Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
      </p>
      <Link to="/" style={styles.button}>
        Kembali ke Beranda
      </Link>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    textAlign: 'center',
  },
  errorCode: {
    fontSize: '6rem',
    fontWeight: 'bold',
    color: 'var(--primary-color)',
    margin: 0,
    lineHeight: 1,
  },
  title: {
    fontSize: '2rem',
    margin: '1rem 0',
  },
  message: {
    color: '#94a3b8',
    marginBottom: '2rem',
    maxWidth: '400px',
  },
  button: {
    padding: '0.75rem 1.5rem',
    backgroundColor: 'var(--primary-color)',
    color: 'white',
    borderRadius: '6px',
    fontWeight: '500',
    transition: 'background-color 0.2s',
  }
};

export default NotFound;
