// Mini Project - Pertemuan 21-22: Controlled form dengan validasi sisi klien
// TODO 1: lengkapi fungsi validate() dan handleSubmit() di bawah ini.

import { useEffect, useState } from "react";

function validate(form) {
  const errors = {};
  if (!form.nama.trim()) errors.nama = "Nama wajib diisi";
  if (!/^\d{7}$/.test(form.nim)) errors.nim = "NIM harus 7 digit angka";
  return errors;
}

function MahasiswaForm({ onTambah, onEdit, mahasiswaEdit, onBatalEdit }) {
  const [form, setForm] = useState({ nama: "", nim: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (mahasiswaEdit) {
      setForm({ nama: mahasiswaEdit.nama, nim: mahasiswaEdit.nim });
      setTouched({});
      setErrors({});
    } else {
      setForm({ nama: "", nim: "" });
    }
  }, [mahasiswaEdit]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate({ ...form }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ nama: true, nim: true });
    if (Object.keys(validationErrors).length > 0) return;

    if (mahasiswaEdit) {
      onEdit({ ...mahasiswaEdit, ...form });
    } else {
      onTambah({ id: Date.now(), ...form });
    }

    setForm({ nama: "", nim: "" });
    setTouched({});
    setErrors({});
  }

  function handleBatal() {
    onBatalEdit();
    setForm({ nama: "", nim: "" });
    setTouched({});
    setErrors({});
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit} noValidate>
      {mahasiswaEdit && <h3>Edit Mahasiswa</h3>}

      <div className="field">
        <input
          name="nama"
          placeholder="Nama"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && <span className="error">{errors.nama}</span>}
      </div>

      <div className="field">
        <input
          name="nim"
          placeholder="NIM (7 digit)"
          value={form.nim}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nim && errors.nim && <span className="error">{errors.nim}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={Object.keys(validate(form)).length > 0}>
          {mahasiswaEdit ? "Simpan Perubahan" : "Tambah"}
        </button>
        {mahasiswaEdit && (
          <button type="button" className="batal-button" onClick={handleBatal}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default MahasiswaForm;
