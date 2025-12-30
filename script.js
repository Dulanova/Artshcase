const cursor = document.querySelector('.cursor');
const cards = document.querySelectorAll('.art-card');

// Update posisi kursor kustom
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power2.out"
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

// 1. Animasi Reveal saat Load
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    tl.to(".reveal-text", {
        y: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "power4.out"
    })
    .to(".art-card", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "expo.out"
    }, "-=1"); // Mulai sedikit lebih awal sebelum teks selesai
});

// 2. Kontrol Scroll Mouse Wheel (Ubah Vertikal ke Horizontal)
const scrollContainer = document.querySelector('.scroll-wrapper');
scrollContainer.addEventListener("wheel", (evt) => {
    evt.preventDefault();
    scrollContainer.scrollLeft += evt.deltaY;
});