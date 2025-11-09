// Menunggu seluruh elemen halaman dimuat terlebih dahulu
document.addEventListener('DOMContentLoaded', function() {
    
    // --- Bagian 1: Logika untuk Form Login ---
    const formLogin = document.getElementById('form-login-id');
    
    // Ganti blok lama Anda dengan yang ini
    formLogin.addEventListener('submit', function(event) {
        event.preventDefault(); // Mencegah halaman refresh

        // Anggap login selalu berhasil untuk simulasi
        alert("Login Berhasil! Mengarahkan ke Dashboard...");

        // INI PERINTAH UNTUK PINDAH KE HALAMAN HOME
        window.location.href = 'home.html';
    });


    // --- Bagian 2: Logika untuk Hide/Unhide Password ---
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('password');

    togglePassword.addEventListener('click', function () {
        // Cek tipe input saat ini
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Ganti ikon mata (dari terbuka ke tertutup atau sebaliknya)
        this.classList.toggle('fa-eye-slash');
    });

});