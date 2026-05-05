import React, { createContext, useState, useEffect } from 'react';
import mangaData from '../data/mangas.json';

// Buat context
export const MangaContext = createContext();

export const MangaProvider = ({ children }) => {
  const [mangas, setMangas] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Ambil data dari dummy JSON saat komponen dimuat
  useEffect(() => {
    setMangas(mangaData);
    
    // Ambil favorit dari localStorage jika ada
    const savedFavorites = localStorage.getItem('mangaFavorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error('Failed to parse favorites from localStorage');
      }
    }
  }, []);

  // Simpan ke localStorage setiap kali daftar favorit berubah
  useEffect(() => {
    localStorage.setItem('mangaFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Fungsi untuk toggle favorit
  const toggleFavorite = (manga) => {
    setFavorites((prevFavorites) => {
      // Cek apakah manga sudah ada di favorit
      const isExist = prevFavorites.some((fav) => fav.id === manga.id);
      if (isExist) {
        // Hapus dari favorit jika sudah ada
        return prevFavorites.filter((fav) => fav.id !== manga.id);
      } else {
        // Tambahkan ke favorit
        return [...prevFavorites, manga];
      }
    });
  };

  // Fungsi untuk mengecek apakah sebuah manga ada di favorit
  const isFavorite = (mangaId) => {
    return favorites.some((fav) => fav.id === mangaId);
  };

  // Nilai yang akan disediakan oleh Context
  const contextValue = {
    mangas,
    favorites,
    toggleFavorite,
    isFavorite,
  };

  return (
    <MangaContext.Provider value={contextValue}>
      {children}
    </MangaContext.Provider>
  );
};
