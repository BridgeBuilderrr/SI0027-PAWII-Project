// Mini Project - Pertemuan 21-22: menambahkan form bervalidasi (MahasiswaForm)
// Component tree (sudah lengkap dari Pertemuan 17-18/19-20): App (state) -> PageHeader, SearchBar, MahasiswaForm, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap - fokuskan TODO pada `MahasiswaForm.jsx`.

import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import Tentang from "./components/Tentang";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const DATA_AWAL = [
  { id: 1, nama: "Andi", nim: "2024001" },
  { id: 2, nama: "Budi", nim: "2024002" },
  { id: 3, nama: "Citra", nim: "2024003" },
];

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState(DATA_AWAL);
  const [keyword, setKeyword] = useState("");
  const [mahasiswaEdit, setMahasiswaEdit] = useState(null);

  function handleTambah(mahasiswaBaru) {
    setMahasiswa((prev) => [...prev, mahasiswaBaru]);
  }

  function handleEdit(mahasiswaDiubah) {
    setMahasiswa((prev) =>
      prev.map((m) => (m.id === mahasiswaDiubah.id ? mahasiswaDiubah : m))
    );
    setMahasiswaEdit(null);
  }

  function handleHapus(id) {
    if (!window.confirm("Yakin ingin menghapus mahasiswa ini?")) return;
    setMahasiswa((prev) => prev.filter((m) => m.id !== id));
    if (mahasiswaEdit?.id === id) setMahasiswaEdit(null);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    m.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      <MahasiswaForm
        onTambah={handleTambah}
        onEdit={handleEdit}
        mahasiswaEdit={mahasiswaEdit}
        onBatalEdit={() => setMahasiswaEdit(null)}
      />
      <SearchBar keyword={keyword} onSearch={setKeyword} />
      <MahasiswaList
        mahasiswa={mahasiswaTersaring}
        onEdit={setMahasiswaEdit}
        onHapus={handleHapus}
      />
      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader judul="Daftar Mahasiswa" />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;
