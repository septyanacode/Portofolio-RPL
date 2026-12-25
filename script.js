// Ambil elemen tombol dan body
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Cek apakah pengguna sebelumnya sudah memilih Mode Gelap
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggleBtn.textContent = 'Mode Terang';
}

// Event listener saat tombol diklik
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    // Ubah teks tombol dan simpan preferensi ke localStorage
    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = 'Mode Terang';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggleBtn.textContent = 'Mode Gelap';
        localStorage.setItem('theme', 'light');
    }
});

// Fitur tambahan: Efek sapaan dinamis di konsol browser (bagus untuk nilai tambah RPL)
console.log("Halo! Selamat datang di website portofolio saya.");
