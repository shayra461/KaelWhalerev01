document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Lightbox Functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    window.openLightbox = (index) => {
        if (lightbox && galleryItems[index]) {
            lightbox.style.display = 'flex';
            lightboxImg.src = galleryItems[index].src;
        }
    };

    window.closeLightbox = () => {
        if (lightbox) {
            lightbox.style.display = 'none';
        }
    };

    // Close lightbox on outside click
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Video Autoplay on Scroll
    const video = document.getElementById('promo-video');
    const videoWrapper = document.querySelector('.video-wrapper');

    if (video) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    video.play().catch(error => {
                        console.log("Autoplay prevented by browser policy", error);
                    });
                    videoWrapper.classList.add('playing');
                } else {
                    video.pause();
                    videoWrapper.classList.remove('playing');
                }
            });
        }, { threshold: 0.5 });

        observer.observe(video);
    }

    // Hero Auto Slider
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds

    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, slideInterval);
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // Floating Bubbles Generation
    const bubblesContainer = document.querySelector('.bubbles-container');
    if (bubblesContainer) {
        for (let i = 0; i < 15; i++) {
            const bubble = document.createElement('div');
            bubble.classList.add('bubble');

            // Randomize size and position
            const size = Math.random() * 40 + 10 + 'px';
            bubble.style.width = size;
            bubble.style.height = size;
            bubble.style.left = Math.random() * 100 + '%';

            // Randomize burst animation
            const animations = ['rise-burst-low', 'rise-burst-medium', 'rise-burst-high'];
            const randomAnimation = animations[Math.floor(Math.random() * animations.length)];

            bubble.style.animationName = randomAnimation;
            bubble.style.animationDuration = Math.random() * 5 + 5 + 's';
            bubble.style.animationDelay = Math.random() * 5 + 's';
            bubble.style.animationTimingFunction = 'ease-in';
            bubble.style.animationIterationCount = 'infinite';

            bubblesContainer.appendChild(bubble);
        }
    }


    // Fun Hero Typography
    const heroHeading = document.querySelector('.hero-text h1');
    if (heroHeading) {
        const text = heroHeading.textContent;
        heroHeading.innerHTML = '';

        // Split text into characters but preserve words to keep wrapping correct
        const words = text.split(' ');

        words.forEach((word, wordIndex) => {
            const wordSpan = document.createElement('span');
            wordSpan.style.display = 'inline-block';
            wordSpan.style.whiteSpace = 'nowrap'; // Keep letters of a word together

            [...word].forEach(char => {
                const span = document.createElement('span');
                span.textContent = char;
                span.classList.add('fun-char');

                // Random animation properties
                const duration = Math.random() * 3 + 2 + 's'; // 2-5s
                const delay = Math.random() * 2 + 's'; // 0-2s
                const direction = Math.random() > 0.5 ? 'normal' : 'reverse';

                span.style.animation = `funky-dance ${duration} ${delay} ease-in-out infinite ${direction}`;

                wordSpan.appendChild(span);
            });

            heroHeading.appendChild(wordSpan);

            // Add space after word unless it's the last one
            if (wordIndex < words.length - 1) {
                const space = document.createTextNode(' ');
                heroHeading.appendChild(space);
            }
        });
    }
});
