function KonversiNilai() {
    // nilai dari input dan konversi le bil bulat
    let nilai = parseInt(document.getElementById('nilaiAngka').value);
    let nilaiHuruf = " ";

    // validasi input
    if (isNaN(nilai) || nilai < 0 || nilai > 100) {
        nilaiHuruf = " Masukkan nilai antara 0 sampai 100";
    }else {
        // Structur if else untuk konversi 
        if (nilai >= 81 && nilai <= 100) {
            nilaiHuruf = "A";
        } else if (nilai >= 71 && nilai <= 80) {
            nilaiHuruf = "AB";
        } else if (nilai >= 66 && nilai <= 70) {
            nilaiHuruf = "B";
        } else if (nilai >= 61 && nilai <= 65) {
            nilaiHuruf = "BC";
        } else if (nilai >= 56 && nilai <= 60) {
            nilaiHuruf = "C";
        } else if (nilai >= 41 && nilai <= 55) {
            nilaiHuruf = "D";
        } else {
            // ini mencakup nilai 0 sampai 40
            nilaiHuruf = "E";
        }
        
        // Tampilkan HASIL
        document.getElementById('hasil').innerHTML = "Nilai Huruf Anda: *" + nilaiHuruf + "*";

    }
}