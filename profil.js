document.addEventListener('DOMContentLoaded', function() {
    
    // --- Ambil data pengguna dari localStorage, atau buat data baru jika tidak ada ---
    function getUser() {
        let user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user) {
            // Jika tidak ada user, buat data awal dengan avatar default
            user = {
                name: 'Fellas Aprianti',
                email: 'Fellas@gmail.com',
                university: 'Universitas ABC',
                // Avatar default ini akan diganti nanti
                avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=FellasAprianti' 
            };
            localStorage.setItem('currentUser', JSON.stringify(user));
        }
        return user;
    }
    let currentUser = getUser();

    // --- Elemen Mode Lihat ---
    const viewMode = document.getElementById('view-mode');
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    const profileUniversity = document.getElementById('profile-university');
    const profileAvatar = document.getElementById('profile-avatar');

    // --- Elemen Mode Edit ---
    const editMode = document.getElementById('edit-mode');
    const editName = document.getElementById('edit-name');
    const editEmail = document.getElementById('edit-email');
    const editUniversity = document.getElementById('edit-university');

    // --- Tombol ---
    const editBtn = document.getElementById('edit-btn');
    const profileOptions = document.querySelector('.profile-options');
    const editActions = document.getElementById('edit-actions');
    const saveBtn = document.getElementById('save-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const logoutButtons = document.querySelectorAll('#logout-btn, #logout-btn-sidebar');
    const themeSelect = document.getElementById('theme-select');
    const body = document.body;

    // --- Fungsi ---

    // Fungsi untuk menghasilkan URL avatar acak dari DiceBear
    function generateRandomAvatarUrl(seed) {
        // Menggunakan gaya "initials" dari DiceBear
        // Seed bisa berupa nama, email, atau ID unik lainnya
        return `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(seed)}`;
    }

    // Memuat data pengguna ke elemen HTML
    function loadUserData() {
        // Mode Lihat
        profileName.textContent = currentUser.name;
        profileEmail.textContent = currentUser.email;
        profileUniversity.textContent = currentUser.university;
        
        // --- Gunakan avatar yang dihasilkan dari nama pengguna ---
        profileAvatar.src = generateRandomAvatarUrl(currentUser.name);

        // Mode Edit
        editName.value = currentUser.name;
        editEmail.value = currentUser.email;
        editUniversity.value = currentUser.university;
    }

    // Mengubah tampilan ke Mode Edit
    function enterEditMode() {
        viewMode.classList.add('hidden');
        profileOptions.classList.add('hidden');
        editMode.classList.remove('hidden');
        editActions.classList.remove('hidden');
    }

    // Mengubah tampilan kembali ke Mode Lihat
    function exitEditMode() {
        editMode.classList.add('hidden');
        editActions.classList.add('hidden');
        viewMode.classList.remove('hidden');
        profileOptions.classList.remove('hidden');
    }

    // Menerapkan tema
    function applyTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-theme');
        } else {
            body.classList.remove('dark-theme');
        }
    }
    
    // --- Logika Utama Saat Halaman Dibuka ---
    loadUserData();
    const savedTheme = localStorage.getItem('appTheme') || 'light';
    themeSelect.value = savedTheme;
    applyTheme(savedTheme);

    // --- Event Listeners ---

    // Tombol Edit Profil diklik
    editBtn.addEventListener('click', enterEditMode);

    // Tombol Batal diklik
    cancelBtn.addEventListener('click', exitEditMode);

    // Tombol Simpan diklik
    saveBtn.addEventListener('click', function() {
        // 1. Perbarui objek currentUser dengan data dari input
        currentUser.name = editName.value;
        currentUser.email = editEmail.value;
        currentUser.university = editUniversity.value;
        
        // 2. Simpan objek yang sudah diperbarui ke localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        // 3. Muat ulang data ke tampilan (ini akan memperbarui avatar juga)
        loadUserData();

        // 4. Kembali ke Mode Lihat
        exitEditMode();
    });
    
    // Dropdown tema diganti
    themeSelect.addEventListener('change', function() {
        const selectedTheme = themeSelect.value;
        localStorage.setItem('appTheme', selectedTheme);
        applyTheme(selectedTheme);
    });

    // Tombol logout diklik
    logoutButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (confirm('Apakah Anda yakin ingin logout?')) {
                localStorage.clear();
                window.location.href = 'login.html';
            }
        });
    });
});