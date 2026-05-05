import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MangaProvider } from './context/MangaContext';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import MangaList from './pages/MangaList';
import MangaDetail from './pages/MangaDetail';
import Favorites from './pages/Favorites';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  return (
    <MangaProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/manga" element={<MangaList />} />
              <Route path="/manga/:id" element={<MangaDetail />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </Router>
    </MangaProvider>
  );
}

export default App;
