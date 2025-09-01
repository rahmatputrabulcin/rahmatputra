// ===== Global Variables =====
let currentTimelineYear = 2019;
let timelineAutoPlay = false;
let timelineInterval;

// Career data structure
const careerData = {
    2019: {
        title: "Junior Developer",
        period: "2019-2020",
        company: "PT. Startup Indonesia",
        description: "Started my journey in web development, focusing on backend development and database design. Built foundational skills in server-side programming and database optimization.",
        technologies: ["CodeIgniter", "MySQL", "jQuery", "PHP"]
    },
    2020: {
        title: "Junior Developer",
        period: "2019-2020",
        company: "PT. Startup Indonesia", 
        description: "Continued developing skills in web development, expanding knowledge in frontend technologies and improving code quality practices.",
        technologies: ["CodeIgniter", "MySQL", "jQuery", "Bootstrap"]
    },
    2021: {
        title: "Full-Stack Developer",
        period: "2021-2022",
        company: "PT. Digital Solutions",
        description: "Expanded expertise to full-stack development, working on complex web applications and RESTful APIs. Led frontend modernization initiatives and implemented responsive designs.",
        technologies: ["Laravel", "React JS", "PostgreSQL", "REST API"]
    },
    2022: {
        title: "Full-Stack Developer",
        period: "2021-2022", 
        company: "PT. Digital Solutions",
        description: "Advanced full-stack development skills, focusing on performance optimization and modern JavaScript frameworks. Implemented CI/CD pipelines and automated testing.",
        technologies: ["Laravel", "React JS", "PostgreSQL", "Git", "Docker"]
    },
    2023: {
        title: "Senior Developer",
        period: "2023-2025",
        company: "PT. Tech Corporation",
        description: "Currently leading development teams and architecting scalable solutions. Specializing in mobile app development, AI integration, and cloud deployment strategies.",
        technologies: ["Laravel", "Flutter", "Yii2", "MariaDB", "Docker", "AWS"]
    },
    2024: {
        title: "Senior Developer",
        period: "2023-2025",
        company: "PT. Tech Corporation",
        description: "Leading complex projects and mentoring junior developers. Implementing AI-enhanced solutions and modernizing legacy systems with cutting-edge technologies.",
        technologies: ["Laravel", "Flutter", "React", "AI APIs", "Kubernetes", "Microservices"]
    },
    2025: {
        title: "Senior Developer",
        period: "2023-2025",
        company: "PT. Tech Corporation",
        description: "Continuing to innovate with emerging technologies, focusing on AI integration, cloud-native architectures, and scalable enterprise solutions.",
        technologies: ["Laravel", "Flutter", "Next.js", "AI/ML", "Cloud Architecture", "DevOps"]
    }
};

// Typing animation texts
const typingTexts = [
    "Full-Stack Developer",
    "AI-Enhanced Solutions Builder", 
    "Mobile App Developer",
    "Backend Architect",
    "React Specialist",
    "Laravel Expert"
];

// ===== DOM Content Loaded =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeThemeToggle();
    initializeTypingAnimation();
    initializeTimeline();
    initializeSkillsAnimation();
    initializeScrollAnimations();
    initializeContactForm();
    initializeProjectHovers();
    initializeSmoothScrolling();
    
    // Add loading state removal
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// ===== Navigation Functions =====
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Active link highlighting
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Mobile menu close on link click
    const navbarCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
}

// ===== Theme Toggle =====
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleMobile = document.getElementById('themeToggleMobile');
    const themeIcon = document.getElementById('themeIcon');
    const themeIconMobile = document.getElementById('themeIconMobile');
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcons(currentTheme);
    
    // Theme toggle event listeners
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener('click', toggleTheme);
    }
    
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcons(newTheme);
    }
    
    function updateThemeIcons(theme) {
        const iconClass = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        if (themeIcon) themeIcon.className = iconClass;
        if (themeIconMobile) themeIconMobile.className = iconClass;
    }
}

// ===== Typing Animation =====
function initializeTypingAnimation() {
    const typingElement = document.getElementById('typingText');
    if (!typingElement) return;
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeText() {
        const currentText = typingTexts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % typingTexts.length;
            typeSpeed = 500; // Pause before next word
        }
        
        setTimeout(typeText, typeSpeed);
    }
    
    // Start typing animation
    typeText();
}

