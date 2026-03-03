// Cart functionality
let cart = [];
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                    <path d="M6 6h15l-1.5 9h-12z"/>
                    <circle cx="9" cy="20" r="1"/>
                    <circle cx="18" cy="20" r="1"/>
                    <path d="M6 6L5 3H2"/>
                </svg>
                <p>Your cart is empty</p>
            </div>
        `;
        cartSubtotal.textContent = '$0.00';
        return;
    }

    let subtotal = 0;
    cartItems.innerHTML = cart.map(item => {
        subtotal += item.price * item.qty;
        return `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button onclick="updateQty('${item.id}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="updateQty('${item.id}', 1)">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        `;
    }).join('');
    
    cartSubtotal.textContent = '$' + subtotal.toFixed(2);
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({
            id: Date.now().toString(),
            name: name,
            price: price,
            qty: 1,
            image: getProductImage(name)
        });
    }
    
    updateCartCount();
    updateCartDisplay();
    showToast(`${name} added to cart!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    updateCartDisplay();
}

function updateQty(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            updateCartCount();
            updateCartDisplay();
        }
    }
}

function getProductImage(name) {
    const images = {
        'Tirzepatide': 'assets/tirzepatide.jpg',
        'Semax': 'assets/semax.png',
        'MOTS-c': 'assets/mots-c.png',
        'SS-31': 'assets/ss-31.png',
        'TB-500': 'assets/TB-500.jpg',
        '5-Amino-1MQ': 'assets/5-amino-1 Medium.png',
        'HCG 5000iu': 'assets/HCG 5000iu Medium.png',
        'Oxytocin 2mg': 'assets/Oxytocin 2mg Medium.png'
    };
    return images[name] || 'assets/tirzepatide.jpg';
}

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

cartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
});

cartClose.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
    document.body.style.overflow = '';
});

cartOverlay.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
    document.body.style.overflow = '';
});

// Hero Carousel
const heroCarousel = document.getElementById('heroCarousel');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const carouselDots = document.getElementById('carouselDots');
let currentSlide = 0;
let carouselInterval;

carouselSlides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(index));
    carouselDots.appendChild(dot);
});

const dots = document.querySelectorAll('.carousel-dot');

function goToSlide(index) {
    carouselSlides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    carouselSlides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    const next = (currentSlide + 1) % carouselSlides.length;
    goToSlide(next);
}

function startCarousel() {
    carouselInterval = setInterval(nextSlide, 5000);
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

heroCarousel.addEventListener('mouseenter', stopCarousel);
heroCarousel.addEventListener('mouseleave', startCarousel);

startCarousel();

// Testimonial Carousel
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialPrev = document.getElementById('testimonialPrev');
const testimonialNext = document.getElementById('testimonialNext');
const testimonialDotsContainer = document.getElementById('testimonialDots');
let currentTestimonial = 0;
let testimonialInterval;

const cardsPerView = getCardsPerView();

function getCardsPerView() {
    if (window.innerWidth >= 1200) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
}

const numDots = Math.ceil(testimonialCards.length - cardsPerView + 1);

for (let i = 0; i < numDots; i++) {
    const dot = document.createElement('div');
    dot.className = `testimonial-dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToTestimonial(i));
    testimonialDotsContainer.appendChild(dot);
}

const testimonialDots = document.querySelectorAll('.testimonial-dot');

function updateTestimonialPosition() {
    const cardWidth = testimonialCards[0].offsetWidth + 24;
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * cardWidth}px)`;
}

function goToTestimonial(index) {
    const maxIndex = testimonialCards.length - cardsPerView;
    if (index > maxIndex) index = maxIndex;
    if (index < 0) index = 0;
    
    testimonialDots[currentTestimonial].classList.remove('active');
    currentTestimonial = index;
    testimonialDots[currentTestimonial].classList.add('active');
    updateTestimonialPosition();
}

function nextTestimonial() {
    const maxIndex = testimonialCards.length - cardsPerView;
    goToTestimonial(currentTestimonial < maxIndex ? currentTestimonial + 1 : 0);
}

function prevTestimonial() {
    const maxIndex = testimonialCards.length - cardsPerView;
    goToTestimonial(currentTestimonial > 0 ? currentTestimonial - 1 : maxIndex);
}

testimonialNext.addEventListener('click', () => {
    nextTestimonial();
    resetTestimonialInterval();
});

testimonialPrev.addEventListener('click', () => {
    prevTestimonial();
    resetTestimonialInterval();
});

function startTestimonialCarousel() {
    testimonialInterval = setInterval(nextTestimonial, 6000);
}

function stopTestimonialCarousel() {
    clearInterval(testimonialInterval);
}

function resetTestimonialInterval() {
    stopTestimonialCarousel();
    startTestimonialCarousel();
}

const testimonialCarousel = document.querySelector('.testimonial-carousel');
testimonialCarousel.addEventListener('mouseenter', stopTestimonialCarousel);
testimonialCarousel.addEventListener('mouseleave', startTestimonialCarousel);

startTestimonialCarousel();

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.getElementById('nav');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('open');
    nav.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('open');
        nav.classList.remove('open');
    });
});

// Header Scroll Effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    
    if (!isValidEmail(email)) {
        formMessage.textContent = 'Please enter a valid email address.';
        formMessage.className = 'form-message error';
        return;
    }
    
    formMessage.textContent = 'Thank you for subscribing!';
    formMessage.className = 'form-message success';
    emailInput.value = '';
    
    setTimeout(() => {
        formMessage.textContent = '';
    }, 5000);
});

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Intersection Observer for animations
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

document.querySelectorAll('.product-card, .feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(card);
});

// Handle window resize for testimonial carousel
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const newCardsPerView = getCardsPerView();
        if (newCardsPerView !== cardsPerView) {
            location.reload();
        }
    }, 250);
});
