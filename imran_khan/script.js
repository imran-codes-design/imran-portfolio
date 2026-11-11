/* ============================================ */
// COMPLETE JAVASCRIPT FOR Imran Khan PORTFOLIO
// ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    'use strict';

    // ==========================================
    // 1. SMOOTH SCROLLING FOR NAVIGATION
    // ==========================================
    const smoothScroll = () => {
        const links = document.querySelectorAll('.menu-items a, .footer-center a, .btn-primary, .btn-gold, .btn-outline');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Check if it's a hash link (internal page navigation)
                if (href && href.startsWith('#') && href.length > 1) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const offsetTop = targetElement.offsetTop - 30;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    };
    smoothScroll();

    // ==========================================
    // 2. ACTIVE MENU HIGHLIGHTING
    // ==========================================
    const highlightActiveMenu = () => {
        const sections = document.querySelectorAll('.page-wrapper');
        const navLinks = document.querySelectorAll('.menu-items a');
        
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPosition = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    const id = section.getAttribute('id');
                    if (id) {
                        current = id;
                    }
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href && href.substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    };
    highlightActiveMenu();

    // ==========================================
    // 3. CONTACT FORM VALIDATION & SUBMISSION
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            
            // Reset previous error states
            resetErrors();
            
            // Validate fields
            let isValid = true;
            
            // Validate Name
            if (!name.value.trim() || name.value.trim().length < 2) {
                showError(name, 'Please enter your full name (minimum 2 characters)');
                isValid = false;
            }
            
            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
                showError(email, 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate Message
            if (!message.value.trim() || message.value.trim().length < 10) {
                showError(message, 'Please enter a message (minimum 10 characters)');
                isValid = false;
            }
            
            if (isValid) {
                // Show loading state
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.7';
                
                // Simulate sending (replace with actual AJAX call)
                setTimeout(() => {
                    // Success message
                    showSuccess(contactForm, '✅ Message sent successfully! I\'ll get back to you soon.');
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Reset button
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        const successMsg = contactForm.querySelector('.form-success');
                        if (successMsg) {
                            successMsg.style.display = 'none';
                        }
                    }, 5000);
                    
                }, 2000);
            }
        });
    }
    
    // Helper functions for form validation
    function showError(input, message) {
        input.classList.add('error');
        const formGroup = input.closest('.form-group');
        const existingError = formGroup.querySelector('.error-message');
        
        if (!existingError) {
            const errorMsg = document.createElement('span');
            errorMsg.className = 'error-message';
            errorMsg.textContent = message;
            errorMsg.style.color = '#D32F2F';
            errorMsg.style.fontSize = '13px';
            errorMsg.style.marginTop = '4px';
            errorMsg.style.display = 'block';
            formGroup.appendChild(errorMsg);
        }
    }
    
    function resetErrors() {
        const errorInputs = document.querySelectorAll('.form-group input.error, .form-group textarea.error');
        errorInputs.forEach(input => {
            input.classList.remove('error');
        });
        
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
        
        const successMsg = document.querySelector('.form-success');
        if (successMsg) {
            successMsg.remove();
        }
    }
    
    function showSuccess(form, message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success';
        successDiv.innerHTML = `
            <div style="
                background: #4CAF50; 
                color: white; 
                padding: 15px 20px; 
                border-radius: 8px; 
                margin-bottom: 20px;
                font-weight: 600;
                display: flex;
                align-items: center;
                gap: 10px;
            ">
                <span style="font-size: 20px;">✅</span>
                <span>${message}</span>
            </div>
        `;
        form.insertBefore(successDiv, form.firstChild);
    }

    // ==========================================
    // 4. CARD ANIMATION ON SCROLL (Intersection Observer)
    // ==========================================
    const animateCards = () => {
        const cards = document.querySelectorAll('.exp-card-full, .intern-card, .project-card, .education-card, .skill-category');
        
        // Check if IntersectionObserver is supported
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in-up');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            cards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        } else {
            // Fallback for older browsers
            cards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        }
    };
    animateCards();

    // ==========================================
    // 5. ADD FADE-IN CLASS FOR VISIBLE CARDS
    // ==========================================
    // This class is added via Intersection Observer
    // Add this to your CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        .fade-in-up {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .exp-card-full, .intern-card, .project-card, .education-card, .skill-category {
            transition: opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease !important;
        }
    `;
    document.head.appendChild(style);

    // ==========================================
    // 6. TYPING EFFECT FOR BANNER (Optional)
    // ==========================================
    const initTypingEffect = () => {
    const roleElement = document.querySelector('.role-title');

    if (roleElement) {
        const roles = [
            'Full-Stack Developer',
            'AI & Automation Developer',
            'React.js Developer',
            'Python Developer',
            'Data Science Enthusiast',
            'Machine Learning Enthusiast',
            'Deep Learning Enthusiast'
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 50;

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                roleElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 35;
            } else {
                roleElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 50;
            }

            // When the complete role is typed
            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typingSpeed = 1000;
            }

            // When the role is completely deleted
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 300;
            }

            setTimeout(typeEffect, typingSpeed);
        }

        // Start typing effect
        setTimeout(typeEffect, 500);
    }
};

initTypingEffect();

    // ==========================================
    // 7. BACK TO TOP BUTTON
    // ==========================================
    const createBackToTopButton = () => {
        const button = document.createElement('button');
        button.innerHTML = '↑';
        button.className = 'back-to-top';
        button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--tertiary-gold, #C89B3C);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(200, 155, 60, 0.3);
            transition: all 0.3s ease;
            opacity: 0;
            visibility: hidden;
            transform: translateY(20px);
            z-index: 1000;
            font-weight: bold;
        `;
        document.body.appendChild(button);

        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                button.style.opacity = '1';
                button.style.visibility = 'visible';
                button.style.transform = 'translateY(0)';
            } else {
                button.style.opacity = '0';
                button.style.visibility = 'hidden';
                button.style.transform = 'translateY(20px)';
            }
        });

        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Hover effect
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'scale(1.1)';
            button.style.boxShadow = '0 6px 25px rgba(200, 155, 60, 0.5)';
        });
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
            button.style.boxShadow = '0 4px 15px rgba(200, 155, 60, 0.3)';
        });
    };
    createBackToTopButton();

    // ==========================================
    // 8. IMAGE LAZY LOADING (if you have images)
    // ==========================================
    const lazyLoadImages = () => {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback
            images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }
    };
    lazyLoadImages();

    // ==========================================
    // 9. SCROLL PROGRESS INDICATOR
    // ==========================================
    const createScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--tertiary-gold, #C89B3C), var(--secondary-color, #1A3C34));
            z-index: 9999;
            transition: width 0.1s ease;
            box-shadow: 0 2px 10px rgba(200, 155, 60, 0.3);
        `;
        document.body.prepend(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = progress + '%';
        });
    };
    createScrollProgress();

    // ==========================================
    // 10. NUMBER ANIMATION FOR STATS (if you have stats)
    // ==========================================
    const animateNumbers = () => {
        const statElements = document.querySelectorAll('.stat-number');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const element = entry.target;
                        const target = parseInt(element.dataset.target);
                        if (!isNaN(target)) {
                            let current = 0;
                            const increment = target / 50;
                            const timer = setInterval(() => {
                                current += increment;
                                if (current >= target) {
                                    element.textContent = target + (element.dataset.suffix || '');
                                    clearInterval(timer);
                                } else {
                                    element.textContent = Math.floor(current) + (element.dataset.suffix || '');
                                }
                            }, 30);
                        }
                        observer.unobserve(element);
                    }
                });
            });
            
            statElements.forEach(stat => observer.observe(stat));
        }
    };
    animateNumbers();

    // ==========================================
    // 11. CONSOLE GREETING (Developer Easter Egg)
    // ==========================================
    console.log('%c🚀 Imran Khan Portfolio', 'font-size: 24px; font-weight: bold; color: #C89B3C;');
    console.log('%cFull-Stack Developer | AI & Automation Developer | Bahawalpur, Pakistan', 'font-size: 16px; color: #1A3C34;');
    console.log('%c📧 drimran.global@gmail.com', 'font-size: 14px; color: #2B2B2B;');
    console.log('%c🔗 www.linkedin.com/in/imran-codes-design', 'font-size: 14px; color: #2B2B2B;');
    console.log('%c✨ Built with ❤️ using pure HTML, CSS & JavaScript', 'font-size: 14px; color: #C89B3C;');

    // ==========================================
    // 12. KEYBOARD NAVIGATION (Accessibility)
    // ==========================================
    document.addEventListener('keydown', function(e) {
        // ESC key to focus on menu
        if (e.key === 'Escape') {
            if (!document.querySelector('dialog[open]')) {
                const menuItems = document.querySelector('.menu-items');
                if (menuItems) {
                    const firstLink = menuItems.querySelector('a');
                    if (firstLink) {
                        firstLink.focus();
                    }
                }
            }
        }
        
        // Ctrl + Enter to submit form
        if (e.ctrlKey && e.key === 'Enter') {
            const form = document.getElementById('contactForm');
            if (form && document.activeElement && form.contains(document.activeElement)) {
                form.dispatchEvent(new Event('submit'));
            }
        }
    });

    // ==========================================
    // 13. RESPONSIVE MENU TOGGLE (Mobile)
    // ==========================================
    const createMobileMenuToggle = () => {
        const menu = document.querySelector('.main-menu');
        if (menu) {
            // Check if toggle button already exists
            let toggleBtn = menu.querySelector('.menu-toggle');
            
            if (!toggleBtn && window.innerWidth <= 768) {
                toggleBtn = document.createElement('button');
                toggleBtn.className = 'menu-toggle';
                toggleBtn.innerHTML = '☰';
                toggleBtn.style.cssText = `
                    display: none;
                    background: var(--secondary-color, #1A3C34);
                    color: white;
                    border: none;
                    font-size: 28px;
                    padding: 8px 16px;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                `;
                
                const logo = menu.querySelector('.logo');
                if (logo) {
                    logo.after(toggleBtn);
                } else {
                    menu.prepend(toggleBtn);
                }
                
                const menuItems = menu.querySelector('.menu-items');
                const menuCta = menu.querySelector('.menu-cta');
                
                toggleBtn.addEventListener('click', function() {
                    const isOpen = menuItems.style.display === 'flex';
                    menuItems.style.display = isOpen ? 'none' : 'flex';
                    menuCta.style.display = isOpen ? 'none' : 'block';
                    this.innerHTML = isOpen ? '☰' : '✕';
                });
                
                // Handle resize
                window.addEventListener('resize', function() {
                    if (window.innerWidth > 768) {
                        menuItems.style.display = 'flex';
                        menuCta.style.display = 'block';
                        toggleBtn.style.display = 'none';
                    } else {
                        toggleBtn.style.display = 'block';
                        if (window.innerWidth <= 768) {
                            menuItems.style.display = 'none';
                            menuCta.style.display = 'none';
                        }
                    }
                });
                
                // Initial state for mobile
                if (window.innerWidth <= 768) {
                    toggleBtn.style.display = 'block';
                    menuItems.style.display = 'none';
                    menuCta.style.display = 'none';
                }
            }
        }
    };
    createMobileMenuToggle();

    // ==========================================
    // 14. FORM FIELD AUTO-FILL PROTECTION
    // ==========================================
    const protectForms = () => {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            // Prevent bot submissions
            const honeypot = document.createElement('input');
            honeypot.type = 'text';
            honeypot.name = 'website';
            honeypot.style.display = 'none';
            honeypot.setAttribute('aria-hidden', 'true');
            form.appendChild(honeypot);
        });
    };
    protectForms();

    // ==========================================
    // 15. COPYRIGHT YEAR AUTO-UPDATE
    // ==========================================
    const updateCopyright = () => {
        const yearElements = document.querySelectorAll('.footer-bottom p');
        const currentYear = new Date().getFullYear();
        yearElements.forEach(el => {
            el.textContent = el.textContent.replace(/\d{4}/, currentYear);
        });
    };
    updateCopyright();

    console.log('✅ All scripts loaded successfully!');
});

// ============================================
// HAMBURGER MENU TOGGLE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Get elements
    const menuToggle = document.getElementById('menuToggle');
    const menuItems = document.getElementById('menuItems');
    const menuCta = document.getElementById('menuCta');
    
    // Check if elements exist
    if (!menuToggle || !menuItems) {
        console.warn('Hamburger menu elements not found');
        return;
    }
    
    // ============================================
    // TOGGLE MENU ON BUTTON CLICK
    // ============================================
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Toggle active class on button (X animation)
        this.classList.toggle('active');
        
        // Toggle menu visibility
        menuItems.classList.toggle('active');
        
        // Toggle CTA button
        if (menuCta) {
            menuCta.classList.toggle('active');
        }
        
        // Toggle aria-expanded for accessibility
        const isExpanded = this.classList.contains('active');
        this.setAttribute('aria-expanded', isExpanded);
    });
    
    // ============================================
    // CLOSE MENU WHEN CLICKING A LINK
    // ============================================
    const menuLinks = document.querySelectorAll('.menu-items a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Close menu
            menuToggle.classList.remove('active');
            menuItems.classList.remove('active');
            if (menuCta) {
                menuCta.classList.remove('active');
            }
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
    
    // ============================================
    // CLOSE MENU WHEN CLICKING OUTSIDE
    // ============================================
    document.addEventListener('click', function(event) {
        const isClickInside = menuToggle.contains(event.target) || 
                              menuItems.contains(event.target) ||
                              (menuCta && menuCta.contains(event.target));
        
        if (!isClickInside && menuToggle.classList.contains('active')) {
            menuToggle.classList.remove('active');
            menuItems.classList.remove('active');
            if (menuCta) {
                menuCta.classList.remove('active');
            }
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // ============================================
    // CLOSE MENU ON ESC KEY
    // ============================================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !document.querySelector('dialog[open]') &&
            menuToggle.classList.contains('active')) {
            menuToggle.classList.remove('active');
            menuItems.classList.remove('active');
            if (menuCta) {
                menuCta.classList.remove('active');
            }
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.focus();
        }
    });
    
    // ============================================
    // HANDLE WINDOW RESIZE
    // ============================================
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // If screen becomes large, ensure menu is visible
            if (window.innerWidth > 768) {
                menuToggle.classList.remove('active');
                menuItems.classList.remove('active');
                if (menuCta) {
                    menuCta.classList.remove('active');
                }
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        }, 250);
    });
    
    console.log('✅ Hamburger menu initialized!');
});

document.addEventListener('DOMContentLoaded', function() {
    const gallery = document.getElementById('certificateGallery');
    if (!gallery) {
        return;
    }

    const dialog = document.getElementById('credentialLightbox');
    const imagePreview = document.getElementById('credentialLightboxImage');
    const title = document.getElementById('credentialLightboxTitle');
    const position = document.getElementById('credentialLightboxPosition');
    const originalLink = document.getElementById('credentialOriginalLink');
    const closeButton = document.getElementById('credentialLightboxClose');
    const previousButton = document.getElementById('credentialPrevious');
    const nextButton = document.getElementById('credentialNext');
    const credentialButtons = Array.from(gallery.querySelectorAll(
        '.certificate-track-window[data-direction="left"] .certificate-track-group:not([aria-hidden="true"]) .certificate-preview-button'
    ));

    if (!dialog || !imagePreview || !title || !position || !originalLink ||
        !closeButton || !previousButton || !nextButton || credentialButtons.length === 0) {
        console.error('The credentials gallery is missing required lightbox elements.');
        return;
    }

    const credentials = credentialButtons.map(button => ({
        title: button.dataset.credentialTitle,
        url: button.dataset.documentUrl,
        image: button.querySelector('img')
    }));
    let activeIndex = 0;
    let returnFocusTarget = null;

    const showCredential = index => {
        const credential = credentials[index];
        if (!credential || !credential.image || !credential.url) {
            console.error('Unable to display the selected credential preview.');
            return;
        }

        activeIndex = index;
        title.textContent = credential.title;
        imagePreview.src = credential.image.src;
        imagePreview.alt = credential.image.alt;
        originalLink.href = credential.url;
        position.textContent = `Document ${activeIndex + 1} of ${credentials.length}`;
    };

    const openCredential = (index, trigger) => {
        if (!Number.isInteger(index) || index < 0 || index >= credentials.length) {
            console.error('Unable to open a credential preview with an invalid index.');
            return;
        }

        returnFocusTarget = trigger;
        trigger.focus();
        showCredential(index);
        if (!dialog.open) {
            dialog.showModal();
        }
    };

    const moveCredential = offset => {
        const nextIndex = (activeIndex + offset + credentials.length) % credentials.length;
        showCredential(nextIndex);
    };

    gallery.querySelectorAll('.certificate-track-group:not([aria-hidden="true"]) .certificate-preview-button')
        .forEach(button => {
            button.addEventListener('click', () => {
                openCredential(Number(button.dataset.credentialIndex), button);
            });
        });

    previousButton.addEventListener('click', () => moveCredential(-1));
    nextButton.addEventListener('click', () => moveCredential(1));
    closeButton.addEventListener('click', () => dialog.close());

    dialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            moveCredential(-1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            moveCredential(1);
        } else if (event.key === 'Home') {
            event.preventDefault();
            showCredential(0);
        } else if (event.key === 'End') {
            event.preventDefault();
            showCredential(credentials.length - 1);
        }
    });

    dialog.addEventListener('click', event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    dialog.addEventListener('close', () => {
        if (returnFocusTarget && returnFocusTarget.isConnected) {
            returnFocusTarget.focus();
        }
        returnFocusTarget = null;
    });
});