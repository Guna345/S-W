document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Fade-Up Animations
    const fadeElements = document.querySelectorAll('.fade-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => fadeObserver.observe(el));

    // 2. Parallax effect for ambient glow
    const glow1 = document.querySelector('.glow-1');
    const glow2 = document.querySelector('.glow-2');

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        glow1.style.transform = `translate(${x * 50}px, ${y * 50}px)`;
        glow2.style.transform = `translate(${x * -50}px, ${y * -50}px)`;
    });

    // 3. Testimonial Slider Controls (Visual interactiveness only since it's a fixed grid for now)
    const prevBtn = document.querySelector('.control-btn[aria-label="Previous"]');
    const nextBtn = document.querySelector('.control-btn[aria-label="Next"]');
    const testimonialGrid = document.querySelector('.testimonials-section .grid');

    if (prevBtn && nextBtn && testimonialGrid) {
        prevBtn.addEventListener('click', () => {
            testimonialGrid.scrollTo({
                left: testimonialGrid.scrollLeft - 300,
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', () => {
            testimonialGrid.scrollTo({
                left: testimonialGrid.scrollLeft + 300,
                behavior: 'smooth'
            });
        });
    }
});
