document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    let lastScrollTop = 0;

    // Hide navbar on scroll down, show on scroll up
    window.addEventListener('scroll', function () {
        const scrollTop = window.scrollY;

        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    navbar.style.transition = 'transform 0.5s ease-out';

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            if (navMenu.style.display === 'flex') {
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.right = '0';
                navMenu.style.backgroundColor = 'white';
                navMenu.style.padding = '1.5rem';
                navMenu.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.1)';
                navMenu.style.gap = '1rem';
            }
        });
    }

    // Form submission
    const subscriptionForm = document.getElementById('subscription-form');
    const successMessage = document.getElementById('success-message');
    const resetFormBtn = document.getElementById('reset-form');

    if (subscriptionForm) {
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        errorMessage.style.display = 'none';
        errorMessage.style.textAlign = 'center';
        errorMessage.style.padding = '2rem 0';
        errorMessage.innerHTML = `
            <div class="error-icon" style="font-size: 4rem; color: #ef4444; margin-bottom: 1.5rem;">
                <i class="fas fa-exclamation-circle" aria-hidden="true"></i>
            </div>
            <h3 style="font-size: 1.75rem; margin-bottom: 1rem; font-family: 'Poppins', sans-serif;">Submission Error</h3>
            <p style="color: var(--text-light); margin-bottom: 2rem;">
                There was an error submitting the form. Please try again or <a href="mailto:example@techinsights.com?subject=Contact">contact us directly</a>.
            </p>
            <button class="btn btn-secondary" id="dismiss-error">Try Again</button>
        `;

        subscriptionForm.parentNode.insertBefore(errorMessage, subscriptionForm.nextSibling);

        const dismissErrorBtn = document.getElementById('dismiss-error');
        if (dismissErrorBtn) {
            dismissErrorBtn.addEventListener('click', () => {
                errorMessage.style.display = 'none';
                subscriptionForm.style.display = 'flex';
            });
        }

        subscriptionForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            try {
                // Formspree endpoint
                const formData = new FormData(this);
                const response = await fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    subscriptionForm.style.display = 'none';
                    successMessage.style.display = 'block';
                    errorMessage.style.display = 'none';
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                subscriptionForm.style.display = 'none';
                errorMessage.style.display = 'block';
                console.error('Form submission error:', error);
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    if (resetFormBtn) {
        resetFormBtn.addEventListener('click', () => {
            subscriptionForm.style.display = 'flex';
            successMessage.style.display = 'none';
            subscriptionForm.reset();
            const errorMessage = document.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.style.display = 'none';
            }
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            if (window.innerWidth <= 768 && navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
                mobileMenuBtn.classList.remove('active');
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    const benefitCards = document.querySelectorAll('.benefit-card');

    const checkScroll = () => {
        benefitCards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (cardTop < windowHeight - 100) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    }

    benefitCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    window.addEventListener('scroll', checkScroll);
    window.addEventListener('load', checkScroll);

    const interestField = document.getElementById('interest');
    if (interestField) {
        interestField.addEventListener('change', function () {
            if (this.value) {
                this.style.borderColor = '#2563eb';
            }
        });
    }

    const statNumber = document.querySelector('.stat-number');
    if (statNumber) {
        let count = 0;
        const target = 25000;
        const increment = target / 100;

        const updateCount = () => {
            if (count < target) {
                count += increment;
                statNumber.textContent = Math.floor(count).toLocaleString() + '+';
                setTimeout(updateCount, 10);
            } else {
                statNumber.textContent = target.toLocaleString() + '+';
            }
        };

        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                updateCount();
                observer.disconnect();
            }
        });
        observer.observe(statNumber);
    }
});