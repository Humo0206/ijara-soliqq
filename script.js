function generatePDF() {
    // 1. Formadagi qiymatlarni olish
    const regNo = document.getElementById('regNumber').value || "891130";
    const name = document.getElementById('fullName').value || "Noma'lum";
    const addr = document.getElementById('address').value || "Kiritilmagan";
    const price = document.getElementById('price').value || "0";

    // 2. Guvohnoma ichidagi matnlarni o'zgartirish
    document.getElementById('pdf-reg-no').innerText = regNo;
    document.getElementById('pdf-name').innerText = name;
    document.getElementById('pdf-address').innerText = addr;
    document.getElementById('pdf-price').innerText = price + " so'm";

    // 3. QR Kodni yangilash
    document.getElementById('qrcode').innerHTML = ""; // Esksini o'chirish
    new QRCode(document.getElementById("qrcode"), {
        text: https://ijara.soliq.uz/check/${regNo},
        width: 128,
        height: 128
    });

    // 4. PDF yaratish (Kichik kechikish bilan - QR kod yuklanishi uchun)
    const element = document.getElementById('certificate');
    setTimeout(() => {
        html2pdf().from(element).set({
            margin: 0,
            filename: Guvohnoma_${regNo}.pdf,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        }).save();
    }, 500);
}
