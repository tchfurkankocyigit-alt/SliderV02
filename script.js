const data = [
    { title: "Alpine Escapes", desc: "Experience the serenity of the peaks.", img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e" },
    { title: "Reflective Waters", desc: "Discover the calm of glacial lakes.", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
    { title: "Deep Forest", desc: "Wander through ancient woodlands.", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e" },
    { title: "Alpine Escapes", desc: "Experience the serenity of the peaks.", img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e" },
    { title: "Mystic Peaks", desc: "Where the clouds touch the earth.", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
    { title: "Deep Forest", desc: "Wander through ancient woodlands.", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e" },
];

const fsTrack = document.querySelector('.full-screen-track');
const cardTrack = document.querySelector('.preview-track');
const indicatorContainer = document.getElementById('indicators');
const contentBox = document.querySelector('.content-box');

let currentIndex = 0;
let autoSlide;
let touchStartX = 0;
let touchEndX = 0;

function init() {
    data.forEach((item, i) => {
        const fsSlide = document.createElement('div');
        fsSlide.className = `fs-slide ${i === 0 ? 'active' : ''}`;
        fsSlide.innerHTML = `<img src="${item.img}?q=80&w=2070" alt="${item.title}">`;
        fsTrack.appendChild(fsSlide);

        const cardSlide = document.createElement('div');
        cardSlide.className = 'card-slide';
        cardSlide.innerHTML = `<img src="${item.img}?q=80&w=600" alt="${item.title}">`;
        cardTrack.appendChild(cardSlide);

        const dot = document.createElement('div');
        dot.className = `dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => { currentIndex = i; updateUI(); resetTimer(); });
        indicatorContainer.appendChild(dot);
    });
    updateUI();
    startAutoSlide();
}

function updateUI() {
    fsTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    cardTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

    document.querySelectorAll('.fs-slide').forEach((s, i) => s.classList.toggle('active', i === currentIndex));
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === currentIndex));

    const titleElement = document.getElementById('slide-title');
    titleElement.innerHTML = '';
    data[currentIndex].title.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.transitionDelay = `${0.03 * i}s`;
        titleElement.appendChild(span);
    });

    contentBox.classList.remove('animate');
    void contentBox.offsetWidth;
    contentBox.classList.add('animate');
    document.getElementById('slide-desc').innerText = data[currentIndex].desc;
}

function nextSlide() { currentIndex = (currentIndex + 1) % data.length; updateUI(); }
function prevSlide() { currentIndex = (currentIndex - 1 + data.length) % data.length; updateUI(); }
function startAutoSlide() { autoSlide = setInterval(nextSlide, 8000); }
function resetTimer() { clearInterval(autoSlide); startAutoSlide(); }

document.querySelector('.next').addEventListener('click', () => { nextSlide(); resetTimer(); });
document.querySelector('.prev').addEventListener('click', () => { prevSlide(); resetTimer(); });

document.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX);
document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;

    if (touchStartX - touchEndX > 50) { nextSlide(); resetTimer(); }
    if (touchEndX - touchStartX > 50) { prevSlide(); resetTimer(); }
});

init();