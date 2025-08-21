// BikeRent Application JavaScript

class BikeRentApp {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'home';
        this.currentBike = null;
        this.bookings = [];
        this.bookingStep = 1;
        
        // Initialize data from provided JSON
        this.initializeData();
        
        // Initialize app
        this.init();
    }
    
    initializeData() {
        this.bikes = [
            {
                id: 1,
                name: "Honda Activa 6G",
                brand: "Honda",
                type: "Scooter",
                images: ["https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500", "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500"],
                hourlyRate: 50,
                dailyRate: 400,
                rating: 4.5,
                reviews: 120,
                features: ["Automatic", "110cc Engine", "Combi Brake", "LED Headlight"],
                description: "Perfect for city rides with excellent fuel efficiency and comfort.",
                location: "Mumbai, Maharashtra",
                available: true
            },
            {
                id: 2,
                name: "Royal Enfield Classic 350",
                brand: "Royal Enfield",
                type: "Cruiser",
                images: ["https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500", "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500"],
                hourlyRate: 120,
                dailyRate: 800,
                rating: 4.7,
                reviews: 95,
                features: ["350cc Engine", "Classic Design", "Electric Start", "Dual Channel ABS"],
                description: "Experience the thrill of riding a classic motorcycle with modern features.",
                location: "Delhi, Delhi",
                available: true
            },
            {
                id: 3,
                name: "TVS Apache RTR 160",
                brand: "TVS",
                type: "Sports",
                images: ["https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500", "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500"],
                hourlyRate: 80,
                dailyRate: 600,
                rating: 4.3,
                reviews: 75,
                features: ["160cc Engine", "Racing DNA", "LED Tail Light", "Digital Console"],
                description: "Sporty performance bike perfect for young enthusiasts.",
                location: "Bangalore, Karnataka",
                available: true
            },
            {
                id: 4,
                name: "Hero Splendor Plus",
                brand: "Hero",
                type: "Commuter",
                images: ["https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500", "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500"],
                hourlyRate: 40,
                dailyRate: 300,
                rating: 4.2,
                reviews: 200,
                features: ["97.2cc Engine", "High Fuel Efficiency", "Self Start", "Tubeless Tyres"],
                description: "Most trusted commuter bike with exceptional mileage.",
                location: "Pune, Maharashtra",
                available: false
            },
            {
                id: 5,
                name: "Bajaj Pulsar NS200",
                brand: "Bajaj",
                type: "Naked",
                images: ["https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500", "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500"],
                hourlyRate: 100,
                dailyRate: 700,
                rating: 4.6,
                reviews: 150,
                features: ["199.5cc Engine", "Liquid Cooled", "Perimeter Frame", "ABS"],
                description: "Powerful naked bike with aggressive styling and performance.",
                location: "Chennai, Tamil Nadu",
                available: true
            },
            {
                id: 6,
                name: "Yamaha FZ-S V3",
                brand: "Yamaha",
                type: "Street",
                images: ["https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500", "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500"],
                hourlyRate: 90,
                dailyRate: 650,
                rating: 4.4,
                reviews: 85,
                features: ["149cc Engine", "LED Headlight", "Single Channel ABS", "Bluetooth Connectivity"],
                description: "Stylish street bike with modern features and excellent build quality.",
                location: "Hyderabad, Telangana",
                available: true
            }
        ];
        
        this.locations = [
            "Mumbai, Maharashtra", "Delhi, Delhi", "Bangalore, Karnataka",
            "Pune, Maharashtra", "Chennai, Tamil Nadu", "Hyderabad, Telangana",
            "Kolkata, West Bengal", "Ahmedabad, Gujarat", "Jaipur, Rajasthan", "Surat, Gujarat"
        ];
        
        this.brands = ["Honda", "Royal Enfield", "TVS", "Hero", "Bajaj", "Yamaha", "KTM", "Suzuki"];
        this.types = ["Scooter", "Cruiser", "Sports", "Commuter", "Naked", "Street", "Adventure", "Touring"];
        
        this.testimonials = [
            {
                name: "Rahul Sharma",
                rating: 5,
                review: "Excellent service! Booked a Royal Enfield for weekend trip. Smooth booking process and well-maintained bike.",
                location: "Delhi"
            },
            {
                name: "Priya Patel",
                rating: 4,
                review: "Great platform for bike rentals. The Honda Activa I rented was in perfect condition. Highly recommended!",
                location: "Mumbai"
            },
            {
                name: "Amit Kumar",
                rating: 5,
                review: "Amazing experience! Quick delivery and pickup. The bike was exactly as shown in photos.",
                location: "Bangalore"
            }
        ];
        
        this.promoCodes = [
            { code: "FIRST20", discount: 20, description: "20% off on first booking", minAmount: 500 },
            { code: "WEEKEND10", discount: 10, description: "10% off on weekend bookings", minAmount: 300 }
        ];
        
        // Load persisted data
        this.loadPersistedData();
    }
    
    loadPersistedData() {
        try {
            const savedUser = localStorage.getItem('bikerent_user');
            if (savedUser) {
                this.currentUser = JSON.parse(savedUser);
            }
            
            const savedBookings = localStorage.getItem('bikerent_bookings');
            if (savedBookings) {
                this.bookings = JSON.parse(savedBookings);
            }
        } catch (e) {
            console.error('Error loading persisted data:', e);
        }
    }
    
    savePersistedData() {
        try {
            if (this.currentUser) {
                localStorage.setItem('bikerent_user', JSON.stringify(this.currentUser));
            }
            localStorage.setItem('bikerent_bookings', JSON.stringify(this.bookings));
        } catch (e) {
            console.error('Error saving persisted data:', e);
        }
    }
    
    init() {
        this.bindEvents();
        this.populateFilters();
        this.renderFeaturedBikes();
        this.renderTestimonials();
        this.updateAuthState();
        this.setMinDate();
    }
    
    bindEvents() {
        // Navigation
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToPage(link.dataset.page);
            });
        });
        
        // Mobile menu toggle
        const mobileToggle = document.getElementById('mobileMenuToggle');
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                document.getElementById('navMenu').classList.toggle('active');
            });
        }
        
        // Auth buttons
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const dashboardBtn = document.getElementById('dashboardBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        
        if (loginBtn) loginBtn.addEventListener('click', () => this.openModal('loginModal'));
        if (signupBtn) signupBtn.addEventListener('click', () => this.openModal('signupModal'));
        if (dashboardBtn) dashboardBtn.addEventListener('click', () => this.navigateToPage('dashboard'));
        if (logoutBtn) logoutBtn.addEventListener('click', () => this.logout());
        
        // Modal events
        this.bindModalEvents();
        
        // Search functionality
        const searchBtn = document.getElementById('searchBikes');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
        }
        
        // Filters
        this.bindFilterEvents();
        
        // Forms
        this.bindFormEvents();
        
        // Booking events
        this.bindBookingEvents();
        
        // Dashboard tabs
        this.bindDashboardEvents();
    }
    
    bindModalEvents() {
        // Modal close events - Fixed implementation
        document.querySelectorAll('.modal-close').forEach(element => {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.closeModal(modal.id);
                }
            });
        });
        
        // Modal overlay click events - Fixed implementation
        document.querySelectorAll('.modal-overlay').forEach(element => {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.closeModal(modal.id);
                }
            });
        });
        
        // Switch between login and signup
        const switchToSignup = document.getElementById('switchToSignup');
        const switchToLogin = document.getElementById('switchToLogin');
        
        if (switchToSignup) {
            switchToSignup.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal('loginModal');
                this.openModal('signupModal');
            });
        }
        
        if (switchToLogin) {
            switchToLogin.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal('signupModal');
                this.openModal('loginModal');
            });
        }
    }
    
    bindFilterEvents() {
        const filterElements = [
            'locationFilterSidebar', 'brandFilter', 'typeFilter', 
            'minPrice', 'maxPrice', 'availableOnly', 'sortBy'
        ];
        
        filterElements.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', () => this.applyFilters());
            }
        });
        
        // Price range labels
        const minPrice = document.getElementById('minPrice');
        const maxPrice = document.getElementById('maxPrice');
        
        if (minPrice) {
            minPrice.addEventListener('input', (e) => {
                const label = document.getElementById('minPriceLabel');
                if (label) label.textContent = `₹${e.target.value}`;
            });
        }
        
        if (maxPrice) {
            maxPrice.addEventListener('input', (e) => {
                const label = document.getElementById('maxPriceLabel');
                if (label) label.textContent = `₹${e.target.value}`;
            });
        }
        
        // Clear filters
        const clearFilters = document.getElementById('clearFilters');
        if (clearFilters) {
            clearFilters.addEventListener('click', () => this.clearFilters());
        }
    }
    
    bindFormEvents() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
        
        // Signup form
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignup();
            });
        }
        
        // Profile form
        const profileForm = document.getElementById('profileForm');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleProfileUpdate();
            });
        }
    }
    
    bindBookingEvents() {
        // Booking form steps
        const nextStep = document.getElementById('nextStep');
        const prevStep = document.getElementById('prevStep');
        const submitBooking = document.getElementById('submitBooking');
        
        if (nextStep) {
            nextStep.addEventListener('click', (e) => {
                e.preventDefault();
                this.nextBookingStep();
            });
        }
        
        if (prevStep) {
            prevStep.addEventListener('click', (e) => {
                e.preventDefault();
                this.prevBookingStep();
            });
        }
        
        // Booking form submission
        const bookingForm = document.getElementById('bookingForm');
        if (bookingForm) {
            bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleBooking();
            });
        }
        
        if (submitBooking) {
            submitBooking.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleBooking();
            });
        }
        
        // Promo code
        const applyPromo = document.getElementById('applyPromo');
        if (applyPromo) {
            applyPromo.addEventListener('click', (e) => {
                e.preventDefault();
                this.applyPromoCode();
            });
        }
        
        // Booking date changes
        const pickupDate = document.getElementById('bookingPickupDate');
        const returnDate = document.getElementById('bookingReturnDate');
        
        if (pickupDate) {
            pickupDate.addEventListener('change', () => this.updateBookingSummary());
        }
        
        if (returnDate) {
            returnDate.addEventListener('change', () => this.updateBookingSummary());
        }
    }
    
    bindDashboardEvents() {
        document.querySelectorAll('.dashboard-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.dataset.tab;
                this.switchDashboardTab(tabName);
            });
        });
        
        // Add bike button
        const addBikeBtn = document.getElementById('addBikeBtn');
        if (addBikeBtn) {
            addBikeBtn.addEventListener('click', () => this.showAddBikeForm());
        }
    }
    
    navigateToPage(page) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        
        // Show target page
        const targetPage = document.getElementById(page + 'Page');
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = page;
        }
        
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-page="${page}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // Page-specific actions
        if (page === 'bikes') {
            this.renderBikes();
        } else if (page === 'dashboard') {
            if (!this.currentUser) {
                this.openModal('loginModal');
                return;
            }
            this.renderDashboard();
        }
        
        // Close mobile menu
        const navMenu = document.getElementById('navMenu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }
    
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }
    
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
        
        // Reset booking form if closing booking modal
        if (modalId === 'bookingModal') {
            this.resetBookingForm();
        }
    }
    
    populateFilters() {
        // Location filters
        const locationSelects = ['locationFilter', 'locationFilterSidebar', 'bookingPickupLocation'];
        locationSelects.forEach(id => {
            const select = document.getElementById(id);
            if (select) {
                // Clear existing options (except first one)
                while (select.children.length > 1) {
                    select.removeChild(select.lastChild);
                }
                
                this.locations.forEach(location => {
                    const option = document.createElement('option');
                    option.value = location;
                    option.textContent = location;
                    select.appendChild(option);
                });
            }
        });
        
        // Brand filter
        const brandSelect = document.getElementById('brandFilter');
        if (brandSelect) {
            this.brands.forEach(brand => {
                const option = document.createElement('option');
                option.value = brand;
                option.textContent = brand;
                brandSelect.appendChild(option);
            });
        }
        
        // Type filter
        const typeSelect = document.getElementById('typeFilter');
        if (typeSelect) {
            this.types.forEach(type => {
                const option = document.createElement('option');
                option.value = type;
                option.textContent = type;
                typeSelect.appendChild(option);
            });
        }
    }
    
    renderFeaturedBikes() {
        const container = document.getElementById('featuredBikes');
        if (!container) return;
        
        const featuredBikes = this.bikes.filter(bike => bike.available).slice(0, 3);
        container.innerHTML = featuredBikes.map(bike => this.createBikeCard(bike)).join('');
    }
    
    renderTestimonials() {
        const container = document.getElementById('testimonialsContainer');
        if (!container) return;
        
        container.innerHTML = this.testimonials.map(testimonial => `
            <div class="testimonial">
                <div class="testimonial-rating">
                    ${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}
                </div>
                <p class="testimonial-text">"${testimonial.review}"</p>
                <div class="testimonial-author">
                    <span class="author-name">${testimonial.name}</span>
                    <span class="author-location">${testimonial.location}</span>
                </div>
            </div>
        `).join('');
    }
    
    createBikeCard(bike) {
        return `
            <div class="bike-card" onclick="app.showBikeDetail(${bike.id})">
                <div class="bike-image">
                    <i class="fas fa-motorcycle"></i>
                </div>
                <div class="bike-info">
                    <div class="bike-header">
                        <h3 class="bike-name">${bike.name}</h3>
                        <div class="bike-rating">
                            <span class="rating-stars">★</span>
                            <span>${bike.rating}</span>
                            <span>(${bike.reviews})</span>
                        </div>
                    </div>
                    <div class="bike-details">
                        <div class="bike-type">${bike.brand} • ${bike.type}</div>
                        <div class="bike-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${bike.location}
                        </div>
                    </div>
                    <div class="bike-pricing">
                        <div class="price-info">
                            <div class="hourly-rate">₹${bike.hourlyRate}/hour</div>
                            <div class="daily-rate">₹${bike.dailyRate}/day</div>
                        </div>
                        <div class="availability-badge ${bike.available ? 'available' : 'unavailable'}">
                            ${bike.available ? 'Available' : 'Not Available'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderBikes() {
        this.applyFilters();
    }
    
    applyFilters() {
        const location = document.getElementById('locationFilterSidebar')?.value || '';
        const brand = document.getElementById('brandFilter')?.value || '';
        const type = document.getElementById('typeFilter')?.value || '';
        const minPrice = parseInt(document.getElementById('minPrice')?.value || 0);
        const maxPrice = parseInt(document.getElementById('maxPrice')?.value || 200);
        const availableOnly = document.getElementById('availableOnly')?.checked || false;
        const sortBy = document.getElementById('sortBy')?.value || 'name';
        
        let filteredBikes = this.bikes.filter(bike => {
            return (!location || bike.location === location) &&
                   (!brand || bike.brand === brand) &&
                   (!type || bike.type === type) &&
                   (bike.hourlyRate >= minPrice && bike.hourlyRate <= maxPrice) &&
                   (!availableOnly || bike.available);
        });
        
        // Sort bikes
        filteredBikes.sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.hourlyRate - b.hourlyRate;
                case 'price-high':
                    return b.hourlyRate - a.hourlyRate;
                case 'rating':
                    return b.rating - a.rating;
                default:
                    return a.name.localeCompare(b.name);
            }
        });
        
        const container = document.getElementById('bikesGrid');
        const countElement = document.getElementById('bikesCount');
        
        if (container) {
            container.innerHTML = filteredBikes.map(bike => this.createBikeCard(bike)).join('');
        }
        
        if (countElement) {
            countElement.textContent = `${filteredBikes.length} bikes found`;
        }
    }
    
    clearFilters() {
        const locationFilter = document.getElementById('locationFilterSidebar');
        const brandFilter = document.getElementById('brandFilter');
        const typeFilter = document.getElementById('typeFilter');
        const minPrice = document.getElementById('minPrice');
        const maxPrice = document.getElementById('maxPrice');
        const minPriceLabel = document.getElementById('minPriceLabel');
        const maxPriceLabel = document.getElementById('maxPriceLabel');
        const availableOnly = document.getElementById('availableOnly');
        const sortBy = document.getElementById('sortBy');
        
        if (locationFilter) locationFilter.value = '';
        if (brandFilter) brandFilter.value = '';
        if (typeFilter) typeFilter.value = '';
        if (minPrice) minPrice.value = 0;
        if (maxPrice) maxPrice.value = 200;
        if (minPriceLabel) minPriceLabel.textContent = '₹0';
        if (maxPriceLabel) maxPriceLabel.textContent = '₹200';
        if (availableOnly) availableOnly.checked = true;
        if (sortBy) sortBy.value = 'name';
        
        this.applyFilters();
    }
    
    performSearch() {
        const location = document.getElementById('locationFilter')?.value;
        const pickupDate = document.getElementById('pickupDate')?.value;
        const returnDate = document.getElementById('returnDate')?.value;
        
        if (!pickupDate || !returnDate) {
            this.showToast('Please select pickup and return dates', 'warning');
            return;
        }
        
        if (new Date(pickupDate) >= new Date(returnDate)) {
            this.showToast('Return date must be after pickup date', 'error');
            return;
        }
        
        // Set filters and navigate to bikes page
        this.navigateToPage('bikes');
        if (location) {
            const locationFilter = document.getElementById('locationFilterSidebar');
            if (locationFilter) {
                locationFilter.value = location;
                this.applyFilters();
            }
        }
    }
    
    showBikeDetail(bikeId) {
        const bike = this.bikes.find(b => b.id === bikeId);
        if (!bike) return;
        
        this.currentBike = bike;
        
        const container = document.getElementById('bikeDetailContent');
        if (!container) return;
        
        container.innerHTML = `
            <div class="bike-detail-header">
                <div class="bike-detail-image">
                    <i class="fas fa-motorcycle"></i>
                </div>
                <div class="bike-detail-info">
                    <h1>${bike.name}</h1>
                    <div class="bike-detail-meta">
                        <span class="meta-item">${bike.brand}</span>
                        <span class="meta-item">${bike.type}</span>
                        <span class="meta-item">
                            <i class="fas fa-star" style="color: #fbbf24;"></i>
                            ${bike.rating} (${bike.reviews} reviews)
                        </span>
                        <span class="meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            ${bike.location}
                        </span>
                    </div>
                    <p>${bike.description}</p>
                    
                    <div class="bike-detail-pricing">
                        <div class="pricing-row">
                            <span>Hourly Rate:</span>
                            <span><strong>₹${bike.hourlyRate}/hour</strong></span>
                        </div>
                        <div class="pricing-row">
                            <span>Daily Rate:</span>
                            <span><strong>₹${bike.dailyRate}/day</strong></span>
                        </div>
                    </div>
                    
                    <div class="features-list">
                        ${bike.features.map(feature => `
                            <div class="feature-item">
                                <i class="fas fa-check"></i>
                                <span>${feature}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <button class="btn btn--primary btn--lg" onclick="app.openBookingModal(${bike.id})" 
                            ${!bike.available ? 'disabled' : ''}>
                        ${bike.available ? 'Book Now' : 'Not Available'}
                    </button>
                </div>
            </div>
            
            <div class="reviews-section">
                <div class="reviews-header">
                    <h2>Customer Reviews</h2>
                    <div class="rating-summary">
                        <span class="rating-stars">★</span>
                        <span>${bike.rating} out of 5</span>
                        <span>(${bike.reviews} reviews)</span>
                    </div>
                </div>
                <div class="reviews-list">
                    ${this.generateMockReviews(bike).map(review => `
                        <div class="review-item">
                            <div class="review-header">
                                <strong>${review.author}</strong>
                                <span class="rating-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
                            </div>
                            <p>${review.text}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        this.navigateToPage('bikeDetail');
    }
    
    generateMockReviews(bike) {
        const reviews = [
            { author: "John Doe", rating: 5, text: "Excellent bike! Very well maintained and smooth ride." },
            { author: "Sarah Smith", rating: 4, text: "Good experience overall. The bike was clean and fuel efficient." },
            { author: "Mike Johnson", rating: 5, text: "Perfect for city commuting. Would definitely rent again!" }
        ];
        return reviews.slice(0, Math.min(3, Math.ceil(bike.reviews / 40)));
    }
    
    openBookingModal(bikeId) {
        if (!this.currentUser) {
            this.openModal('loginModal');
            return;
        }
        
        const bike = this.bikes.find(b => b.id === bikeId);
        if (!bike) return;
        
        this.currentBike = bike;
        this.bookingStep = 1;
        this.resetBookingForm();
        this.updateBookingSummary();
        this.openModal('bookingModal');
    }
    
    resetBookingForm() {
        this.bookingStep = 1;
        
        // Reset step indicator
        document.querySelectorAll('.step-item').forEach(item => {
            item.classList.remove('active');
        });
        const firstStep = document.querySelector('.step-item[data-step="1"]');
        if (firstStep) firstStep.classList.add('active');
        
        // Reset step content
        document.querySelectorAll('.booking-step').forEach(step => {
            step.classList.remove('active');
        });
        const firstStepContent = document.querySelector('.booking-step[data-step="1"]');
        if (firstStepContent) firstStepContent.classList.add('active');
        
        // Reset buttons
        const prevStep = document.getElementById('prevStep');
        const nextStep = document.getElementById('nextStep');
        const submitBooking = document.getElementById('submitBooking');
        
        if (prevStep) prevStep.style.display = 'none';
        if (nextStep) nextStep.style.display = 'block';
        if (submitBooking) submitBooking.style.display = 'none';
        
        // Set minimum dates
        const now = new Date();
        const minDateTime = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour from now
        const pickupDateInput = document.getElementById('bookingPickupDate');
        if (pickupDateInput) {
            pickupDateInput.min = this.formatDateTimeLocal(minDateTime);
        }
    }
    
    nextBookingStep() {
        if (this.bookingStep < 3) {
            // Validate current step
            if (this.validateBookingStep()) {
                this.bookingStep++;
                this.updateBookingSteps();
            }
        }
    }
    
    prevBookingStep() {
        if (this.bookingStep > 1) {
            this.bookingStep--;
            this.updateBookingSteps();
        }
    }
    
    updateBookingSteps() {
        // Update step indicator
        document.querySelectorAll('.step-item').forEach(item => {
            item.classList.remove('active');
        });
        const activeStepIndicator = document.querySelector(`.step-item[data-step="${this.bookingStep}"]`);
        if (activeStepIndicator) activeStepIndicator.classList.add('active');
        
        // Update step content
        document.querySelectorAll('.booking-step').forEach(step => {
            step.classList.remove('active');
        });
        const activeStepContent = document.querySelector(`.booking-step[data-step="${this.bookingStep}"]`);
        if (activeStepContent) activeStepContent.classList.add('active');
        
        // Update buttons
        const prevStep = document.getElementById('prevStep');
        const nextStep = document.getElementById('nextStep');
        const submitBooking = document.getElementById('submitBooking');
        
        if (prevStep) prevStep.style.display = this.bookingStep > 1 ? 'block' : 'none';
        if (nextStep) nextStep.style.display = this.bookingStep < 3 ? 'block' : 'none';
        if (submitBooking) submitBooking.style.display = this.bookingStep === 3 ? 'block' : 'none';
        
        if (this.bookingStep === 3) {
            this.updatePaymentSummary();
        }
    }
    
    validateBookingStep() {
        if (this.bookingStep === 1) {
            const pickupDate = document.getElementById('bookingPickupDate')?.value;
            const returnDate = document.getElementById('bookingReturnDate')?.value;
            const pickupLocation = document.getElementById('bookingPickupLocation')?.value;
            
            if (!pickupDate || !returnDate || !pickupLocation) {
                this.showToast('Please fill all required fields', 'error');
                return false;
            }
            
            if (new Date(pickupDate) >= new Date(returnDate)) {
                this.showToast('Return date must be after pickup date', 'error');
                return false;
            }
            
            return true;
        } else if (this.bookingStep === 2) {
            const drivingLicense = document.getElementById('drivingLicense')?.files[0];
            const idProof = document.getElementById('idProof')?.files[0];
            
            if (!drivingLicense || !idProof) {
                this.showToast('Please upload all required documents', 'error');
                return false;
            }
            
            return true;
        }
        
        return true;
    }
    
    updateBookingSummary() {
        if (!this.currentBike) return;
        
        const pickupDate = document.getElementById('bookingPickupDate')?.value;
        const returnDate = document.getElementById('bookingReturnDate')?.value;
        
        if (!pickupDate || !returnDate) return;
        
        const pickup = new Date(pickupDate);
        const returnD = new Date(returnDate);
        const duration = (returnD - pickup) / (1000 * 60 * 60); // hours
        const days = Math.ceil(duration / 24);
        
        let cost = 0;
        if (duration <= 24) {
            cost = Math.ceil(duration) * this.currentBike.hourlyRate;
        } else {
            cost = days * this.currentBike.dailyRate;
        }
        
        const summary = document.getElementById('bookingSummary');
        if (summary) {
            summary.innerHTML = `
                <h4>Booking Summary</h4>
                <div class="summary-row">
                    <span>Bike:</span>
                    <span>${this.currentBike.name}</span>
                </div>
                <div class="summary-row">
                    <span>Duration:</span>
                    <span>${Math.ceil(duration)} hours (${days} days)</span>
                </div>
                <div class="summary-row">
                    <span>Rate:</span>
                    <span>₹${duration <= 24 ? this.currentBike.hourlyRate + '/hr' : this.currentBike.dailyRate + '/day'}</span>
                </div>
                <div class="summary-row total">
                    <span>Total Cost:</span>
                    <span>₹${cost}</span>
                </div>
            `;
        }
    }
    
    updatePaymentSummary() {
        this.updateBookingSummary();
        const bookingSummary = document.getElementById('bookingSummary');
        const paymentSummary = document.getElementById('paymentSummary');
        if (bookingSummary && paymentSummary) {
            paymentSummary.innerHTML = bookingSummary.innerHTML.replace('Booking Summary', 'Payment Summary');
        }
    }
    
    applyPromoCode() {
        const promoInput = document.getElementById('promoCode');
        if (!promoInput) return;
        
        const code = promoInput.value.trim().toUpperCase();
        
        const promo = this.promoCodes.find(p => p.code === code);
        if (!promo) {
            this.showToast('Invalid promo code', 'error');
            return;
        }
        
        // Calculate current total (simplified)
        const totalElement = document.querySelector('.summary-row.total span:last-child');
        if (!totalElement) return;
        
        const currentTotal = parseInt(totalElement.textContent.replace('₹', ''));
        
        if (currentTotal < promo.minAmount) {
            this.showToast(`Minimum order amount is ₹${promo.minAmount}`, 'error');
            return;
        }
        
        const discount = (currentTotal * promo.discount) / 100;
        const newTotal = currentTotal - discount;
        
        // Update payment summary
        const paymentSummary = document.getElementById('paymentSummary');
        if (paymentSummary) {
            paymentSummary.innerHTML += `
                <div class="summary-row" style="color: var(--color-success);">
                    <span>Discount (${promo.code}):</span>
                    <span>-₹${discount}</span>
                </div>
                <div class="summary-row total">
                    <span>Final Total:</span>
                    <span>₹${newTotal}</span>
                </div>
            `;
        }
        
        promoInput.disabled = true;
        const applyPromoBtn = document.getElementById('applyPromo');
        if (applyPromoBtn) applyPromoBtn.disabled = true;
        
        this.showToast('Promo code applied successfully!', 'success');
    }
    
    handleLogin() {
        const email = document.getElementById('loginEmail')?.value;
        const password = document.getElementById('loginPassword')?.value;
        
        // Simple validation for demo
        if (!email || !password) {
            this.showToast('Please fill all fields', 'error');
            return;
        }
        
        // Mock authentication
        this.currentUser = {
            id: Date.now(),
            name: email.split('@')[0],
            email: email,
            phone: '+91 98765 43210',
            type: 'customer',
            joinDate: new Date().toISOString()
        };
        
        this.savePersistedData();
        this.updateAuthState();
        this.closeModal('loginModal');
        this.showToast('Login successful!', 'success');
    }
    
    handleSignup() {
        const name = document.getElementById('signupName')?.value;
        const email = document.getElementById('signupEmail')?.value;
        const phone = document.getElementById('signupPhone')?.value;
        const password = document.getElementById('signupPassword')?.value;
        const userType = document.getElementById('userType')?.value;
        
        if (!name || !email || !phone || !password) {
            this.showToast('Please fill all fields', 'error');
            return;
        }
        
        // Mock registration
        this.currentUser = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            type: userType,
            joinDate: new Date().toISOString()
        };
        
        this.savePersistedData();
        this.updateAuthState();
        this.closeModal('signupModal');
        this.showToast('Account created successfully!', 'success');
    }
    
    handleProfileUpdate() {
        const name = document.getElementById('profileName')?.value;
        const email = document.getElementById('profileEmail')?.value;
        const phone = document.getElementById('profilePhone')?.value;
        
        if (this.currentUser) {
            this.currentUser.name = name;
            this.currentUser.email = email;
            this.currentUser.phone = phone;
            
            this.savePersistedData();
            this.showToast('Profile updated successfully!', 'success');
        }
    }
    
    handleBooking() {
        if (!this.validateBookingStep()) return;
        
        const pickupDate = document.getElementById('bookingPickupDate')?.value;
        const returnDate = document.getElementById('bookingReturnDate')?.value;
        const pickupLocation = document.getElementById('bookingPickupLocation')?.value;
        const paymentMethodElement = document.querySelector('input[name="paymentMethod"]:checked');
        
        if (!pickupDate || !returnDate || !pickupLocation || !paymentMethodElement) {
            this.showToast('Please complete all booking details', 'error');
            return;
        }
        
        const paymentMethod = paymentMethodElement.value;
        const pickup = new Date(pickupDate);
        const returnD = new Date(returnDate);
        const duration = (returnD - pickup) / (1000 * 60 * 60);
        const days = Math.ceil(duration / 24);
        
        let cost = 0;
        if (duration <= 24) {
            cost = Math.ceil(duration) * this.currentBike.hourlyRate;
        } else {
            cost = days * this.currentBike.dailyRate;
        }
        
        const booking = {
            id: Date.now(),
            bikeId: this.currentBike.id,
            bikeName: this.currentBike.name,
            userId: this.currentUser.id,
            pickupDate: pickupDate,
            returnDate: returnDate,
            pickupLocation: pickupLocation,
            totalCost: cost,
            duration: duration,
            paymentMethod: paymentMethod,
            status: 'confirmed',
            bookingDate: new Date().toISOString()
        };
        
        this.bookings.push(booking);
        this.savePersistedData();
        
        this.closeModal('bookingModal');
        this.showToast('Booking confirmed successfully!', 'success');
        
        // Navigate to dashboard
        setTimeout(() => {
            this.navigateToPage('dashboard');
        }, 1000);
    }
    
    logout() {
        this.currentUser = null;
        localStorage.removeItem('bikerent_user');
        this.updateAuthState();
        this.navigateToPage('home');
        this.showToast('Logged out successfully', 'success');
    }
    
    updateAuthState() {
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const userMenu = document.getElementById('userMenu');
        const adminTab = document.getElementById('adminTab');
        
        if (this.currentUser) {
            if (loginBtn) loginBtn.style.display = 'none';
            if (signupBtn) signupBtn.style.display = 'none';
            if (userMenu) userMenu.classList.remove('hidden');
            
            // Show admin tab for owners
            if (this.currentUser.type === 'owner' && adminTab) {
                adminTab.style.display = 'block';
            }
            
            // Populate profile form
            this.populateProfileForm();
        } else {
            if (loginBtn) loginBtn.style.display = 'block';
            if (signupBtn) signupBtn.style.display = 'block';
            if (userMenu) userMenu.classList.add('hidden');
            
            if (adminTab) {
                adminTab.style.display = 'none';
            }
        }
    }
    
    populateProfileForm() {
        if (!this.currentUser) return;
        
        const nameField = document.getElementById('profileName');
        const emailField = document.getElementById('profileEmail');
        const phoneField = document.getElementById('profilePhone');
        
        if (nameField) nameField.value = this.currentUser.name || '';
        if (emailField) emailField.value = this.currentUser.email || '';
        if (phoneField) phoneField.value = this.currentUser.phone || '';
    }
    
    renderDashboard() {
        this.renderBookings();
        this.renderAdminPanel();
    }
    
    renderBookings() {
        if (!this.currentUser) return;
        
        const userBookings = this.bookings.filter(b => b.userId === this.currentUser.id);
        const activeBookings = userBookings.filter(b => new Date(b.returnDate) > new Date());
        const pastBookings = userBookings.filter(b => new Date(b.returnDate) <= new Date());
        
        const activeContainer = document.getElementById('activeBookings');
        const historyContainer = document.getElementById('bookingHistory');
        
        if (activeContainer) {
            activeContainer.innerHTML = activeBookings.length ? 
                activeBookings.map(booking => this.createBookingCard(booking, true)).join('') :
                '<p style="text-align: center; color: var(--color-text-secondary);">No active bookings</p>';
        }
        
        if (historyContainer) {
            historyContainer.innerHTML = pastBookings.length ? 
                pastBookings.map(booking => this.createBookingCard(booking, false)).join('') :
                '<p style="text-align: center; color: var(--color-text-secondary);">No booking history</p>';
        }
    }
    
    createBookingCard(booking, isActive) {
        const bike = this.bikes.find(b => b.id === booking.bikeId);
        if (!bike) return '';
        
        const pickupDate = new Date(booking.pickupDate);
        const returnDate = new Date(booking.returnDate);
        
        return `
            <div class="booking-item">
                <div class="booking-bike-image">
                    <i class="fas fa-motorcycle"></i>
                </div>
                <div class="booking-details">
                    <h4>${booking.bikeName}</h4>
                    <div class="booking-meta">
                        <span><i class="fas fa-calendar"></i> ${pickupDate.toLocaleDateString()}</span>
                        <span><i class="fas fa-clock"></i> ${Math.ceil(booking.duration)} hours</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${booking.pickupLocation}</span>
                    </div>
                    <div class="status ${booking.status}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</div>
                </div>
                <div class="booking-actions">
                    <div class="booking-price">₹${booking.totalCost}</div>
                    ${isActive ? `
                        <button class="btn btn--outline btn--sm">Track Booking</button>
                        <button class="btn btn--secondary btn--sm">Contact Support</button>
                    ` : `
                        <button class="btn btn--outline btn--sm">Download Receipt</button>
                        <button class="btn btn--secondary btn--sm">Rate & Review</button>
                    `}
                </div>
            </div>
        `;
    }
    
    switchDashboardTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.dashboard-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeTab) activeTab.classList.add('active');
        
        // Update tab content
        document.querySelectorAll('.dashboard-content').forEach(content => {
            content.classList.remove('active');
        });
        const activeContent = document.getElementById(tabName + 'Tab');
        if (activeContent) activeContent.classList.add('active');
        
        if (tabName === 'admin') {
            this.renderAdminPanel();
        }
    }
    
    renderAdminPanel() {
        if (!this.currentUser || this.currentUser.type !== 'owner') return;
        
        // Update stats
        const totalBikesEl = document.getElementById('totalBikes');
        const totalActiveBookingsEl = document.getElementById('totalActiveBookings');
        const todayRevenueEl = document.getElementById('todayRevenue');
        
        if (totalBikesEl) totalBikesEl.textContent = this.bikes.length;
        if (totalActiveBookingsEl) totalActiveBookingsEl.textContent = this.bookings.filter(b => new Date(b.returnDate) > new Date()).length;
        if (todayRevenueEl) todayRevenueEl.textContent = `₹${this.calculateTodayRevenue()}`;
        
        // Render admin bikes list
        const adminBikesList = document.getElementById('adminBikesList');
        if (adminBikesList) {
            adminBikesList.innerHTML = this.bikes.map(bike => `
                <div class="admin-bike-item" style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-12); border: 1px solid var(--color-border); border-radius: var(--radius-base); margin-bottom: var(--space-8);">
                    <div>
                        <h4>${bike.name}</h4>
                        <p style="color: var(--color-text-secondary); margin: 0;">${bike.brand} • ${bike.type} • ₹${bike.hourlyRate}/hr</p>
                    </div>
                    <div style="display: flex; gap: var(--space-8); align-items: center;">
                        <button class="btn btn--outline btn--sm">Edit</button>
                        <button class="btn btn--secondary btn--sm">Delete</button>
                        <div class="availability-badge ${bike.available ? 'available' : 'unavailable'}">
                            ${bike.available ? 'Available' : 'Unavailable'}
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
    
    calculateTodayRevenue() {
        const today = new Date().toDateString();
        return this.bookings
            .filter(b => new Date(b.bookingDate).toDateString() === today)
            .reduce((total, booking) => total + booking.totalCost, 0);
    }
    
    showAddBikeForm() {
        this.showToast('Add bike functionality would open a form here', 'info');
    }
    
    setMinDate() {
        const today = new Date().toISOString().split('T')[0];
        const pickupDate = document.getElementById('pickupDate');
        const returnDate = document.getElementById('returnDate');
        
        if (pickupDate) pickupDate.min = today;
        if (returnDate) returnDate.min = today;
    }
    
    formatDateTimeLocal(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    }
    
    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        if (!toast || !toastMessage) return;
        
        toast.className = `toast ${type}`;
        toastMessage.textContent = message;
        toast.classList.remove('hidden');
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
        
        // Close button
        const closeBtn = document.getElementById('toastClose');
        if (closeBtn) {
            closeBtn.onclick = () => {
                toast.classList.add('hidden');
            };
        }
    }
}

// Initialize the application
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new BikeRentApp();
});