// ===== Healthcare Providers Data (15 hospitals/clinics in Lebanon) =====
const healthcareProviders = [
    {
        id: 1,
        name: "American University of Beirut Medical Center",
        type: "hospital",
        city: "Beirut",
        address: "Bliss Street, Hamra",
        lat: 33.8998,
        lng: 35.4789,
        phone: "+961 1 350000"
    },
    {
        id: 2,
        name: "Hotel Dieu de France Hospital",
        type: "hospital",
        city: "Beirut",
        address: "Alfred Naccache Street, Achrafieh",
        lat: 33.8894,
        lng: 35.5130,
        phone: "+961 1 615300"
    },
    {
        id: 3,
        name: "Saint George Hospital University Medical Center",
        type: "hospital",
        city: "Beirut",
        address: "Achrafieh",
        lat: 33.8850,
        lng: 35.5140,
        phone: "+961 1 441000"
    },
    {
        id: 4,
        name: "Clemenceau Medical Center",
        type: "hospital",
        city: "Beirut",
        address: "Clemenceau Street",
        lat: 33.8938,
        lng: 35.4892,
        phone: "+961 1 372888"
    },
    {
        id: 5,
        name: "Mount Lebanon Hospital",
        type: "hospital",
        city: "Hazmieh",
        address: "Hazmieh Main Road",
        lat: 33.8578,
        lng: 35.5356,
        phone: "+961 5 457111"
    },
    {
        id: 6,
        name: "Rizk Hospital",
        type: "hospital",
        city: "Beirut",
        address: "Achrafieh",
        lat: 33.8865,
        lng: 35.5125,
        phone: "+961 1 200800"
    },
    {
        id: 7,
        name: "Rafik Hariri University Hospital",
        type: "hospital",
        city: "Beirut",
        address: "Jnah",
        lat: 33.8520,
        lng: 35.4740,
        phone: "+961 1 830000"
    },
    {
        id: 8,
        name: "Keserwan Medical Center",
        type: "hospital",
        city: "Jounieh",
        address: "Ghazir Highway",
        lat: 33.9820,
        lng: 35.6210,
        phone: "+961 9 930000"
    },
    {
        id: 9,
        name: "Hammoud Hospital University Medical Center",
        type: "hospital",
        city: "Saida",
        address: "Saida Main Street",
        lat: 33.5600,
        lng: 35.3710,
        phone: "+961 7 720720"
    },
    {
        id: 10,
        name: "Nini Hospital",
        type: "hospital",
        city: "Tripoli",
        address: "Tripoli Boulevard",
        lat: 34.4370,
        lng: 35.8497,
        phone: "+961 6 433333"
    },
    {
        id: 11,
        name: "Medica Plus Clinic",
        type: "clinic",
        city: "Beirut",
        address: "Verdun Street",
        lat: 33.8780,
        lng: 35.4820,
        phone: "+961 1 787878"
    },
    {
        id: 12,
        name: "HealthFirst Medical Center",
        type: "clinic",
        city: "Jounieh",
        address: "Kaslik",
        lat: 33.9720,
        lng: 35.6150,
        phone: "+961 9 640640"
    },
    {
        id: 13,
        name: "Bekaa Medical Center",
        type: "clinic",
        city: "Zahleh",
        address: "Zahleh Main Road",
        lat: 33.8470,
        lng: 35.9020,
        phone: "+961 8 800800"
    },
    {
        id: 14,
        name: "North Care Polyclinic",
        type: "clinic",
        city: "Tripoli",
        address: "Mina Road",
        lat: 34.4420,
        lng: 35.8320,
        phone: "+961 6 381381"
    },
    {
        id: 15,
        name: "South Medical Diagnostic Center",
        type: "clinic",
        city: "Tyre",
        address: "Tyre Center",
        lat: 33.2710,
        lng: 35.2020,
        phone: "+961 7 741741"
    }
];

// ===== Insurance Pricing Data =====
const insurancePricing = {
    "0-5": { MUT: 280, A: 520 },
    "6-18": { MUT: 320, A: 580 },
    "19-25": { MUT: 380, A: 680 },
    "26-40": { MUT: 450, A: 850 },
    "41-55": { MUT: 580, A: 1050 },
    "56-64": { MUT: 750, A: 1350 },
    "65-75": { MUT: 980, A: 1750 },
    "76-85": { MUT: 1250, A: 2200 }
};

