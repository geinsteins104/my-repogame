// Mengambil elemen dari HTML
const video = document.getElementById('myVideo');
const playBtn = document.getElementById('playBtn');
const muteBtn = document.getElementById('muteBtn');

// Fungsi untuk Tombol Play / Pause
playBtn.addEventListener('click', function() {
    if (video.paused) {
        video.play();
        playBtn.innerText = 'Pause';
    } else {
        video.pause();
        playBtn.innerText = 'Play';
    }
});

// Fungsi untuk Tombol Mute / Unmute
muteBtn.addEventListener('click', function() {
    if (video.muted) {
        video.muted = false;
        muteBtn.innerText = 'Mute';
    } else {
        video.muted = true;
        muteBtn.innerText = 'Unmute';
    }
});
