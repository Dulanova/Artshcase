const cursor = document.querySelector('.cursor');
const cards = document.querySelectorAll('.art-card');

// Update posisi kursor kustom
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Efek Parallax Galeri
    const xAxis = (window.innerWidth / 2 - e.clientX) / 25;
    const yAxis = (window.innerHeight / 2 - e.clientY) / 25;

    cards.forEach(card => {
        const speed = card.getAttribute('data-speed');
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;

        card.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
});

// Animasi Scale Kursor saat Hover
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(4)';
        cursor.style.background = 'rgba(255,255,255,0.1)';
    });
    card.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'transparent';
    });
});