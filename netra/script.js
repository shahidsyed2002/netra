// 1. Initialize Icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 2. ACTIVE NAVIGATION HIGHLIGHTING (ScrollSpy)
    // ==========================================
    const sections = document.querySelectorAll('.section');
    const navItems = document.querySelectorAll('.nav-links a, .sidebar-item');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollY = window.pageYOffset;

        // Determine which section is currently in view
        sections.forEach(section => {
            // Offset to account for fixed navbar height and visual feel
            const sectionTop = section.offsetTop - 150; 
            const sectionHeight = section.offsetHeight;
            
            // Only sections with an ID can be navigated to
            if (section.getAttribute('id') && scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Apply active class to matching navigation links
        navItems.forEach(item => {
            item.classList.remove('active');
            
            // Extract the hash (#) part of the href to match with the ID
            const href = item.getAttribute('href');
            if (href === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================
    // 3. STATS COUNTER ANIMATION
    // ==========================================
    const counters = document.querySelectorAll('.counter');
    let hasAnimated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // Animation length in ms
            const frameRate = 16;  // ~60 frames per second
            const increment = target / (duration / frameRate);
            let current = 0;

            const updateCounter = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.innerText = target + '+';
                    clearInterval(updateCounter);
                } else {
                    counter.innerText = Math.floor(current) + '+';
                }
            }, frameRate);
        });
    };

    // Intersection Observer to trigger counting when scrolled into view
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateCounters();
                observer.disconnect(); // Stop observing after animation runs once
            }
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // ==========================================
    // 4. GSAP SCROLL ANIMATIONS
    // ==========================================
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Initial Hero Load Animation
        gsap.from(".hero-content > *", { 
            y: 30, 
            opacity: 0, 
            stagger: 0.15, 
            duration: 0.8, 
            ease: "power2.out",
            delay: 0.1
        });

        gsap.from(".img-container", { 
            x: 50, 
            opacity: 0, 
            duration: 1, 
            ease: "power2.out",
            delay: 0.3
        });

        // Gather all elements to animate on scroll
        const cardsToAnimate = gsap.utils.toArray(".info-card, .doctor-profile, .service-detail, .intro-content, .intro-image, .facility-card, .feature-item, .faq-item, .testimonial-card");
        
        cardsToAnimate.forEach(card => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%", // Start animation when top of card is 85% down the viewport
                    toggleActions: "play none none reverse"
                },
                y: 40,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out"
            });
        });
    }

    const mobileLinks = document.querySelectorAll('a[href^="#"]');

    const mobileClickHandler = event => {
        if (window.innerWidth > 600) return;
        const href = event.currentTarget.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        const targetId = href.slice(1);
        const targetSection = document.getElementById(targetId);
        if (!targetSection) return;
        event.preventDefault();
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        navItems.forEach(item => {
            if (item.getAttribute('href') === `#${targetId}`) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    };

    mobileLinks.forEach(link => link.addEventListener('click', mobileClickHandler));

    const appointmentForm = document.getElementById('whatsapp-form');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', event => {
            event.preventDefault();

            const formData = new FormData(appointmentForm);
            const sendMethod = formData.get('sendMethod');
            const firstName = formData.get('firstName').trim();
            const lastName = formData.get('lastName').trim();
            const mobile = formData.get('patientMobile').trim();
            const age = formData.get('patientAge').trim();
            const city = formData.get('patientCity').trim();

            if (!firstName || !lastName || !mobile || !age || !city) {
                alert('Please fill in all appointment fields.');
                return;
            }

            const message = `Hello Netra Advanced Eye Care, I would like to book an appointment.\nFirst Name: ${firstName}\nLast Name: ${lastName}\nMobile: ${mobile}\nAge: ${age}\nCity: ${city}`;

            if (sendMethod === 'whatsapp') {
                const whatsappUrl = `https://wa.me/917842247202?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
            } else if (sendMethod === 'email') {
                const emailUrl = `mailto:netra.advancedeyecare@gmail.com?subject=Appointment Booking Request&body=${encodeURIComponent(message)}`;
                window.location.href = emailUrl;
            }

            // Clear the form fields
            appointmentForm.reset();
        });
    }
});