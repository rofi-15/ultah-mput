document.addEventListener('DOMContentLoaded', (event) => {
    const birthdaySong = document.getElementById('birthday-song');
    const playButton = document.getElementById('play-song-btn');
    const stopButton = document.getElementById('stop-song-btn');

    // === Bagian Galeri Foto Baru ===
    const photos = ['mput.jpg', 'mput2.jpg', 'mput3.jpg', 'mput4.jpg', 'mput5.jpg', 'mput6.jpg'];
    const gallery = document.querySelector('.photo-gallery');

    function createGallery() {
        photos.forEach(photoSrc => {
            const img = document.createElement('img');
            img.src = photoSrc;
            img.className = 'gallery-photo';
            gallery.appendChild(img);
        });
    }
    
    // Panggil fungsi untuk membuat galeri saat halaman dimuat
    createGallery();

    // === Bagian Tombol Play dan Stop Lagu ===
    playButton.addEventListener('click', () => {
        birthdaySong.play()
            .then(() => {
                playButton.style.display = 'none';
                stopButton.style.display = 'inline-block';
            })
            .catch(error => {
                console.error("Gagal memutar lagu:", error);
                alert("Gagal memutar lagu. Coba periksa izin audio browser Anda.");
            });
    });

    stopButton.addEventListener('click', () => {
        birthdaySong.pause();
        birthdaySong.currentTime = 0;
        playButton.style.display = 'inline-block';
        stopButton.style.display = 'none';
    });
});

// === KODE KONFETI JATUH ===
function createConfettiPiece() {
    let confettiContainer = document.querySelector('.confetti-container');
    
    // Jika wadah konfeti belum ada, buatlah
    if (!confettiContainer) {
        confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti-container';
        document.body.appendChild(confettiContainer);
    }
    
    const colors = ['#fce18a', '#ff9a9e', '#5edfff', '#a4f298', '#b584ff', '#ff8484'];
    
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.animationDuration = `${Math.random() * 3 + 2}s`;
    confetti.style.animationDelay = `${Math.random() * 2}s`;
    confettiContainer.appendChild(confetti);

    // Hapus potongan konfeti setelah animasinya selesai
    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

// Panggil fungsi konfeti agar berjalan otomatis
setInterval(createConfettiPiece, 100);

// === KODE KONFETI LETUSAN ===
function createConfettiBurst(fromSide = 'random') {
    const burstConfettiCount = 50;
    const colors = ['#fce18a', '#ff9a9e', '#5edfff', '#a4f298', '#b584ff', '#ff8484'];
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-burst-container';
    document.body.appendChild(confettiContainer);

    let startX;
    let directionMultiplier;
    if (fromSide === 'left') {
        startX = -10;
        directionMultiplier = 1;
    } else if (fromSide === 'right') {
        startX = 110;
        directionMultiplier = -1;
    } else {
        if (Math.random() < 0.5) {
            startX = -10;
            directionMultiplier = 1;
        } else {
            startX = 110;
            directionMultiplier = -1;
        }
    }

    for (let i = 0; i < burstConfettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-burst-piece';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = `${startX + (Math.random() * 5 * directionMultiplier)}vw`;
        confetti.style.top = `${Math.random() * 80 + 10}vh`;
        confetti.style.animation = `burst-confetti ${Math.random() * 1.5 + 1.5}s ease-out forwards`;
        confetti.style.animationDelay = `${Math.random() * 0.5}s`;
        confetti.style.setProperty('--burst-offset-x', `${Math.random() * 100 * directionMultiplier}px`);
        confetti.style.setProperty('--burst-offset-y', `${Math.random() * 100 - 50}px`);
        confetti.style.setProperty('--burst-rotate', `${Math.random() * 720 - 360}deg`);
        confettiContainer.appendChild(confetti);
    }
    setTimeout(() => { confettiContainer.remove(); }, 3000);
}

// Panggil fungsi letusan konfeti secara terpisah
setInterval(() => createConfettiBurst('random'), 7000);