// ===== Global Variables =====
let map;
let markers = [];
let currentAgeGroup = "26-40";
let currentPlanClass = "MUT";
let currentSubscriptionType = "single";
let isLoggedIn = false;

// ===== Initialize Application =====
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initMap();
    initProvidersList();
    initCounterAnimation();
    initScrollEffects();
    calculatePremium();
});

// ===== Particle Animation =====
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// ===== Map Initialization =====
function initMap() {
    const mapContainer = document.getElementById('lebanon-map');
    
    if (!mapContainer) {
        console.error('Map container not found');
        return;
    }

    // Check if Leaflet is loaded
    if (typeof L === 'undefined') {
        console.error('Leaflet library not loaded');
        mapContainer.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #94A3B8;"><p>Map loading... Please check your internet connection.</p></div>';
        return;
    }

    try {
        // Center on Lebanon
        map = L.map('lebanon-map', {
            center: [33.8547, 35.8623],
            zoom: 8,
            zoomControl: true,
            scrollWheelZoom: true
        });

        // Add tile layer with dark theme
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(map);

        // Add markers for all providers
        addMarkers(healthcareProviders);

        // Fix map display issues by invalidating size after load
        setTimeout(() => {
            map.invalidateSize();
        }, 100);

        // Also invalidate when scrolling to the map section
        const mapSection = document.getElementById('map');
        if (mapSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && map) {
                        map.invalidateSize();
                    }
                });
            }, { threshold: 0.1 });
            observer.observe(mapSection);
        }

        console.log('Map initialized successfully with', healthcareProviders.length, 'providers');
    } catch (error) {
        console.error('Error initializing map:', error);
        mapContainer.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #94A3B8;"><p>Error loading map. Please refresh the page.</p></div>';
    }
}

function addMarkers(providers) {
    // Clear existing markers
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];

    providers.forEach(provider => {
        const iconColor = provider.type === 'hospital' ? '#F43F5E' : '#06B6D4';
        const iconHtml = `
            <div style="
                background: ${iconColor};
                width: 30px;
                height: 30px;
                border-radius: 50%;
                border: 3px solid white;
                box-shadow: 0 2px 10px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
            ">
                <i class="fas fa-${provider.type === 'hospital' ? 'hospital' : 'clinic-medical'}" style="color: white; font-size: 12px;"></i>
            </div>
        `;

        const icon = L.divIcon({
            html: iconHtml,
            className: 'custom-div-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });

        const marker = L.marker([provider.lat, provider.lng], { icon })
            .addTo(map)
            .bindPopup(`
                <div style="min-width: 200px;">
                    <h4 style="margin: 0 0 8px 0; color: #fff;">${provider.name}</h4>
                    <p style="margin: 0 0 4px 0; font-size: 12px; color: #94A3B8;">
                        <i class="fas fa-map-marker-alt" style="margin-right: 5px;"></i>${provider.address}
                    </p>
                    <p style="margin: 0 0 4px 0; font-size: 12px; color: #94A3B8;">
                        <i class="fas fa-phone" style="margin-right: 5px;"></i>${provider.phone}
                    </p>
                    <span style="
                        display: inline-block;
                        padding: 4px 8px;
                        border-radius: 50px;
                        font-size: 11px;
                        background: ${provider.type === 'hospital' ? 'rgba(244, 63, 94, 0.2)' : 'rgba(6, 182, 212, 0.2)'};
                        color: ${provider.type === 'hospital' ? '#F43F5E' : '#06B6D4'};
                    ">${provider.type.charAt(0).toUpperCase() + provider.type.slice(1)}</span>
                </div>
            `);

        markers.push(marker);
    });
}

function initProvidersList() {
    const listContainer = document.getElementById('providers-list');
    listContainer.innerHTML = '';

    healthcareProviders.forEach(provider => {
        const item = document.createElement('div');
        item.className = 'provider-item';
        item.dataset.type = provider.type;
        item.innerHTML = `
            <h4><i class="fas fa-${provider.type === 'hospital' ? 'hospital' : 'clinic-medical'}"></i> ${provider.name}</h4>
            <p>${provider.city} - ${provider.address}</p>
            <span class="provider-type ${provider.type}">${provider.type.charAt(0).toUpperCase() + provider.type.slice(1)}</span>
        `;
        item.onclick = () => focusOnProvider(provider);
        listContainer.appendChild(item);
    });
}

function focusOnProvider(provider) {
    map.setView([provider.lat, provider.lng], 14);
    
    // Find and open the marker popup
    const markerIndex = healthcareProviders.findIndex(p => p.id === provider.id);
    if (markerIndex !== -1 && markers[markerIndex]) {
        markers[markerIndex].openPopup();
    }
}

function filterProviders(type) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter list
    const items = document.querySelectorAll('.provider-item');
    items.forEach(item => {
        if (type === 'all' || item.dataset.type === type) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });

    // Filter markers
    if (type === 'all') {
        addMarkers(healthcareProviders);
    } else {
        const filtered = healthcareProviders.filter(p => p.type === type);
        addMarkers(filtered);
    }
}

