const slide = document.querySelector('.carousel-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const audioPlayer = document.getElementById('gameSound');

const detailTitle = document.getElementById('detailTitle');
const detailDesc = document.getElementById('detailDesc');

const originalCards = Array.from(document.querySelectorAll('.game-card'));
const totalOriginals = originalCards.length;

// Buat clone otomatis untuk loop mulus
const firstClone = originalCards[0].cloneNode(true);
const lastClone = originalCards[totalOriginals - 1].cloneNode(true);

firstClone.classList.add('clone');
lastClone.classList.add('clone');

slide.appendChild(firstClone);
slide.insertBefore(lastClone, originalCards[0]);

const allCards = document.querySelectorAll('.game-card');

let currentIndex = 1;
let startX = 0;
let isAnimating = false; // Kunci untuk mencegah scroll cepat kebablasan

slide.style.transform = `translateX(${-currentIndex * 100}%)`;

function showCard(index) {
  // Jika sedang berjalan animasinya, abaikan klik cepat berikutnya
  if (isAnimating) return;
  isAnimating = true;

  currentIndex = index;
  slide.style.transition = 'transform 0.4s ease-in-out';
  slide.style.transform = `translateX(${-currentIndex * 100}%)`;

  let realIndex = currentIndex - 1;
  if (realIndex < 0) realIndex = totalOriginals - 1;
  if (realIndex >= totalOriginals) realIndex = 0;

  const activeCard = originalCards[realIndex];

  if (detailTitle && activeCard.getAttribute('data-title')) {
    detailTitle.textContent = activeCard.getAttribute('data-title');
  }
  if (detailDesc && activeCard.getAttribute('data-desc')) {
    detailDesc.textContent = activeCard.getAttribute('data-desc');
  }

  const soundUrl = activeCard.getAttribute('data-audio');
  if (soundUrl && audioPlayer) {
    audioPlayer.src = soundUrl;
    audioPlayer.currentTime = 0;
    audioPlayer.play().catch(() => {});
  }
}

// Buka kunci isAnimating setiap kali animasi pergeseran selesai
slide.addEventListener('transitionend', () => {
  if (currentIndex === allCards.length - 1) {
    slide.style.transition = 'none';
    currentIndex = 1;
    slide.style.transform = `translateX(${-currentIndex * 100}%)`;
  }
  if (currentIndex === 0) {
    slide.style.transition = 'none';
    currentIndex = totalOriginals;
    slide.style.transform = `translateX(${-currentIndex * 100}%)`;
  }
  
  isAnimating = false; // Siap menerima input klik/swipe berikutnya
});

if (nextBtn) nextBtn.addEventListener('click', () => showCard(currentIndex + 1));
if (prevBtn) prevBtn.addEventListener('click', () => showCard(currentIndex - 1));

slide.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});

slide.addEventListener('touchend', (e) => {
  let endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) showCard(currentIndex + 1);
  else if (endX - startX > 50) showCard(currentIndex - 1);
});
