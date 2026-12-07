// Mini Project - Pertemuan 21-22: Komponen anak, menerima data lewat props (sudah lengkap dari Pertemuan 17-18)

function MahasiswaCard({ mahasiswa, onEdit, onHapus }) {
  return (
    <div className="card">
      <div className="card-info">
        <h3>{mahasiswa.nama}</h3>
        <p>NIM: {mahasiswa.nim}</p>
      </div>
      {onEdit && onHapus && (
        <div className="card-actions">
          <button type="button" className="edit-button" onClick={() => onEdit(mahasiswa)}>
            Edit
          </button>
          <button type="button" className="delete-button" onClick={() => onHapus(mahasiswa.id)}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;
