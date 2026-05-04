// ==============================
// 🎬 HOVER PLAY VIDEO (NETFLIX STYLE)
// ==============================
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  const video = card.querySelector('video');

  if (video) {
    card.addEventListener('mouseenter', () => {
      video.currentTime = 0;
      video.play().catch(() => {});
    });

    card.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
  }
});


// ==============================
// ▶️ POPUP VIDEO PLAYER
// ==============================
const popup = document.getElementById('popup');
const popupVideo = document.getElementById('popupVideo');
const closeBtn = document.getElementById('closeBtn');

document.querySelectorAll('.play-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();

    const card = btn.closest('.card');
    const video = card.querySelector('video source');

    if (video) {
      popupVideo.src = video.src;
      popup.classList.add('show');
      popupVideo.play();
    }
  });
});

// CLOSE POPUP
closeBtn.onclick = () => {
  popup.classList.remove('show');
  popupVideo.pause();
  popupVideo.src = "";
};

popup.onclick = (e) => {
  if (e.target === popup) {
    popup.classList.remove('show');
    popupVideo.pause();
    popupVideo.src = "";
  }
};


// ==============================
// 🔍 SEARCH FILTER
// ==============================
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('keyup', () => {
  const value = searchInput.value.toLowerCase();

  cards.forEach(card => {
    const title = card.getAttribute('data-title');

    if (title.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});


// ==============================
// ⬅️➡️ SCROLL BUTTON
// ==============================
const movieRow = document.getElementById('movieRow');
const scrollLeft = document.getElementById('scrollLeft');
const scrollRight = document.getElementById('scrollRight');

scrollLeft.addEventListener('click', () => {
  movieRow.scrollBy({ left: -500, behavior: 'smooth' });
});

scrollRight.addEventListener('click', () => {
  movieRow.scrollBy({ left: 500, behavior: 'smooth' });
});


// ==============================
// 🖱️ DRAG SCROLL (BIAR KAYAK NETFLIX)
// ==============================
let isDown = false;
let startX;
let scrollLeftPos;

movieRow.addEventListener('mousedown', (e) => {
  isDown = true;
  startX = e.pageX - movieRow.offsetLeft;
  scrollLeftPos = movieRow.scrollLeft;
});

movieRow.addEventListener('mouseleave', () => {
  isDown = false;
});

movieRow.addEventListener('mouseup', () => {
  isDown = false;
});

movieRow.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();

  const x = e.pageX - movieRow.offsetLeft;
  const walk = (x - startX) * 2;
  movieRow.scrollLeft = scrollLeftPos - walk;
});