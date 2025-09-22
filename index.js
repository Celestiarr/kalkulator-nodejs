import * as kalkulator from './calculator.js';

const angka1 = 15;
const angka2 = 3;

console.log(`Hasil Penjumlahan ${angka1} + ${angka2} = ${kalkulator.tambah(angka1, angka2)}`);
console.log(`Hasil Pengurangan ${angka1} - ${angka2} = ${kalkulator.kurang(angka1, angka2)}`);
console.log(`Hasil Perkalian ${angka1} * ${angka2} = ${kalkulator.kali(angka1, angka2)}`);
console.log(`Hasil Pembagian ${angka1} / ${angka2} = ${kalkulator.bagi(angka1, angka2)}`);

// Contoh penanganan error
try {
  console.log('Mencoba membagi dengan nol...');
  kalkulator.bagi(5, 0);
} catch (error) {
  console.error(`Terjadi error: ${error.message}`);
}