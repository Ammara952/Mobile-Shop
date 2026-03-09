document.addEventListener('DOMContentLoaded', function () {

    // Product Brand Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productItems = document.querySelectorAll('.product-item');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to current button
                this.classList.add('active');

                const filterValue = this.getAttribute('data-filter');

                productItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-brand') === filterValue) {
                        item.style.display = 'block';
                        // Add animation
                        item.classList.add('animate-up');
                    } else {
                        item.style.display = 'none';
                        item.classList.remove('animate-up');
                    }
                });
            });
        });
    }

    // Price Range Filter Simulation
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.addEventListener('input', function () {
            // In a real app, this would filter products by price
            console.log('Filtering items up to: $' + this.value);
        });
    }

    // Contact Form Submission Simulation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Simple AOS (Animate on Scroll) implementation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // Persistent Hover on Click for Images & Boxes
    const clickableElements = document.querySelectorAll('.hero-section img, .product-card img, .hero-multi-img, .about-img, .stat-item, .mission-card');
    clickableElements.forEach(el => {
        el.addEventListener('click', function (e) {
            e.stopPropagation(); // Prevent bubbling

            // Toggle the persistent hover class
            if (this.classList.contains('clicked-hover')) {
                this.classList.remove('clicked-hover');
            } else {
                // Remove from others first
                clickableElements.forEach(other => other.classList.remove('clicked-hover'));
                this.classList.add('clicked-hover');
            }
        });
    });

    // Close effects when clicking anywhere else
    document.addEventListener('click', function () {
        clickableElements.forEach(el => el.classList.remove('clicked-hover'));
    });

    // Buy Button Simulation
    const buyButtons = document.querySelectorAll('.btn-primary');
    buyButtons.forEach(button => {
        if (button.textContent.toLowerCase().includes('buy') || button.textContent.toLowerCase().includes('cart')) {
            button.addEventListener('click', function (e) {
                if (this.tagName === 'BUTTON') { // Only for actual buttons, not links to detail page
                    e.preventDefault();
                    const badge = document.querySelector('.badge.bg-danger');
                    let count = parseInt(badge.textContent);
                    badge.textContent = count + 1;

                    // Simple animation for the cart badge
                    badge.classList.add('animate-bounce');
                    setTimeout(() => badge.classList.remove('animate-bounce'), 500);
                }
            });
        }
    });

});
