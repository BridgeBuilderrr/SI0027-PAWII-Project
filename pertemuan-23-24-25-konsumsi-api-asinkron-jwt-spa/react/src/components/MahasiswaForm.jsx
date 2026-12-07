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
  const [submitError, setSubmitError] = useState("");
  const [saving, setSaving] = useState(false);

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
    setSubmitError("");
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate({ ...form }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ nama: true, nim: true });
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitError("");
    setSaving(true);
    try {
      if (mahasiswaEdit) {
        await onEdit({ ...mahasiswaEdit, ...form });
      } else {
        await onTambah(form);
      }

      setForm({ nama: "", nim: "" });
      setTouched({});
      setErrors({});
    } catch (error) {
      setSubmitError(
        error.response?.data?.message || "Gagal menyimpan data mahasiswa."
      );
    } finally {
      setSaving(false);
    }
  }

  function handleBatal() {
    onBatalEdit();
    setForm({ nama: "", nim: "" });
    setTouched({});
    setErrors({});
    setSubmitError("");
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit} noValidate>
      {mahasiswaEdit && <h3>Edit Mahasiswa</h3>}
      {submitError && <p className="api-error">{submitError}</p>}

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
        <button
          type="submit"
          disabled={saving || Object.keys(validate(form)).length > 0}
        >
          {saving ? "Menyimpan..." : mahasiswaEdit ? "Simpan Perubahan" : "Tambah"}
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
