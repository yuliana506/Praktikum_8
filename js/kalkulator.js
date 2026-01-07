function hitung(operator){
    let bil1 = parseFloat(document.getElementById('bil1').value);
    let bil2 = parseFloat(document.getElementById('bil2').value);
    let hasil;

    // validasi
    if (isNaN(bil1) || isNaN(bil2)) {
        document.getElementById('hasil').value = "input tidak valid";
        return;
    }

    // logika aritmatika
    switch (operator) {
        case '+':
            hasil = bil1 + bil2;
            break;
        case '-':
            hasil = bil1 - bil2;
            break;
        case '*':
            hasil = bil1 * bil2;
            break;
        case '/':
            if(bil2 == 0){
                hasil ="Error: Pembagian dengan nol";
            }else {
                hasil = bil1 / bil2;
            }
            break;
        default:
            hasil = "Operator Tidak dikenal"
    }
    // Tampilan hasil
    document.getElementById('hasil').value = hasil;
}