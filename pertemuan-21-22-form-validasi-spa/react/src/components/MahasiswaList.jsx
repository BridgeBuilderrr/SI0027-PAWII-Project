// Mini Project - Pertemuan 21-22: Komponen induk, merender banyak MahasiswaCard (sudah lengkap dari Pertemuan 17-18)

import MahasiswaCard from "./MahasiswaCard";

function MahasiswaList({ mahasiswa, onEdit, onHapus }) {
  if (mahasiswa.length === 0) {
    return <p className="empty">Tidak ada mahasiswa yang cocok.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {mahasiswa.map((m) => (
        <MahasiswaCard
          key={m.id}
          mahasiswa={m}
          onEdit={onEdit}
          onHapus={onHapus}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;