// ===== Interactive Timeline =====
function initializeTimeline() {
    const timelineYears = document.querySelectorAll('.timeline-year');
    const careerCards = document.querySelectorAll('.career-card');
    const timelineProgress = document.getElementById('timelineProgress');
    const playPauseBtn = document.getElementById('timelinePlayPause');
    const playPauseIcon = document.getElementById('playPauseIcon');
    
    if (!timelineYears.length) return;
    
    // Timeline year click handlers
    timelineYears.forEach((yearElement, index) => {
        yearElement.addEventListener('click', function() {
            const year = parseInt(this.dataset.year);
            switchToYear(year);
            updateTimelineProgress(index);
        });
    });
    
    // Auto-play functionality
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function() {
            timelineAutoPlay = !timelineAutoPlay;
            
            if (timelineAutoPlay) {
                startAutoPlay();
                playPauseIcon.className = 'fas fa-pause';
                this.innerHTML = '<i class="fas fa-pause" id="playPauseIcon"></i> Auto-play';
            } else {
                stopAutoPlay();
                playPauseIcon.className = 'fas fa-play';
                this.innerHTML = '<i class="fas fa-play" id="playPauseIcon"></i> Auto-play';
            }
        });
    }
    
    // Touch/swipe support for mobile
    let startX = 0;
    let startY = 0;
    
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        if (!startX || !startY) return;
        
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        
        const diffX = startX - endX;
        const diffY = startY - endY;
        
        // Only handle horizontal swipes
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                // Swipe left - next year
                navigateTimeline(1);
            } else {
                // Swipe right - previous year
                navigateTimeline(-1);
            }
        }
        
        startX = 0;
        startY = 0;
    });
    
    function switchToYear(year) {
        currentTimelineYear = year;
        
        // Update active year
        timelineYears.forEach(y => y.classList.remove('active'));
        const activeYear = document.querySelector(`[data-year="${year}"]`);
        if (activeYear) activeYear.classList.add('active');
        
        // Update career card
        updateCareerCard(year);
    }
    
    function updateCareerCard(year) {
        const data = careerData[year];
        if (!data) return;
        
        // Hide all cards
        careerCards.forEach(card => card.classList.remove('active'));
        
        // Find or create card for this year
        let activeCard = document.querySelector(`[data-year="${year}"]`);
        
        if (!activeCard) {
            // Create new card if it doesn't exist
            activeCard = createCareerCard(year, data);
            document.querySelector('.career-cards-container').appendChild(activeCard);
        }
        
        // Show active card with animation
        setTimeout(() => {
            activeCard.classList.add('active');
        }, 100);
    }
    
    function createCareerCard(year, data) {
        const card = document.createElement('div');
        card.className = 'career-card glassmorphism';
        card.setAttribute('data-year', year);
        
        card.innerHTML = `
            <div class="career-header">
                <h3 class="career-title">${data.title}</h3>
                <span class="career-period">${data.period}</span>
            </div>
            <div class="career-company">
                <i class="fas fa-building text-primary me-2"></i>
                ${data.company}
            </div>
            <div class="career-description">
                ${data.description}
            </div>
            <div class="career-tech">
                ${data.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
        `;
        
        return card;
    }
    
    function updateTimelineProgress(yearIndex) {
        const progressWidth = ((yearIndex) / (timelineYears.length - 1)) * 100;
        if (timelineProgress) {
            timelineProgress.style.width = `${progressWidth}%`;
        }
    }
    
    function navigateTimeline(direction) {
        const yearArray = Array.from(timelineYears).map(y => parseInt(y.dataset.year));
        const currentIndex = yearArray.indexOf(currentTimelineYear);
        let newIndex = currentIndex + direction;
        
        if (newIndex < 0) newIndex = yearArray.length - 1;
        if (newIndex >= yearArray.length) newIndex = 0;
        
        switchToYear(yearArray[newIndex]);
        updateTimelineProgress(newIndex);
    }
    
    function startAutoPlay() {
        timelineInterval = setInterval(() => {
            navigateTimeline(1);
        }, 3000);
    }
    
    function stopAutoPlay() {
        if (timelineInterval) {
            clearInterval(timelineInterval);
            timelineInterval = null;
        }
    }
    
    // Initialize with first year
    updateTimelineProgress(0);
}

