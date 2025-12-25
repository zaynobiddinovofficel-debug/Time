
// Worker yaratish
const worker = new Worker("./js/worker.js");

// Elementlarni olish
const titleEl = document.getElementById('title');
const resultEl = document.getElementById('result');
const playBtn = document.getElementById('playBtn');

// Tugma bosilganda
playBtn.addEventListener('click', function() {
    playBtn.disabled = true;
    resultEl.innerHTML = "Loading...";
    worker.postMessage("play");
});

// Worker dan javob kelganda
worker.onmessage = (evt) => {
    resultEl.innerHTML = "Natija: " + evt.data.toFixed(2);
    playBtn.disabled = false;
}

// Worker xatosi
worker.onerror = (err) => {
    console.error("Worker xatosi:", err);
    resultEl.innerHTML = "Xatolik yuz berdi";
    playBtn.disabled = false;
}

// Soatni yangilash
function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    
    titleEl.innerHTML = `${h}:${m}:${s}`;
}

// Darhol soatni ko'rsatish
updateClock();

// Har soniyada yangilash
setInterval(updateClock, 1000);