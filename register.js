// Menunggu seluruh elemen halaman dimuat terlebih dahulu
document.addEventListener('DOMContentLoaded', function() {

    // --- Bagian 1: Logika untuk Form Register ---
    const formRegister = document.getElementById('form-register-id');
    
    formRegister.addEventListener('submit', function(event) {
        event.preventDefault(); // Mencegah halaman refresh

        const namaLengkap = document.getElementById('nama-lengkap').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const konfirmasiPassword = document.getElementById('konfirmasi-password').value;
        
        // Validasi sederhana: cek jika password cocok
        if (password !== konfirmasiPassword) {
            alert("Password dan Konfirmasi Password tidak cocok!");
            return; // Hentikan eksekusi
        }
        
        alert(
            "Tombol Daftar berfungsi!\n\n" +
            "Nama: " + namaLengkap + "\n" +
            "Email: " + email + "\n" +
            "Password: " + password
        );
        // Di sini nanti kode untuk mengirim data ke server
    });

    // --- Bagian 2: Logika untuk Hide/Unhide di KEDUA kolom Password ---
    const toggleButtons = document.querySelectorAll('.toggle-password');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Cari elemen input yang merupakan saudara sebelumnya dari ikon ini
            const passwordInput = this.previousElementSibling;
            
            // Cek tipe input saat ini
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Ganti ikon mata (dari terbuka ke tertutup atau sebaliknya)
            this.classList.toggle('fa-eye-slash');
        });
    });

});