// ===== Skills Animation =====
function initializeSkillsAnimation() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                
                // Animate progress bar
                setTimeout(() => {
                    progressBar.style.width = progress + '%';
                }, 200);
                
                skillsObserver.unobserve(progressBar);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => {
        skillsObserver.observe(bar);
    });
}

// ===== Scroll Animations =====
function initializeScrollAnimations() {
    const animateElements = document.querySelectorAll('.stat-card, .skill-category, .project-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animateElements.forEach(element => {
        element.classList.add('scroll-animate');
        scrollObserver.observe(element);
    });
}

// ===== Contact Form =====
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const successAlert = document.getElementById('formSuccess');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Simulate form submission
            showLoadingState();
            
            setTimeout(() => {
                hideLoadingState();
                showSuccessMessage();
                form.reset();
                form.classList.remove('was-validated');
            }, 2000);
        } else {
            form.classList.add('was-validated');
        }
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });
    
    function validateForm() {
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        
        let isValid = true;
        
        if (!validateField(name)) isValid = false;
        if (!validateField(email)) isValid = false;
        if (!validateField(message)) isValid = false;
        
        return isValid;
    }
    
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        
        // Remove existing validation classes
        field.classList.remove('is-valid', 'is-invalid');
        
        if (field.hasAttribute('required') && !value) {
            isValid = false;
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
            }
        }
        
        // Add appropriate validation class
        field.classList.add(isValid ? 'is-valid' : 'is-invalid');
        
        return isValid;
    }
    
    function showLoadingState() {
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
        submitBtn.disabled = true;
    }
    
    function hideLoadingState() {
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Send Message';
        submitBtn.disabled = false;
    }
    
    function showSuccessMessage() {
        if (successAlert) {
            successAlert.classList.remove('d-none');
            successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            setTimeout(() => {
                successAlert.classList.add('d-none');
            }, 5000);
        }
    }
}

// ===== Project Hover Effects =====
function initializeProjectHovers() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateX(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0)';
        });
    });
}

// ===== Smooth Scrolling =====
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== Utility Functions =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== Parallax Effects =====
function initializeParallax() {
    const parallaxElements = document.querySelectorAll('.hero-section');
    
    const handleScroll = throttle(() => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        parallaxElements.forEach(element => {
            const yPos = -(scrolled * parallaxSpeed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }, 16);
    
    window.addEventListener('scroll', handleScroll);
}

// ===== Performance Optimization =====
function preloadImages() {
    const imageUrls = [
        // Add any image URLs that should be preloaded
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// ===== Error Handling =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // You can add error reporting here
});

// ===== Progressive Enhancement =====
function enhanceExperience() {
    // Check for advanced features support
    if ('IntersectionObserver' in window) {
        initializeScrollAnimations();
    }
    
    if ('localStorage' in window) {
        // Theme persistence is already handled
    }
    
    // Add touch device specific enhancements
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
}

// ===== Initialize Enhanced Features =====
document.addEventListener('DOMContentLoaded', function() {
    enhanceExperience();
    preloadImages();
    
    // Initialize parallax on non-mobile devices
    if (window.innerWidth > 768) {
        initializeParallax();
    }
});

// ===== Window Resize Handler =====
window.addEventListener('resize', debounce(function() {
    // Reinitialize certain features on resize if needed
    if (window.innerWidth <= 768) {
        // Mobile-specific adjustments
        if (timelineAutoPlay) {
            document.getElementById('timelinePlayPause').click();
        }
    }
}, 250));

// ===== Page Visibility API =====
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause animations when page is not visible
        if (timelineAutoPlay) {
            stopAutoPlay();
        }
    } else {
        // Resume animations when page becomes visible
        if (timelineAutoPlay) {
            startAutoPlay();
        }
    }
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', function(e) {
    // Timeline navigation with arrow keys
    if (e.target.closest('.timeline-container')) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            navigateTimeline(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            navigateTimeline(1);
        }
    }
    
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const navbarCollapse = document.querySelector('.navbar-collapse.show');
        if (navbarCollapse) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    }
});

// ===== Export for testing (if needed) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        careerData,
        typingTexts,
        initializeTimeline,
        initializeContactForm
    };
}