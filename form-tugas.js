document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('task-form');
    const formTitle = document.getElementById('form-title');
    const submitButton = document.getElementById('submit-button');
    const pageTitle = document.querySelector('title');
    
    const judulInput = document.getElementById('judul');
    const matkulInput = document.getElementById('matkul');
    const deadlineInput = document.getElementById('deadline');
    const prioritasInput = document.getElementById('prioritas');

    const taskToEditString = localStorage.getItem('taskToEdit');
    const taskToEdit = JSON.parse(taskToEditString);

    if (taskToEdit) {
        // --- MODE EDIT ---
        formTitle.textContent = 'Edit Tugas';
        submitButton.textContent = 'Simpan Perubahan';
        pageTitle.textContent = 'Edit Tugas - Reminder Tugas';

        judulInput.value = taskToEdit.judul;
        matkulInput.value = taskToEdit.matkul;
        deadlineInput.value = taskToEdit.deadline;
        prioritasInput.value = taskToEdit.prioritas;

    } else {
        // --- MODE TAMBAH ---
        formTitle.textContent = 'Tambah Tugas';
        submitButton.textContent = 'Tambah';
        pageTitle.textContent = 'Tambah Tugas - Reminder Tugas';
    }

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // 1. Ambil daftar tugas yang sudah ada dari localStorage
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

        if (taskToEdit) {
            // --- Logika untuk Simpan Perubahan (Edit) ---
            const taskIndex = tasks.findIndex(task => task.id === taskToEdit.id);
            if (taskIndex > -1) {
                tasks[taskIndex] = {
                    ...taskToEdit, // Ambil id & status lama
                    judul: judulInput.value,
                    matkul: matkulInput.value,
                    deadline: deadlineInput.value,
                    prioritas: prioritasInput.value,
                };
            }
        } else {
            // --- Logika untuk Tambah Tugas Baru ---
            const newTask = {
                id: Date.now(), // Buat ID unik berdasarkan waktu
                status: false,  // Tugas baru pasti belum selesai
                judul: judulInput.value,
                matkul: matkulInput.value,
                deadline: deadlineInput.value,
                prioritas: prioritasInput.value,
            };
            tasks.push(newTask); // Tambahkan tugas baru ke dalam array
        }
        
        // 2. Simpan kembali array yang sudah diperbarui ke localStorage
        localStorage.setItem('tasks', JSON.stringify(tasks));

        // 3. Hapus data 'edit' dan kembali ke home
        localStorage.removeItem('taskToEdit');
        window.location.href = 'home.html';
    });
});