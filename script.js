// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger menu
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// Contact Form - Check for success message
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('message') === 'success') {
        alert('Thanks — your message was sent successfully. I will get back to you soon.');
        // Clean up the URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});


// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.skill-card, .project-card, .design-card, .info-card, .contact-card'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Lightbox / Image modal for designs page
document.addEventListener('DOMContentLoaded', () => {
    const thumbs = document.querySelectorAll('.design-thumb, .project-thumb');
    let modal = document.getElementById('lightboxModal');
    let modalImg = document.getElementById('lightboxImage');
    let modalCaption = document.getElementById('lightboxCaption');
    let modalClose = modal ? modal.querySelector('.lightbox-close') : null;

    // If there's no modal in the current page (e.g. projects page), create it dynamically
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lightboxModal';
        modal.className = 'lightbox-modal';
        modal.setAttribute('aria-hidden', 'true');

        const content = document.createElement('div');
        content.className = 'lightbox-content';

        modalClose = document.createElement('button');
        modalClose.className = 'lightbox-close';
        modalClose.setAttribute('aria-label', 'Close');
        modalClose.textContent = '×';

        modalImg = document.createElement('img');
        modalImg.id = 'lightboxImage';
        modalImg.src = '';
        modalImg.alt = '';

        modalCaption = document.createElement('div');
        modalCaption.id = 'lightboxCaption';
        modalCaption.className = 'lightbox-caption';

        content.appendChild(modalClose);
        content.appendChild(modalImg);
        content.appendChild(modalCaption);
        modal.appendChild(content);
        document.body.appendChild(modal);
    }

    thumbs.forEach(img => {
        img.addEventListener('click', (e) => {
            const src = img.getAttribute('src');
            const alt = img.getAttribute('alt') || '';
            modalImg.setAttribute('src', src);
            modalImg.setAttribute('alt', alt);
            modalCaption.textContent = alt;
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.setAttribute('aria-hidden', 'true');
        modalImg.setAttribute('src', '');
        modalCaption.textContent = '';
        document.body.style.overflow = '';
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target === modalClose) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
            closeModal();
        }
    });
});