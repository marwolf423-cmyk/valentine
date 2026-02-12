const correctPassword = "Esther";
let currentPage = 1;
const totalPages = 11;

document.addEventListener("DOMContentLoaded", function() {
    create3DHearts();
});

function checkPassword() {
    const input = document.getElementById('password-input').value.trim();
    if (input === correctPassword) {
        document.getElementById('loading-anim').classList.remove('hidden');
        document.getElementById('bg-music').volume = 0.5;
        document.getElementById('bg-music').play().catch(e => console.log("Audio needs touch"));
        
        // 3D transition out
        const card = document.querySelector('.login-box');
        card.style.transform = "rotateX(90deg)"; // Flip effect
        card.style.opacity = "0";

        setTimeout(() => {
            document.getElementById('login-overlay').style.display = 'none';
            document.getElementById('notebook-container').classList.remove('hidden');
        }, 800);
    } else {
        document.getElementById('error-message').style.display = 'block';
    }
}

function openBook() {
    const cover = document.getElementById('cover-page');
    cover.style.transform = "rotateY(-180deg) scale(1.1)"; // 3D Open
    cover.style.opacity = "0";
    
    setTimeout(() => {
        cover.style.display = "none";
        document.getElementById('opened-book').classList.remove('hidden');
        document.getElementById('page-1').classList.add('active');
    }, 600);
}

function handleBookTap(event) {
    const book = event.currentTarget;
    const x = event.clientX - book.getBoundingClientRect().left;
    if (x > book.offsetWidth / 2) changePage(1);
    else changePage(-1);
}

function changePage(direction) {
    const next = currentPage + direction;
    if (next < 1 || next > totalPages) return;

    document.getElementById(`page-${currentPage}`).classList.remove("active");
    currentPage = next;
    document.getElementById(`page-${currentPage}`).classList.add("active");
}

function create3DHearts() {
    const container = document.getElementById('hearts-bg');
    const colors = ['#d90429', '#ef233c', '#ff8fa3'];
    for (let i = 0; i < 25; i++) {
        let h = document.createElement('div');
        h.classList.add('floating-heart');
        h.innerHTML = '❤';
        h.style.color = colors[Math.floor(Math.random() * colors.length)];
        h.style.left = Math.random() * 100 + 'vw';
        h.style.animationDuration = (Math.random() * 5 + 10) + 's';
        h.style.textShadow = "2px 2px 5px rgba(0,0,0,0.2)"; // 3D shadow for hearts
        container.appendChild(h);
    }
}