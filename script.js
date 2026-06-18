// ============================================================
// PREMIUM TRAVEL HUB - JAVASCRIPT FUNCTIONALITY
// ============================================================

// Data
const destinationData = [
    {
        id: 1,
        name: "Paris Romance",
        emoji: "🇫🇷",
        rating: 4.8,
        duration: "5 days / 4 nights",
        description: "Experience the city of love with iconic landmarks",
        features: ["Eiffel Tower", "Seine Cruise", "Museums"],
        price: 1299
    },
    {
        id: 2,
        name: "Tokyo Adventure",
        emoji: "🇯🇵",
        rating: 4.9,
        duration: "7 days / 6 nights",
        description: "Blend of tradition and modern technology",
        features: ["Temples", "Bullet Train", "Tech Hub"],
        price: 1899
    },
    {
        id: 3,
        name: "Bali Paradise",
        emoji: "🇮🇩",
        rating: 4.7,
        duration: "6 days / 5 nights",
        description: "Relax on pristine beaches and explore nature",
        features: ["Beach", "Spa", "Temples"],
        price: 899
    },
    {
        id: 4,
        name: "New York City",
        emoji: "🗽",
        rating: 4.8,
        duration: "4 days / 3 nights",
        description: "Experience the energy and excitement of the Big Apple",
        features: ["Broadway", "Central Park", "Skyline"],
        price: 1199
    },
    {
        id: 5,
        name: "Swiss Alps",
        emoji: "🏔️",
        rating: 4.9,
        duration: "6 days / 5 nights",
        description: "Marvel at stunning mountain views",
        features: ["Mountain", "Hiking", "Chalet"],
        price: 1599
    },
    {
        id: 6,
        name: "Dubai Luxury",
        emoji: "🇦🇪",
        rating: 4.8,
        duration: "5 days / 4 nights",
        description: "Luxury shopping and architectural wonders",
        features: ["Burj Khalifa", "Safari", "Shopping"],
        price: 1799
    }
];

const offersData = [
    {
        title: "Summer Escape",
        emoji: "☀️",
        description: "Get away to beach destinations",
        discount: "30% OFF",
        originalPrice: 1500,
        newPrice: 1050
    },
    {
        title: "Mountain Adventure",
        emoji: "⛰️",
        description: "Explore mountain landscapes",
        discount: "25% OFF",
        originalPrice: 1800,
        newPrice: 1350
    },
    {
        title: "Winter Wonder",
        emoji: "❄️",
        description: "Experience snowy destinations",
        discount: "35% OFF",
        originalPrice: 2000,
        newPrice: 1300
    }
];

const reviewsData = [
    {
        name: "Sarah Johnson",
        title: "Travel Enthusiast",
        rating: "⭐⭐⭐⭐⭐",
        avatar: "SJ",
        text: "Absolutely amazing experience! The booking process was seamless and the destination was perfect. Highly recommend!"
    },
    {
        name: "Michael Chen",
        title: "Adventure Seeker",
        rating: "⭐⭐⭐⭐⭐",
        avatar: "MC",
        text: "Best travel service ever. Their customer support was incredible and helped with every detail."
    },
    {
        name: "Emma Wilson",
        title: "Luxury Traveler",
        rating: "⭐⭐⭐⭐⭐",
        avatar: "EW",
        text: "Exceptional service from start to finish. Every detail was perfectly planned and executed."
    },
    {
        name: "James Rodriguez",
        title: "Family Travel",
        rating: "⭐⭐⭐⭐⭐",
        avatar: "JR",
        text: "Perfect vacation for our family! Kids loved it and so did we. Can't wait to book again!"
    }
];

const faqData = [
    {
        question: "How do I book a trip?",
        answer: "Simply fill out our search form with your destination, dates, and passenger count. Browse our curated packages and click 'Book Now' to complete your reservation."
    },
    {
        question: "Can I cancel my booking?",
        answer: "Yes! We offer free cancellation up to 48 hours before your travel date. Just contact our support team for assistance."
    },
    {
        question: "Is my payment secure?",
        answer: "Absolutely! We use industry-leading encryption and secure payment gateways. Your financial information is completely protected."
    },
    {
        question: "Do you offer travel insurance?",
        answer: "Yes, we provide comprehensive travel insurance options during the booking process. Add it for extra peace of mind."
    },
    {
        question: "What if I have special requirements?",
        answer: "Our 24/7 customer support team is ready to help! Contact us with any special requests and we'll do our best to accommodate."
    }
];

