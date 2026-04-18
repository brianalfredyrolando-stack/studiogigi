const reservationForm = document.querySelector("#reservation-form");

function formatDate(dateValue) {
  if (!dateValue) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(dateValue));
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function cleanText(value, fallback = "-") {
  const trimmed = value?.toString().trim() || "";
  return trimmed ? escapeHtml(trimmed) : fallback;
}

function cleanPhone(value) {
  const normalized = value?.toString().replace(/[^\d+]/g, "").trim() || "";
  return normalized || "-";
}

function buildDocContent(data) {
  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Laporan Reservasi Studio Gigi</title>
        <style>
          body { font-family: Arial, sans-serif; color: #261813; line-height: 1.6; margin: 36px; }
          h1, h2 { color: #7f5f51; margin-bottom: 8px; }
          .meta { margin-bottom: 24px; }
          .section { margin-top: 24px; }
          table { width: 100%; border-collapse: collapse; margin-top: 12px; }
          td { border: 1px solid #d7c0b0; padding: 10px 12px; vertical-align: top; }
          .label { width: 32%; font-weight: bold; background: #f7eee8; }
          .note { margin-top: 28px; padding: 14px; background: #f7eee8; }
        </style>
      </head>
      <body>
        <h1>Studio Gigi</h1>
        <div class="meta">
          <div>Alamat: Jl. Setia Budhi No. 56, Ambon</div>
          <div>WhatsApp: +62 851-1765-7294</div>
          <div>Dokter: drg. Lisye Loei</div>
        </div>

        <h2>Laporan Reservasi Pasien</h2>
        <table>
          <tr><td class="label">Nama Lengkap</td><td>${data.fullName}</td></tr>
          <tr><td class="label">Nomor WhatsApp</td><td>${data.phone}</td></tr>
          <tr><td class="label">Email</td><td>${data.email}</td></tr>
          <tr><td class="label">Pekerjaan</td><td>${data.occupation}</td></tr>
          <tr><td class="label">Tanggal Lahir</td><td>${data.birthDate}</td></tr>
          <tr><td class="label">Usia</td><td>${data.age} tahun</td></tr>
          <tr><td class="label">Jenis Kelamin</td><td>${data.gender}</td></tr>
          <tr><td class="label">Tanggal Kunjungan</td><td>${data.visitDate}</td></tr>
          <tr><td class="label">Jam Kunjungan</td><td>${data.visitTime}</td></tr>
          <tr><td class="label">Dokter</td><td>${data.doctor}</td></tr>
          <tr><td class="label">Layanan</td><td>${data.service}</td></tr>
          <tr><td class="label">Keluhan Utama</td><td>${data.complaint}</td></tr>
          <tr><td class="label">Riwayat Alergi / Kondisi Khusus</td><td>${data.medicalNote}</td></tr>
          <tr><td class="label">Catatan Tambahan</td><td>${data.extraNote}</td></tr>
        </table>

        <div class="note">
          Dokumen ini dibuat otomatis dari halaman reservasi online Studio Gigi
          untuk membantu proses administrasi dan konfirmasi pasien.
        </div>
      </body>
    </html>
  `;
}

function downloadWordDoc(fileName, content) {
  const blob = new Blob(["\ufeff", content], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function sanitizeFileName(value) {
  const safeValue = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return safeValue || "pasien";
}

if (reservationForm) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(reservationForm);
    const data = {
      fullName: cleanText(formData.get("fullName")),
      phone: cleanPhone(formData.get("phone")),
      age: cleanText(formData.get("age")),
      email: cleanText(formData.get("email")),
      occupation: cleanText(formData.get("occupation")),
      birthDate: formatDate(formData.get("birthDate")?.toString()),
      gender: cleanText(formData.get("gender")),
      visitDate: formatDate(formData.get("visitDate")?.toString()),
      visitTime: cleanText(formData.get("visitTime")),
      doctor: cleanText(formData.get("doctor")),
      service: cleanText(formData.get("service")),
      complaint: cleanText(formData.get("complaint")),
      medicalNote: cleanText(formData.get("medicalNote")),
      extraNote: cleanText(formData.get("extraNote")),
    };

    const fileName = `reservasi-studio-gigi-${sanitizeFileName(data.fullName)}.doc`;
    const docContent = buildDocContent(data);
    const whatsappMessage = [
      "Halo Studio Gigi, saya ingin melakukan reservasi online.",
      "",
      `Nama: ${data.fullName}`,
      `No. WhatsApp: ${data.phone}`,
      `Email: ${data.email}`,
      `Pekerjaan: ${data.occupation}`,
      `Tanggal Lahir: ${data.birthDate}`,
      `Usia: ${data.age} tahun`,
      `Jenis Kelamin: ${data.gender}`,
      `Tanggal Kunjungan: ${data.visitDate}`,
      `Jam Kunjungan: ${data.visitTime}`,
      `Dokter: ${data.doctor}`,
      `Layanan: ${data.service}`,
      `Keluhan: ${data.complaint}`,
      `Riwayat/Kondisi Khusus: ${data.medicalNote}`,
      `Catatan Tambahan: ${data.extraNote}`,
      "",
      "Dokumen reservasi sudah dibuat dari website dan siap saya lampirkan.",
    ].join("\n");

    downloadWordDoc(fileName, docContent);
    window.open(`https://wa.me/6285117657294?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
  });
}
