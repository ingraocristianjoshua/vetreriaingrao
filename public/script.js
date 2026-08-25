// ===== PRELOADER =====
document.body.style.overflow = 'hidden';
document.documentElement.style.overflow = 'hidden';

let preloaderDismissed = false;
function dismissPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;

    const preloader = document.getElementById('preloader');
    const truck = document.querySelector('.truck-container');
    
    if (preloader && truck) {
        setTimeout(() => {
            truck.classList.add('drive-away');
            
            setTimeout(() => {
                preloader.classList.add('fade-out');
                document.body.style.overflow = '';
                document.documentElement.style.overflow = '';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 800);
            }, 250); 
        }, 700);
    } else if (preloader) {
        preloader.style.display = 'none';
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
    }
}

window.addEventListener('load', dismissPreloader);
// Fallback di sicurezza per reti mobili lente
setTimeout(dismissPreloader, 2200);

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('active');
            }, i * 80);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => observer.observe(el));

// ===== CAROUSEL =====
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('carousel-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;

        const getVisibleSlides = () => {
            if (window.innerWidth > 1024) return 3;
            if (window.innerWidth > 768) return 2;
            return 1;
        };

        const getSlideWidth = () => {
            const slide = track.querySelector('.carousel-slide');
            if (!slide) return 0;
            const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
            return slide.offsetWidth + gap;
        };

        const updateCarousel = () => {
            track.style.transform = `translateX(-${currentIndex * getSlideWidth()}px)`;
        };

        nextBtn.addEventListener('click', () => {
            const slides = track.querySelectorAll('.carousel-slide');
            const maxIndex = slides.length - getVisibleSlides();
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        window.addEventListener('resize', () => {
            currentIndex = 0;
            updateCarousel();
        });
    }
});

// ===== CONTACT FORM =====
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formMessage = document.getElementById('form-message');
        const submitBtn = document.getElementById('submitBtn');

        const formData = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value,
            messaggio: document.getElementById('messaggio').value,
        };

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Invio in corso...</span>';
        formMessage.textContent = '';
        formMessage.className = 'form-message';

        try {
            const response = await fetch('/api/contatto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const result = await response.json();

            if (response.ok) {
                formMessage.textContent = '✅ ' + result.message;
                formMessage.classList.add('success');
                form.reset();
            } else {
                throw new Error(result.message);
            }
        } catch {
            formMessage.textContent = '❌ Errore di invio. Prova a chiamarci o scrivici su WhatsApp!';
            formMessage.classList.add('error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg> Invia Richiesta di Preventivo`;
        }
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        // Extract the ID part, e.g. "/#lavori" -> "#lavori", "/#" -> "#home"
        let targetId = href.startsWith('/#') ? href.substring(1) : href;
        if (targetId === '#') targetId = '#home'; // fallback for root
        
        // Only prevent default and smooth scroll if the target exists on the CURRENT page
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const nav = document.querySelector('.glass-nav');
if (nav) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            nav.style.boxShadow = '0 8px 40px rgba(26,35,126,0.15)';
        } else {
            nav.style.boxShadow = '0 4px 30px rgba(26,35,126,0.08)';
        }
    });
}

// ===== MOBILE BOTTOM NAV SCROLL SYNC =====
const mobNavItems = document.querySelectorAll('.mob-nav-item');
const mobNavIndicator = document.querySelector('.mob-nav-indicator');
const observedSections = document.querySelectorAll('section[id], footer[id]');

function updateIndicator() {
    const activeItem = document.querySelector('.mob-nav-item.active');
    if (activeItem && mobNavIndicator) {
        const itemCenterX = activeItem.offsetLeft + (activeItem.offsetWidth / 2);
        const indicatorWidth = mobNavIndicator.offsetWidth || 76;
        mobNavIndicator.style.transform = `translateX(${itemCenterX - (indicatorWidth / 2)}px)`;
    }
}

if (mobNavItems.length > 0 && mobNavIndicator) {
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                let activeIndex = -1;
                
                mobNavItems.forEach((item, index) => {
                    const href = item.getAttribute('href');
                    if ((id === 'home' && href === '/#') || href === `/#${id}`) {
                        activeIndex = index;
                    }
                });
                
                if (activeIndex !== -1) {
                    mobNavItems.forEach(item => item.classList.remove('active'));
                    mobNavItems[activeIndex].classList.add('active');
                    updateIndicator();
                }
            }
        });
    }, {
        root: null,
        rootMargin: '-30% 0px -70% 0px', 
        threshold: 0
    });

    observedSections.forEach(sec => navObserver.observe(sec));
    
    mobNavItems.forEach((item) => {
        item.addEventListener('click', () => {
            mobNavItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            updateIndicator();
        });
    });
    
    window.addEventListener('resize', updateIndicator);
    setTimeout(updateIndicator, 100);
}
