// Import fungsi-fungsi yang dibutuhkan dari Vitest
import { describe, it, expect } from 'vitest';

// Import fungsi-fungsi kalkulator yang akan diuji
import { tambah, kurang, kali, bagi } from './calculator.js';

// 'describe' digunakan untuk mengelompokkan tes-tes yang berhubungan
describe('Kalkulator Sederhana', () => {

  // 'it' mendefinisikan sebuah kasus uji (test case) spesifik
  it('Harus bisa menambahkan dua angka dengan benar', () => {
    // 'expect' adalah pernyataan (assertion) yang memverifikasi hasil
    expect(tambah(5, 2)).toBe(7);
    expect(tambah(-1, 1)).toBe(0);
  });

  it('Harus bisa mengurangkan dua angka dengan benar', () => {
    expect(kurang(10, 4)).toBe(6);
    expect(kurang(5, 10)).toBe(-5);
  });

  it('Harus bisa mengalikan dua angka dengan benar', () => {
    expect(kali(3, 4)).toBe(12);
    expect(kali(7, 0)).toBe(0);
  });

  it('Harus bisa membagi dua angka dengan benar', () => {
    expect(bagi(10, 2)).toBe(5);
    expect(bagi(9, 3)).toBe(3);
  });

  it('Harus melempar error ketika membagi dengan nol', () => {
    // Kita menguji bahwa fungsi ini akan "melempar" error
    // dengan pesan yang spesifik.
    expect(() => bagi(10, 0)).toThrow('Tidak bisa membagi dengan nol');
  });

});