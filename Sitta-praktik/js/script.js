// --- 1. Fungsi Login ---
function prosesLogin(event) {
    event.preventDefault(); // Mencegah reload halaman

    const emailInput = document.getElementById('email').value;
    const passwordInput = document.getElementById('password').value;

    // Mengecek apakah kredensial cocok dengan dataPengguna di data.js
    let isValid = false;
    for (let i = 0; i < dataPengguna.length; i++) {
        if (dataPengguna[i].email === emailInput && dataPengguna[i].password === passwordInput) {
            isValid = true;
            break;
        }
    }

    if (isValid) {
        window.location.href = "dashboard.html"; // Berhasil, arahkan ke dashboard
    } else {
        alert("Email/Password yang anda masukkan salah"); // Feedback error popup
    }
}

// --- 2. Fungsi Modal (Lupa Password & Daftar) ---
function bukaModal(idModal) {
    document.getElementById(idModal).style.display = "block";
}

function tutupModal(idModal) {
    document.getElementById(idModal).style.display = "none";
}

// --- 3. Fungsi Dashboard (Greeting) ---
function setGreeting() {
    const greetingElement = document.getElementById('greeting-text');
    if (greetingElement) {
        const jam = new Date().getHours();
        let sapaan = "Selamat Malam";

        if (jam >= 4 && jam < 11) {
            sapaan = "Selamat Pagi";
        } else if (jam >= 11 && jam < 15) {
            sapaan = "Selamat Siang";
        } else if (jam >= 15 && jam < 18) {
            sapaan = "Selamat Sore";
        }

        greetingElement.innerText = sapaan;
    }
}

// --- 4. Fungsi Tracking Pengiriman ---
function cariTracking(event) {
    event.preventDefault();
    const resiInput = document.getElementById('no_do').value;
    const hasilContainer = document.getElementById('hasil-tracking');
    hasilContainer.innerHTML = ''; // Bersihkan hasil sebelumnya

    const data = dataTracking[resiInput];

    if (data) {
        // Render Hasil Info Resi
        let htmlInfo = `
            <div class="card" style="background:#2980b9; color:white;">
                <h3>${data.nama}</h3>
                <p>DO: ${data.nomorDO}</p>
                <p>Status: <strong>${data.status}</strong> | Ekspedisi: ${data.ekspedisi}</p>
                <p>Tanggal Kirim: ${data.tanggalKirim} | Total: ${data.total}</p>
            </div>
            <h3>Perjalanan Paket</h3>
            <div class="timeline">
        `;

        // Render Timeline Perjalanan
        data.perjalanan.forEach(item => {
            htmlInfo += `
                <div class="timeline-item">
                    <div class="timeline-date">${item.waktu}</div>
                    <div>${item.keterangan}</div>
                </div>
            `;
        });
        htmlInfo += `</div>`;
        hasilContainer.innerHTML = htmlInfo;
    } else {
        hasilContainer.innerHTML = '<p style="color:red; text-align:center;">Nomor DO tidak ditemukan.</p>';
    }
}

// --- 5. Fungsi Stok Bahan Ajar ---
function renderStok() {
    const stokContainer = document.getElementById('stok-container');
    if (!stokContainer) return;

    stokContainer.innerHTML = ''; // Bersihkan kontainer

    dataBahanAjar.forEach(item => {
        stokContainer.innerHTML += `
            <div class="stok-card">
                <div class="stok-detail"><span>Kode Lokasi:</span> <strong>${item.kodeLokasi}</strong></div>
                <div class="stok-detail"><span>Kode Barang:</span> <strong>${item.kodeBarang}</strong></div>
                <div class="stok-detail"><span>Nama Barang:</span> <strong>${item.namaBarang}</strong></div>
                <div class="stok-detail"><span>Jenis Barang:</span> <strong>${item.jenisBarang}</strong></div>
                <div class="stok-detail"><span>Edisi:</span> <strong>${item.edisi}</strong></div>
                <div class="stok-detail"><span>Stok:</span> <strong>${item.stok}</strong></div>
            </div>
        `;
    });
}

function tambahStokBaru(event) {
    event.preventDefault();

    // Mengambil nilai dari form
    const newItem = {
        kodeLokasi: document.getElementById('input-kodelokasi').value,
        kodeBarang: document.getElementById('input-kodebarang').value,
        namaBarang: document.getElementById('input-namabarang').value,
        jenisBarang: document.getElementById('input-jenis').value,
        edisi: document.getElementById('input-edisi').value,
        stok: parseInt(document.getElementById('input-stok').value)
    };

    // Menambahkan ke array dan me-render ulang DOM
    dataBahanAjar.push(newItem);
    renderStok();

    // Reset Form
    document.getElementById('form-tambah-stok').reset();
    alert("Baris stok baru berhasil ditambahkan!");
}

// Inisialisasi otomatis ketika halaman dimuat
window.onload = () => {
    setGreeting();
    renderStok();
};