// ===== Counter Animation =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.count);
        const count = parseInt(counter.innerText);
        const increment = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => animateCounter(counter), 10);
        } else {
            counter.innerText = target.toLocaleString() + (target > 1000 ? '+' : '+');
        }
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ===== Scroll Effects =====
function initScrollEffects() {
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        }
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    });
}

// ===== Age Group Selection =====
function selectAge(button) {
    document.querySelectorAll('.age-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    currentAgeGroup = button.dataset.age;
    updatePlanPrices();
}

function updatePlanPrices() {
    const prices = insurancePricing[currentAgeGroup];
    document.getElementById('mut-price').textContent = prices.MUT;
    document.getElementById('a-price').textContent = prices.A;
}

// ===== Plan Selection =====
function selectPlan(planClass) {
    currentPlanClass = planClass;
    
    // Show enrollment modal
    openEnrollModal();
}

// ===== Calculator Functions =====
function toggleSubscription(button) {
    document.querySelectorAll('.toggle-group .toggle-btn').forEach(btn => {
        if (btn.parentElement === button.parentElement) {
            btn.classList.remove('active');
        }
    });
    button.classList.add('active');
    
    currentSubscriptionType = button.dataset.value;
    
    const familyGroup = document.getElementById('family-members-group');
    if (currentSubscriptionType === 'family') {
        familyGroup.style.display = 'block';
    } else {
        familyGroup.style.display = 'none';
    }
    
    calculatePremium();
}

function toggleClass(button) {
    document.querySelectorAll('.toggle-group .toggle-btn').forEach(btn => {
        if (btn.parentElement === button.parentElement) {
            btn.classList.remove('active');
        }
    });
    button.classList.add('active');
    
    currentPlanClass = button.dataset.value;
    calculatePremium();
}

function calculatePremium() {
    const ageGroup = document.getElementById('calc-age').value;
    const basePrice = insurancePricing[ageGroup][currentPlanClass];
    
    let total = basePrice;
    let breakdown = [];
    
    breakdown.push({ label: 'Base Premium (' + currentPlanClass + ')', amount: basePrice });
    
    // Family multiplier
    if (currentSubscriptionType === 'family') {
        const members = parseInt(document.getElementById('family-members').value) || 2;
        const familyMultiplier = 1 + (members - 1) * 0.6; // 60% per additional member
        const familyAddition = Math.round(basePrice * familyMultiplier) - basePrice;
        total += familyAddition;
        breakdown.push({ label: `Family (${members} members)`, amount: '+$' + familyAddition });
    }
    
    // Add-ons
    if (document.getElementById('addon-dental').checked) {
        total += 75;
        breakdown.push({ label: 'Dental Coverage', amount: '+$75' });
    }
    
    if (document.getElementById('addon-vision').checked) {
        total += 50;
        breakdown.push({ label: 'Vision Care', amount: '+$50' });
    }
    
    if (document.getElementById('addon-travel').checked) {
        total += 100;
        breakdown.push({ label: 'Extended Travel', amount: '+$100' });
    }
    
    // Update display
    document.getElementById('total-premium').textContent = total;
    document.getElementById('monthly-premium').textContent = (total / 12).toFixed(2);
    
    // Update breakdown
    const breakdownContainer = document.getElementById('result-breakdown');
    breakdownContainer.innerHTML = breakdown.map(item => `
        <div class="breakdown-item">
            <span>${item.label}</span>
            <span>${typeof item.amount === 'number' ? '$' + item.amount : item.amount}</span>
        </div>
    `).join('');
}

// ===== Modal Functions =====
function openDashboard() {
    document.getElementById('dashboard-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDashboard() {
    document.getElementById('dashboard-modal').classList.remove('active');
    document.body.style.overflow = '';
}

function openLoginModal() {
    document.getElementById('login-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.remove('active');
    document.body.style.overflow = '';
}

function openEnrollModal() {
    document.getElementById('enroll-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeEnrollModal() {
    document.getElementById('enroll-modal').classList.remove('active');
    document.body.style.overflow = '';
}

function openClaimModal() {
    alert('Claim submission form would open here');
}

// ===== Dashboard Tab Navigation =====
function showDashboardTab(tabName) {
    // Update nav
    document.querySelectorAll('.dashboard-nav a').forEach(link => {
        link.classList.remove('active');
    });
    event.target.closest('a').classList.add('active');
    
    // Update tabs
    document.querySelectorAll('.dashboard-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById('tab-' + tabName).classList.add('active');
}

// ===== Login Handler =====
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simulate login (in real app, this would make an API call)
    if (email && password) {
        isLoggedIn = true;
        closeLoginModal();
        openDashboard();
    }
}

// ===== Navigation Functions =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleMobileMenu() {
    // Mobile menu toggle logic (would expand nav on mobile)
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-open');
}

// ===== Close modals on overlay click =====
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// ===== Close modals on escape key =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// ===== Smooth scroll for nav links =====
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// ===== Chatbot Functions =====
const chatbotResponses = {
    "what plans do you offer?": {
        text: "We offer two main insurance plans:\n\n🛡️ **Class MUT** - Essential coverage with hospital coverage up to $50,000, ambulatory care, and 31-day travel coverage.\n\n👑 **Class A** - Premium protection with hospital coverage up to $100,000, full ambulatory care, dental coverage, and 60-day travel coverage.\n\nBoth plans include free newborn coverage, family assistance, and scholarship benefits!",
        followUp: ["Tell me more about Class A", "Tell me more about Class MUT", "How much does it cost?"]
    },
    "what is class a vs class mut?": {
        text: "Great question! Here's the difference:\n\n**Class MUT (Essential)**\n• Hospital coverage: $50,000\n• Travel coverage: 31 days\n• Basic ambulatory care\n• Starting from $280/year\n\n**Class A (Premium)**\n• Hospital coverage: $100,000\n• Travel coverage: 60 days\n• Full ambulatory + dental\n• Premium hospital rooms\n• Starting from $520/year\n\nClass A is recommended for comprehensive protection!",
        followUp: ["How do I enroll?", "What does it cover?", "Show me prices by age"]
    },
    "how much does insurance cost?": {
        text: "Our pricing depends on your age group and plan:\n\n📊 **Sample Prices (Annual)**\n\nAge 26-40:\n• Class MUT: $450/year\n• Class A: $850/year\n\nAge 41-55:\n• Class MUT: $580/year\n• Class A: $1,050/year\n\nAge 65-75:\n• Class MUT: $980/year\n• Class A: $1,750/year\n\n💡 You can pay in 8 monthly installments with 0% interest!",
        followUp: ["Show all age prices", "How do I enroll?", "What's included?"]
    },
    "what does the insurance cover?": {
        text: "Our insurance covers a wide range of medical needs:\n\n🏥 **Hospitalization** - Surgery, room & board, ICU\n\n🩺 **Ambulatory Care** - Doctor visits, lab tests, X-rays\n\n✈️ **Travel Insurance** - Medical emergencies abroad\n\n👶 **Maternity** - Prenatal care & delivery\n\n🦷 **Dental** (Class A) - Cleanings, fillings, extractions\n\n👁️ **Vision** (Add-on) - Eye exams & glasses\n\nPlus: Free newborn coverage, marriage gift, and scholarship benefits!",
        followUp: ["What plans do you offer?", "How do I enroll?", "Find a hospital"]
    },
    "how do i enroll?": {
        text: "Enrolling is easy! Here's how:\n\n1️⃣ **Choose your plan** - Class MUT or Class A\n\n2️⃣ **Calculate your premium** - Use our calculator on the website\n\n3️⃣ **Fill out the form** - Click 'Enroll Now' and provide your details\n\n4️⃣ **Make payment** - Pay annually or in 8 monthly installments\n\n5️⃣ **Get your card** - Receive your digital insurance card instantly!\n\nWould you like me to help you get started?",
        followUp: ["Take me to calculator", "What documents do I need?", "Contact support"]
    },
    "tell me more about class a": {
        text: "**Class A - Premium Protection** 👑\n\nOur top-tier plan includes:\n\n✅ Hospital coverage up to $100,000\n✅ Full ambulatory care coverage\n✅ Extended travel insurance (60 days)\n✅ Dental coverage included\n✅ Premium/private hospital rooms\n✅ Free newborn coverage\n✅ Family assistance program\n✅ Children's scholarship benefits\n\nPrices start at $520/year for ages 0-5 and vary by age group.",
        followUp: ["How much for my age?", "How do I enroll?", "Compare with Class MUT"]
    },
    "tell me more about class mut": {
        text: "**Class MUT - Essential Coverage** 🛡️\n\nOur most popular plan includes:\n\n✅ Hospital coverage up to $50,000\n✅ Basic ambulatory care\n✅ Travel insurance (31 days)\n✅ Free newborn coverage\n✅ Family assistance program\n✅ Children's scholarship benefits\n\n❌ Does not include dental\n❌ Standard hospital rooms only\n\nPrices start at $280/year - great value for essential protection!",
        followUp: ["How much for my age?", "How do I enroll?", "Compare with Class A"]
    },
    "show all age prices": {
        text: "Here are all our prices by age group:\n\n**Class MUT / Class A**\n\n👶 0-5 years: $280 / $520\n🧒 6-18 years: $320 / $580\n🎓 19-25 years: $380 / $680\n👨 26-40 years: $450 / $850\n👔 41-55 years: $580 / $1,050\n👴 56-64 years: $750 / $1,350\n🧓 65-75 years: $980 / $1,750\n❤️ 76-85 years: $1,250 / $2,200\n\nFamily plans get discounts! Use our calculator for exact quotes.",
        followUp: ["Take me to calculator", "How do I enroll?", "What's included?"]
    },
    "find a hospital": {
        text: "We have an extensive network of 500+ providers across Lebanon! 🏥\n\nSome of our partner hospitals:\n\n• American University of Beirut Medical Center\n• Hotel Dieu de France Hospital\n• Saint George Hospital\n• Clemenceau Medical Center\n• Mount Lebanon Hospital\n• Rizk Hospital\n• And many more!\n\nCheck our interactive map in the 'Network' section to find providers near you.",
        followUp: ["Show me the map", "What plans do you offer?", "How do I enroll?"]
    },
    "contact support": {
        text: "We're here to help! 📞\n\n**Contact Options:**\n\n📱 Phone: +961 9 225547\n📱 Zahle Office: +961 8 825546\n📧 Email: info@cmsm.org.lb\n\n🕐 **Office Hours:**\nMonday - Friday: 8:30 AM - 3:00 PM\n\n📍 **Location:**\nZouk Mosbeh - Adonis\n\nOur team is happy to assist with any questions!",
        followUp: ["What plans do you offer?", "How do I enroll?", "Find a hospital"]
    },
    "default": {
        text: "I'm not sure I understood that. Here are some things I can help you with:\n\n• Information about our insurance plans\n• Pricing and coverage details\n• How to enroll\n• Finding healthcare providers\n• Contact information\n\nPlease try one of the options below or rephrase your question!",
        followUp: ["What plans do you offer?", "How much does it cost?", "How do I enroll?"]
    }
};

let chatbotOpen = false;

function toggleChatbot() {
    const chatWindow = document.getElementById('chatbot-window');
    const badge = document.querySelector('.chat-badge');
    
    chatbotOpen = !chatbotOpen;
    
    if (chatbotOpen) {
        chatWindow.classList.add('active');
        badge.style.display = 'none';
        document.getElementById('chat-input').focus();
    } else {
        chatWindow.classList.remove('active');
    }
}

function sendQuickReply(text) {
    sendMessage(text);
}

function sendMessage(text) {
    const input = document.getElementById('chat-input');
    const message = text || input.value.trim();
    
    if (!message) return;
    
    // Clear input
    input.value = '';
    
    // Hide quick replies
    const quickReplies = document.getElementById('quick-replies');
    if (quickReplies) {
        quickReplies.style.display = 'none';
    }
    
    // Add user message
    addMessage(message, 'user');
    
    // Show typing indicator
    showTypingIndicator();
    
    // Get bot response after delay
    setTimeout(() => {
        removeTypingIndicator();
        const response = getBotResponse(message);
        addMessage(response.text, 'bot', response.followUp);
    }, 1000 + Math.random() * 500);
}

function addMessage(text, sender, followUp = null) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Convert markdown-style formatting to HTML
    let formattedText = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${sender === 'bot' ? 'robot' : 'user'}"></i>
        </div>
        <div class="message-content">
            <p>${formattedText}</p>
            <span class="message-time">${timeString}</span>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    
    // Add follow-up quick replies for bot messages
    if (sender === 'bot' && followUp && followUp.length > 0) {
        const quickRepliesDiv = document.createElement('div');
        quickRepliesDiv.className = 'quick-replies';
        quickRepliesDiv.innerHTML = followUp.map(reply => 
            `<button onclick="sendQuickReply('${reply}')">${reply}</button>`
        ).join('');
        messagesContainer.appendChild(quickRepliesDiv);
    }
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatbot-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot typing-message';
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const typingMessage = document.querySelector('.typing-message');
    if (typingMessage) {
        typingMessage.remove();
    }
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase().trim();
    
    // Check for exact or close matches
    for (const [key, value] of Object.entries(chatbotResponses)) {
        if (key === 'default') continue;
        if (lowerMessage.includes(key) || key.includes(lowerMessage)) {
            return value;
        }
    }
    
    // Check for keyword matches
    if (lowerMessage.includes('plan') || lowerMessage.includes('offer')) {
        return chatbotResponses["what plans do you offer?"];
    }
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('much')) {
        return chatbotResponses["how much does insurance cost?"];
    }
    if (lowerMessage.includes('cover') || lowerMessage.includes('include') || lowerMessage.includes('benefit')) {
        return chatbotResponses["what does the insurance cover?"];
    }
    if (lowerMessage.includes('enroll') || lowerMessage.includes('sign up') || lowerMessage.includes('join') || lowerMessage.includes('register')) {
        return chatbotResponses["how do i enroll?"];
    }
    if (lowerMessage.includes('class a') && !lowerMessage.includes('mut')) {
        return chatbotResponses["tell me more about class a"];
    }
    if (lowerMessage.includes('mut') || lowerMessage.includes('class m')) {
        return chatbotResponses["tell me more about class mut"];
    }
    if (lowerMessage.includes('hospital') || lowerMessage.includes('clinic') || lowerMessage.includes('doctor') || lowerMessage.includes('provider')) {
        return chatbotResponses["find a hospital"];
    }
    if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email') || lowerMessage.includes('call')) {
        return chatbotResponses["contact support"];
    }
    if (lowerMessage.includes('age') || lowerMessage.includes('all price')) {
        return chatbotResponses["show all age prices"];
    }
    if (lowerMessage.includes('hi') || lowerMessage.includes('hello') || lowerMessage.includes('hey')) {
        return {
            text: "Hello! 👋 Welcome to CMSM Insurance! I'm here to help you find the perfect healthcare coverage. What would you like to know?",
            followUp: ["What plans do you offer?", "How much does it cost?", "How do I enroll?"]
        };
    }
    if (lowerMessage.includes('thank')) {
        return {
            text: "You're welcome! 😊 If you have any more questions, feel free to ask. We're here to help you get the best healthcare coverage!",
            followUp: ["What plans do you offer?", "How do I enroll?", "Contact support"]
        };
    }
    if (lowerMessage.includes('calculator') || lowerMessage.includes('calculate')) {
        scrollToSection('calculator');
        return {
            text: "I've scrolled to our Premium Calculator! 🧮 You can select your age, plan type, and add-ons to get an instant quote. The calculator shows both annual and monthly payment options.",
            followUp: ["What plans do you offer?", "How do I enroll?", "What's included?"]
        };
    }
    if (lowerMessage.includes('map') || lowerMessage.includes('network')) {
        scrollToSection('map');
        return {
            text: "I've scrolled to our Provider Network map! 🗺️ You can see all our partner hospitals and clinics across Lebanon. Click on any marker to see details, or use the filter buttons to show only hospitals or clinics.",
            followUp: ["What plans do you offer?", "How do I enroll?", "Contact support"]
        };
    }
    
    return chatbotResponses["default"];
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

console.log('CMSM Healthcare Insurance App Initialized');