const packagePrices = {
    economy: 799,
    standard: 1199,
    premium: 1699,
    luxury: 2499
};

const additionalCharges = {
    insurance: 99,
    transportation: 50,
    meals: 150
};

// ============================================================
// INITIALIZATION
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderDestinations();
    renderOffers();
    renderReviews();
    renderFAQ();
    setupEventListeners();
    setMinimumDates();
    setupNavbar();
    setupDarkMode();
    setupScrollAnimations();
}

// ============================================================
// NAVBAR & SCROLL EFFECTS
// ============================================================

function setupNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileMenuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('mobile-active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('mobile-active');
        });
    });
}

// ============================================================
// DARK MODE TOGGLE
// ============================================================

function setupDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const isDarkMode = localStorage.getItem('darkMode') === 'true';

    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
}

// ============================================================
// SCROLL ANIMATIONS
// ============================================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Animate counters
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsSection.classList.contains('counted')) {
                    animateCounters();
                    statsSection.classList.add('counted');
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }
}

// ============================================================
// ANIMATED COUNTERS
// ============================================================

function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        let current = 0;
        const increment = target / 50;
        const timerInterval = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timerInterval);
            }
            counter.textContent = Math.floor(current).toLocaleString();
        }, 30);
    });
}

// ============================================================
// RENDER DESTINATIONS
// ============================================================

function renderDestinations() {
    const grid = document.getElementById('destinationsGrid');
    grid.innerHTML = destinationData.map(dest => `
        <div class="destination-card" data-aos="fade-up">
            <div class="destination-image">${dest.emoji}</div>
            <div class="destination-content">
                <div class="destination-header">
                    <h3 class="destination-name">${dest.name}</h3>
                    <div class="destination-rating">
                        <i class="fas fa-star"></i> ${dest.rating}
                    </div>
                </div>
                <p class="destination-duration">📅 ${dest.duration}</p>
                <p class="destination-description">${dest.description}</p>
                <div class="destination-meta">
                    <span class="destination-duration">
                        <i class="fas fa-globe"></i> Worldwide
                    </span>
                    <span class="destination-price">$${dest.price}</span>
                </div>
                <div class="destination-features">
                    ${dest.features.map(f => `<span class="destination-feature">${f}</span>`).join('')}
                </div>
                <button class="book-now-btn" onclick="selectPackage('${dest.name}', ${dest.price})">
                    Book Now
                </button>
            </div>
        </div>
    `).join('');
}

// ============================================================
// RENDER OFFERS
// ============================================================

