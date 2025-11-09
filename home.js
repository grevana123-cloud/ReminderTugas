document.addEventListener('DOMContentLoaded', function() {
    function getTasks() {
        let tasks = JSON.parse(localStorage.getItem('tasks'));
        if (!tasks) {
            tasks = [
                { id: 1, status: true, judul: 'Makalah SI', matkul: 'Sistem Informasi', deadline: '2026-09-01', prioritas: 'Tinggi' },
                { id: 2, status: false, judul: 'Integral', matkul: 'Kalkulus', deadline: '2026-08-30', prioritas: 'Sedang' },
                { id: 3, status: false, judul: 'Laporan PKL', matkul: 'Manajemen', deadline: '2026-07-20', prioritas: 'Rendah' },
                { id: 4, status: true, judul: 'Desain UI/UX', matkul: 'Interaksi Manusia & Komputer', deadline: '2026-10-15', prioritas: 'Tinggi' }
            ];
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
        return tasks;
    }

    let tasks = getTasks();

    const taskTableBody = document.getElementById('task-table-body');
    const addTaskButtonToolbar = document.querySelector('.action-btn.add-btn');
    const addTaskButtonSidebar = document.querySelector('.sidebar-nav a[href="form-tugas.html"]');
    const searchInput = document.getElementById('search-input');
    const filterRadios = document.querySelectorAll('input[name="filter"]');
    
    // === TAMBAHAN BARU ===
    const notificationIcon = document.querySelector('.notification-icon');

    // --- Fungsi Simulasi Notifikasi ---
    function checkNotifications() {
        // Simulasi: Anggap saja selalu ada 1 notifikasi baru
        const hasUnreadNotifications = true; 

        if (hasUnreadNotifications) {
            notificationIcon.classList.add('has-notification');
        } else {
            notificationIcon.classList.remove('has-notification');
        }
    }

    function renderTasks() {
        const currentFilter = document.querySelector('input[name="filter"]:checked').value;
        const searchTerm = searchInput.value.toLowerCase();

        let filteredTasks = tasks.filter(task => {
            if (currentFilter === 'selesai') return task.status === true;
            if (currentFilter === 'belum') return task.status === false;
            return true;
        });

        if (searchTerm) {
            filteredTasks = filteredTasks.filter(task => 
                task.judul.toLowerCase().includes(searchTerm) ||
                task.matkul.toLowerCase().includes(searchTerm)
            );
        }

        filteredTasks.sort((a, b) => a.status - b.status);

        taskTableBody.innerHTML = '';
        if (!filteredTasks.length) {
            taskTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Tugas tidak ditemukan.</td></tr>';
            return;
        }

        let completedHeaderAdded = false;
        filteredTasks.forEach(task => {
            if (task.status && !completedHeaderAdded) {
                const headerRow = `<tr class="completed-header"><td colspan="5">SELESAI</td></tr>`;
                taskTableBody.innerHTML += headerRow;
                completedHeaderAdded = true;
            }
            
            const rowClass = task.status ? 'class="task-completed"' : '';
            
            const row = `
                <tr ${rowClass}>
                    <td><input type="checkbox" data-id="${task.id}" class="task-status" ${task.status ? 'checked' : ''}></td>
                    <td>${task.judul}</td>
                    <td>${task.matkul}</td>
                    <td>${new Date(task.deadline).toLocaleDateString('id-ID')}</td>
                    <td class="action-buttons">
                        <button class="edit-btn" data-id="${task.id}">Edit</button>
                        <button class="delete-btn" data-id="${task.id}">Hapus</button>
                    </td>
                </tr>
            `;
            taskTableBody.innerHTML += row;
        });
    }

    function goToAddPage() {
        localStorage.removeItem('taskToEdit');
        window.location.href = 'form-tugas.html';
    }

    addTaskButtonToolbar.addEventListener('click', goToAddPage);
    addTaskButtonSidebar.addEventListener('click', function(e) {
        e.preventDefault();
        goToAddPage();
    });
    
    taskTableBody.addEventListener('click', function(event) {
        const target = event.target;
        
        if (target.classList.contains('edit-btn')) {
            const taskId = Number(target.getAttribute('data-id'));
            const taskToEdit = tasks.find(task => task.id === taskId);
            localStorage.setItem('taskToEdit', JSON.stringify(taskToEdit));
            window.location.href = 'form-tugas.html';
        }
        
        if (target.classList.contains('delete-btn')) {
            if (confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
                const taskId = Number(target.getAttribute('data-id'));
                tasks = tasks.filter(task => task.id !== taskId);
                localStorage.setItem('tasks', JSON.stringify(tasks));
                renderTasks();
            }
        }

        if (target.classList.contains('task-status')) {
            const taskId = Number(target.getAttribute('data-id'));
            const taskIndex = tasks.findIndex(task => task.id === taskId);
            if (taskIndex > -1) {
                tasks[taskIndex].status = target.checked;
                localStorage.setItem('tasks', JSON.stringify(tasks));
                renderTasks();
            }
        }
    });

    searchInput.addEventListener('input', renderTasks);
    filterRadios.forEach(radio => radio.addEventListener('change', renderTasks));

    // Panggil semua fungsi saat halaman dimuat
    renderTasks();
    checkNotifications(); // <-- PANGGIL FUNGSI NOTIFIKASI
});