export default function ResumePage() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--gray-50)', padding: '72px 5%' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', background: 'white', border: '1px solid var(--gray-200)', borderRadius: 16, padding: '30px 28px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 30, fontWeight: 800, color: 'var(--gray-900)', marginBottom: 8 }}>Resume</h1>
        <p style={{ color: 'var(--gray-500)', marginBottom: 22 }}>
          Halaman resume siap dipakai. Anda bisa mengganti isi ini dengan ringkasan pengalaman, pendidikan, dan tautan CV PDF.
        </p>

        <div style={{ border: '1px dashed var(--gray-200)', borderRadius: 12, padding: 18, background: 'var(--gray-50)' }}>
          <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.7 }}>
            Tip: jika Anda punya file PDF CV, letakkan di folder public (contoh: public/resume.pdf), lalu ubah tombol View Resume agar mengarah ke /resume.pdf.
          </p>
        </div>
      </div>
    </main>
  )
}
