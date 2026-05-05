import React from "react";

const About = () => {
  return (
    <div className="container">
      <div style={styles.content}>
        <h1 style={styles.title}>Tentang MangaVerse</h1>

        <div style={styles.card}>
          <p style={styles.paragraph}>
            MangaVerse adalah aplikasi yang dikembangkan untuk pecinta manga.
            Aplikasi ini memungkinkan Anda untuk menjelajahi berbagai judul
            manga populer, melihat detail informasi, dan menyimpan manga
            kesukaan Anda ke dalam daftar favorit.
          </p>

          <h2 style={styles.subtitle}>Fitur Utama</h2>
          <ul style={styles.list}>
            <li>Menampilkan daftar manga yang sedang populer.</li>
            <li>Halaman detail untuk setiap manga dengan informasi lengkap.</li>
            <li>Fitur Favorit untuk menyimpan manga kesukaan.</li>
            <li>
              Desain responsif yang nyaman digunakan di berbagai perangkat.
            </li>
            <li>
              Dark mode default untuk pengalaman membaca yang lebih nyaman.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = {
  content: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "2rem",
    textAlign: "center",
  },
  card: {
    backgroundColor: "var(--card-bg)",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  },
  paragraph: {
    lineHeight: "1.8",
    fontSize: "1.1rem",
    color: "#cbd5e1",
    marginBottom: "2rem",
  },
  subtitle: {
    fontSize: "1.5rem",
    marginBottom: "1rem",
    color: "var(--text-color)",
  },
  list: {
    lineHeight: "1.8",
    color: "#cbd5e1",
    marginBottom: "2rem",
    paddingLeft: "1.5rem",
  },
  techStack: {
    display: "flex",
    gap: "0.75rem",
    flexWrap: "wrap",
  },
  techBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    color: "var(--primary-color)",
    padding: "0.5rem 1rem",
    borderRadius: "9999px",
    fontWeight: "500",
  },
};

export default About;
