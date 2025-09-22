// calculator.js (Versi Perbaikan)

// Langsung ekspor fungsi saat didefinisikan
export function tambah(a, b) {
  return a + b;
}

export function kurang(a, b) {
  return a - b;
}

export function kali(a, b) {
  return a * b;
}

export function bagi(a, b) {
  if (b === 0) {
    throw new Error('Tidak bisa membagi dengan nol');
  }
  return a / b;
}

// Blok module.exports dihapus karena sudah tidak diperlukan