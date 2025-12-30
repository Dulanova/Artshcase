const cursor = document.querySelector('.cursor');
// Ambil kedua jenis kartu agar animasi hover bekerja di semuanya
const allCards = document.querySelectorAll('.art-card, .art-card2');

// 1. Gerakan Kursor yang Halus (Hanya gunakan GSAP)
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
        ease: "power2.out"
    });
    
    // 2. Parallax Effect untuk kartu di section "Digital Renaissance"
    const cards = document.querySelectorAll('.art-card');
    cards.forEach(card => {
        const speed = card.getAttribute('data-speed');
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        card.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
});

// 3. Animasi Hover Kursor
allCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(cursor, { scale: 4, backgroundColor: "rgba(255,255,255,0.1)", duration: 0.3 });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(cursor, { scale: 1, backgroundColor: "transparent", duration: 0.3 });
    });
});

// 4. Animasi Reveal saat Load
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    // Pastikan posisi awal teks ada di bawah sebelum di-reveal
    gsap.set(".reveal-text", { y: 100 });

    tl.to(".reveal-text", {
        y: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "power4.out"
    })
    .to(".art-card2", { // Animasi kartu horizontal dulu
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "expo.out"
    }, "-=1");
});

// 5. Scroll Horizontal
const scrollContainer = document.querySelector('.scroll-wrapper');
scrollContainer.addEventListener("wheel", (evt) => {
    evt.preventDefault();
    scrollContainer.scrollLeft += evt.deltaY;
});