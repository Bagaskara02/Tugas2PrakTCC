const API_URL = 'https://be-tugas3-tcc-180-385639935267.us-central1.run.app/api/notes';

// DOM Elements
const notesContainer = document.getElementById('notes-container');
const noteForm = document.getElementById('note-form');
const inputId = document.getElementById('note-id');
const inputJudul = document.getElementById('judul');
const inputIsi = document.getElementById('isi');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');
const badgeCount = document.getElementById('note-count-badge');

// Format Tanggal
const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
};

// 1. READ ALL - Fetch Notes dari API
const fetchNotes = async () => {
    try {
        const response = await fetch(API_URL);
        const notes = await response.json();
        renderNotes(notes);
    } catch (error) {
        console.error('Error fetching notes:', error);
        notesContainer.innerHTML = `<p style="color:red; text-align:center;">Gagal mengambil data dari server. Pastikan backend berjalan di port 3000.</p>`;
    }
};

// Render Data ke HTML
const renderNotes = (notes) => {
    badgeCount.textContent = `${notes.length} NOTES`;

    if (notes.length === 0) {
        // Tampilan Empty State Sesuai Gambar
        notesContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-copy empty-state-icon"></i>
                <h3>Belum ada catatan</h3>
                <p>Mulailah hari ini dengan menuliskan ide brilianmu di panel sebelah kiri.</p>
            </div>
        `;
        return;
    }

    // Tampilan Grid jika ada catatan
    let html = '<div class="notes-grid">';
    notes.forEach(note => {
        html += `
            <div class="note-item">
                <div class="note-header">
                    <div class="note-title">${note.judul}</div>
                </div>
                <div class="note-date">${formatDate(note.tanggal_dibuat)}</div>
                <div class="note-body">${note.isi}</div>
                <div class="note-actions">
                    <button class="btn-action btn-edit" onclick="getNoteById(${note.id})"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn-action btn-delete" onclick="deleteNote(${note.id})"><i class="fas fa-trash"></i> Hapus</button>
                </div>
            </div>
        `;
    });
    html += '</div>';
    notesContainer.innerHTML = html;
};

// 2. READ BY ID - Ambil 1 catatan spesifik untuk di-edit
const getNoteById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const note = await response.json();
        
        // Isi form dengan data dari server
        inputId.value = note.id;
        inputJudul.value = note.judul;
        inputIsi.value = note.isi;
        
        // Ubah tampilan form ke mode Edit
        formTitle.innerHTML = '<i class="fas fa-edit icon-blue"></i> Edit Catatan';
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Update Catatan';
        cancelBtn.style.display = 'block';
    } catch (error) {
        console.error('Error fetching single note:', error);
    }
};

// 3. CREATE & UPDATE - Handle Submit Form
noteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const noteData = {
        judul: inputJudul.value,
        isi: inputIsi.value
    };

    const id = inputId.value;

    try {
        if (id) {
            // Jika ada ID -> Lakukan proses UPDATE (PUT)
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(noteData)
            });
        } else {
            // Jika tidak ada ID -> Lakukan proses CREATE (POST)
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(noteData)
            });
        }
        
        resetForm();
        fetchNotes(); // Refresh daftar catatan
    } catch (error) {
        console.error('Error saving note:', error);
    }
});

// 4. DELETE - Hapus Catatan
const deleteNote = async (id) => {
    if (confirm('Yakin ingin menghapus catatan ini?')) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            fetchNotes(); // Refresh daftar
        } catch (error) {
            console.error('Error deleting note:', error);
        }
    }
};

// Fungsi utilitas untuk mereset form ke mode Tambah
const resetForm = () => {
    inputId.value = '';
    inputJudul.value = '';
    inputIsi.value = '';
    formTitle.innerHTML = '<i class="fas fa-plus-circle icon-blue"></i> Buat Catatan';
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Simpan Catatan';
    cancelBtn.style.display = 'none';
};

// Handle tombol Batal Edit
cancelBtn.addEventListener('click', resetForm);

// Inisialisasi awal saat halaman dimuat
fetchNotes();