function renderOffers() {
    const grid = document.getElementById('offersGrid');
    grid.innerHTML = offersData.map(offer => `
        <div class="offer-card" data-aos="fade-up">
            <div class="offer-badge">${offer.discount}</div>
            <div class="offer-image">${offer.emoji}</div>
            <div class="offer-body">
                <h3 class="offer-title">${offer.title}</h3>
                <p class="offer-description">${offer.description}</p>
                <div class="offer-discount">${offer.discount}</div>
                <div class="offer-footer">
                    <div class="offer-price">
                        <span class="offer-price-original">$${offer.originalPrice}</span>
                        <span class="offer-price-new">$${offer.newPrice}</span>
                    </div>
                    <button class="book-now-btn" onclick="selectPackage('${offer.title}', ${offer.newPrice})">Book</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================================
// RENDER REVIEWS
// ============================================================

function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    grid.innerHTML = reviewsData.map(review => `
        <div class="review-card" data-aos="fade-up">
            <div class="review-header">
                <div>
                    <div class="review-avatar">${review.avatar}</div>
                </div>
                <div class="review-rating">${review.rating}</div>
            </div>
            <div class="review-name">${review.name}</div>
            <div class="review-title">${review.title}</div>
            <p class="review-text">"${review.text}"</p>
        </div>
    `).join('');
}

// ============================================================
// RENDER FAQ
// ============================================================

function renderFAQ() {
    const container = document.getElementById('faqContainer');
    container.innerHTML = faqData.map((item, index) => `
        <div class="faq-item ${index === 0 ? 'active' : ''}" data-aos="fade-up">
            <div class="faq-question" onclick="toggleFAQ(this)">
                <span>${item.question}</span>
                <div class="faq-icon">
                    <i class="fas fa-chevron-down"></i>
                </div>
            </div>
            <div class="faq-answer">
                <div class="faq-answer-text">${item.answer}</div>
            </div>
        </div>
    `).join('');
}

// ============================================================
// FAQ TOGGLE
// ============================================================

function toggleFAQ(element) {
    const faqItem = element.parentElement;
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    faqItem.classList.toggle('active');
}

// ============================================================
// SEARCH FUNCTIONALITY
// ============================================================

function setupEventListeners() {
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBooking);
    }

    const packageType = document.getElementById('packageType');
    if (packageType) {
        packageType.addEventListener('change', updateBookingSummary);
    }

    document.querySelectorAll('input[type="checkbox"][name="insurance"], input[type="checkbox"][name="transportation"], input[type="checkbox"][name="meals"]').forEach(checkbox => {
        checkbox.addEventListener('change', updateBookingSummary);
    });

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletter);
    }
}

function handleSearch(event) {
    event.preventDefault();

    const destination = document.getElementById('destination').value;
    const departure = document.getElementById('departure').value;
    const returnDate = document.getElementById('return').value;
    const passengers = document.getElementById('passengers').value;

    if (new Date(departure) >= new Date(returnDate)) {
        showToast('Return date must be after departure date', 'error');
        return;
    }

    showToast(`Searching for ${passengers} passenger(s) to ${destination}...`, 'success');
    setTimeout(() => {
        document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

function selectPackage(title, price) {
    document.getElementById('destination2').value = title;
    const select = document.getElementById('packageType');
    
    for (let key in packagePrices) {
        if (packagePrices[key] === price) {
            select.value = key;
            break;
        }
    }
    
    updateBookingSummary();
    document.querySelector('.booking-section').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// BOOKING FORM
// ============================================================

function updateBookingSummary() {
    const packageType = document.getElementById('packageType').value;
    let packagePrice = 0;

    if (packageType && packagePrices[packageType]) {
        packagePrice = packagePrices[packageType];
    }

    let addonsPrice = 0;
    document.querySelectorAll('input[type="checkbox"]:checked').forEach(checkbox => {
        const value = checkbox.getAttribute('name');
        if (additionalCharges[value]) {
            addonsPrice += additionalCharges[value];
        }
    });

    const discount = Math.floor((packagePrice + addonsPrice) * 0.1);
    const totalPrice = packagePrice + addonsPrice - discount;

    document.getElementById('packagePrice').textContent = `$${packagePrice}`;
    document.getElementById('addonsPrice').textContent = `$${addonsPrice}`;
    document.getElementById('discountPrice').textContent = `-$${discount}`;
    document.getElementById('totalPrice').textContent = `$${totalPrice}`;
}

function handleBooking(event) {
    event.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const destination = document.getElementById('destination2').value;
    const departureDate = document.getElementById('departureDate').value;
    const packageType = document.getElementById('packageType').value;

    if (!firstName || !lastName || !email || !phone || !destination || !departureDate || !packageType) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }

    // Show loading state
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.classList.add('loading');

    setTimeout(() => {
        submitBtn.classList.remove('loading');
        
        showSuccessModal(`Booking confirmed! Check ${email} for details.`);
        document.getElementById('bookingForm').reset();
        updateBookingSummary();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
}

function handleNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    if (isValidEmail(email)) {
        showToast(`Successfully subscribed! Check ${email}`, 'success');
        event.target.reset();
    } else {
        showToast('Please enter a valid email address', 'error');
    }
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function setMinimumDates() {
    const today = new Date().toISOString().split('T')[0];
    const inputs = document.querySelectorAll('input[type="date"]');
    inputs.forEach(input => {
        input.min = today;
    });
}

// ============================================================
// NOTIFICATIONS
// ============================================================

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function showSuccessModal(message) {
    const modal = document.getElementById('successModal');
    document.getElementById('successMessage').textContent = message;
    modal.classList.add('show');
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('show');
}

// Close modal on background click
document.addEventListener('click', function(event) {
    const modal = document.getElementById('successModal');
    if (event.target === modal) {
        closeSuccessModal();
    }
});

// ============================================================
// APP STARTUP
// ============================================================

console.log('Premium TravelHub App Loaded! 🌍');
