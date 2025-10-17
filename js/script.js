const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const taskListBody = document.getElementById('task-list-body');
const deleteAllButton = document.getElementById('delete-all-button');
const filterButton = document.getElementById('filter-button');

// Array untuk menyimpan semua tugas 
let tasks = [];

// Fungsi untuk menyimpan data tugas ke Local Storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Fungsi untuk memuat data tugas dari Local Storage saat aplikasi dimuat
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}

// Fungsi untuk merender/menampilkan daftar tugas di tabel
function renderTasks(filterStatus = 'all') {
    // Kosongkan isi tabel saat ini
    taskListBody.innerHTML = '';

    // Tentukan tugas mana yang akan ditampilkan berdasarkan filter
    const filteredTasks = tasks.filter(task => {
        if (filterStatus === 'all') return true;
        if (filterStatus === 'completed') return task.completed;
        if (filterStatus === 'pending') return !task.completed;
    });

    if (filteredTasks.length === 0) {
        // Tampilkan pesan "No task found" jika tidak ada tugas yang sesuai
        taskListBody.innerHTML = `<tr><td colspan="4" class="no-task-found">No task found</td></tr>`;
        return;
    }

    // Loop melalui array tugas yang telah difilter dan buat elemen HTML
    filteredTasks.forEach((task, index) => {
        const row = document.createElement('tr');
        row.classList.add('task-row');
        
        // Tentukan kelas CSS untuk status selesai
        const taskClass = task.completed ? 'task-completed' : '';
        const statusText = task.completed ? 'Completed' : 'Pending';
        const statusClass = task.completed ? 'status-completed' : '';
        const completeBtnText = task.completed ? 'Uncomplete' : 'Complete';

        row.innerHTML = `
            <td class="${taskClass}">${task.name}</td>
            <td>${task.date}</td>
            <td class="${statusClass}">${statusText}</td>
            <td>
                <button class="action-btn complete-btn" onclick="toggleComplete(${task.id})">${completeBtnText}</button>
                <button class="action-btn delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </td>
        `;

        taskListBody.appendChild(row);
    });
}

// FUNGSI UTAMA FITUR APLIKASI

// Aksi: Menambahkan tugas baru
todoForm.addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    // Validasi Input Form: Pastikan input tidak kosong
    const taskName = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (!taskName || !taskDate) {
        alert('Please fill in both the task and the due date!');
        return;
    }

    // Buat objek tugas baru
    const newTask = {
        id: Date.now(), 
        name: taskName,
        date: taskDate,
        completed: false
    };

    // Tambahkan tugas ke array dan simpan
    tasks.push(newTask);
    saveTasks();
    
    // Tampilkan daftar tugas yang baru
    renderTasks();
    
    // Bersihkan input form
    taskInput.value = '';
    dateInput.value = '';
});


// Aksi: Mengubah status tugas (Complete/Uncomplete)
function toggleComplete(taskId) {
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    if (taskIndex !== -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed;
        saveTasks();
        renderTasks();
    }
}

// Aksi: Menghapus tugas individual
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    saveTasks();
    renderTasks();
}

// Aksi: Menghapus Semua Tugas
deleteAllButton.addEventListener('click', function() {
    if (confirm('Are you sure you want to delete ALL tasks?')) {
        tasks = []; 
        saveTasks();
        renderTasks();
    }
});

// Aksi: Filter Tugas
let currentFilter = 'all'; 

filterButton.addEventListener('click', function() {
    if (currentFilter === 'all') {
        currentFilter = 'pending';
        filterButton.textContent = 'FILTER (Pending)';
    } else if (currentFilter === 'pending') {
        currentFilter = 'completed';
        filterButton.textContent = 'FILTER (Completed)';
    } else {
        currentFilter = 'all';
        filterButton.textContent = 'FILTER (All)';
    }
    renderTasks(currentFilter);
});

document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    renderTasks();
});