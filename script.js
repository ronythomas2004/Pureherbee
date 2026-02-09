// Hero Carousel Logic
const initCarousel = () => {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');

    if (!slides.length) return;

    let currentSlide = 0;
    let slideTimeout;

    const getSlideDuration = (slide) => {
        const video = slide.querySelector('video');
        if (video && video.hasAttribute('timeout')) {
            return parseInt(video.getAttribute('timeout')) * 1000;
        }
        if (slide.hasAttribute('data-duration')) {
            return parseInt(slide.getAttribute('data-duration'));
        }
        return 6000; // Default 6 seconds
    };

    const showSlide = (n) => {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (n + slides.length) % slides.length;

        const activeSlide = slides[currentSlide];
        activeSlide.classList.add('active');
        dots[currentSlide].classList.add('active');

        // Reset and start auto-play with dynamic duration
        startAutoPlay();
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    const startAutoPlay = () => {
        stopAutoPlay();
        const duration = getSlideDuration(slides[currentSlide]);
        slideTimeout = setTimeout(nextSlide, duration);
    };

    const stopAutoPlay = () => {
        clearTimeout(slideTimeout);
    };

    // Event Listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // Pause on hover
    const carouselSection = document.querySelector('.hero-carousel');
    if (carouselSection) {
        carouselSection.addEventListener('mouseenter', stopAutoPlay);
        carouselSection.addEventListener('mouseleave', startAutoPlay);
    }

    // Initialize first transition
    startAutoPlay();
};

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.style.display = mobileMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Close mobile menu when a link is clicked
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.style.display = 'none';
    });
});

// Smooth scroll offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Enhanced Scroll Animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // If the element has children with stagger classes, they will animate via CSS
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize animations for all targeted elements
const initAnimations = () => {
    const animatables = document.querySelectorAll(
        '.product-card, .about-layout, .feature-item, .contact-content-text, .contact-item, .section-header'
    );

    animatables.forEach(el => {
        if (!el.hasAttribute('data-animation')) {
            el.setAttribute('data-animation', 'fade-up');
        }
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
};

initAnimations();

// Notification function
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'var(--primary-teal, #0c4c4b)' : '#ff6b6b'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease-in-out;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutLeft 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Active navigation highlighting
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Hide/Show navbar logic
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.classList.add('nav-hidden');
    } else {
        navbar.classList.remove('nav-hidden');
    }
    lastScrollTop = scrollTop;

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollTop >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href').slice(1) === currentSection) {
            link.style.color = 'var(--primary-gold)';
        }
    });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const blobs = document.querySelectorAll('.hero-blob');
    blobs.forEach(blob => {
        const scrollPosition = window.scrollY;
        blob.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    });
});

// Animate numbers on scroll
function animateValue(element, start, end, duration) {
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };

    window.requestAnimationFrame(step);
}

// Lazy load images
const images = document.querySelectorAll('img[data-src]');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        mobileMenu.style.display = 'none';
    }
});

// Smooth animations on page load
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const whatsappBtn = document.querySelector('.whatsapp-float');

    if (loader) {
        // Add a delay so users can actually see the beautiful animation
        setTimeout(() => {
            loader.classList.add('fade-out');

            // Show WhatsApp button after loader starts fading
            if (whatsappBtn) {
                whatsappBtn.classList.add('visible');
            }

            // Remove from DOM completely after transition
            setTimeout(() => loader.remove(), 600);
        }, 2000);
    }
    document.body.style.opacity = '1';
});

// Prevent flash of unstyled content
document.addEventListener('DOMContentLoaded', () => {
    // Trigger intersection observer for visible elements
    const scrollElements = document.querySelectorAll('.scroll-animate');
    scrollElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;

        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.classList.add('show');
        }
    });
    // Initialize Hero Carousel
    initCarousel();
});

// Add a fade-in animation for the entire page
window.addEventListener('load', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.animation = 'fadeInDown 0.6s ease-in-out';
    }
});

// Mobile responsiveness for gallery
function adjustGalleryLayout() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const viewportWidth = window.innerWidth;

    galleryItems.forEach(item => {
        if (viewportWidth < 768) {
            item.style.minHeight = '180px';
        } else {
            item.style.minHeight = '220px';
        }
    });
}

window.addEventListener('resize', adjustGalleryLayout);
adjustGalleryLayout();

// Add tooltip functionality
const tooltips = document.querySelectorAll('[title]');
tooltips.forEach(element => {
    element.addEventListener('mouseenter', function () {
        const tooltip = document.createElement('div');
        tooltip.textContent = this.title;
        tooltip.style.cssText = `
            position: absolute;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            font-size: 0.85rem;
            white-space: nowrap;
            pointer-events: none;
            z-index: 1000;
            animation: fadeInUp 0.3s ease-in-out;
        `;

        document.body.appendChild(tooltip);

        const rect = this.getBoundingClientRect();
        tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';

        this.addEventListener('mouseleave', () => {
            tooltip.remove();
        });
    });
});

// Performance: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

window.addEventListener('scroll', debounce(() => {
    // Scroll animations
}, 10));

console.log('Pureherbee website loaded successfully!');
