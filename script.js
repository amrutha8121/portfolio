document.addEventListener('DOMContentLoaded', () => {
    // 1. DYNAMIC TYPING EFFECT
    const typingElement = document.getElementById('typing-text');
    const words = ["Secure Solutions", "Modern UI/UX Design", "Robust Codebases", "Cyber Defenses"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50; // Faster deletion
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 150; // Standard typing speed
        }

        // Word completed typing
        if (!isDeleting && charIndex === currentWord.length) {
            typeDelay = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeDelay = 500; // Pause before typing next word
        }

        setTimeout(type, typeDelay);
    }
    
    // Start typing animation
    type();

    // 2. MOBILE NAVIGATION DRAWERS
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileNavToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        mobileNavToggle.classList.toggle('open');
        mobileNavToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileNavToggle.classList.remove('open');
            mobileNavToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Highlight active link based on scroll position
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        // Add scrolled background to header
        const header = document.getElementById('main-header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. THEME TOGGLE MECHANISM (DARK/LIGHT)
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Load theme preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });

    // 4. INTERACTION REVEAL & SKILLS PROGRESS ANIMATIONS
    const revealElements = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-bar-inner');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the skills section, animate skill bars
                if (entry.target.id === 'skills' || entry.target.contains(document.querySelector('.skill-bar-inner'))) {
                    animateSkillBars();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    function animateSkillBars() {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }

    // 5. INTERACTIVE PASSWORD SECURITY ANALYZER
    const passwordInput = document.getElementById('password-input');
    const togglePasswordVisibility = document.getElementById('toggle-password-visibility');
    const eyeIconShow = document.getElementById('eye-icon-show');
    const eyeIconHide = document.getElementById('eye-icon-hide');
    
    const entropyValue = document.getElementById('entropy-value');
    const crackTime = document.getElementById('crack-time');
    const strengthBar = document.getElementById('strength-bar');
    const strengthLabel = document.getElementById('strength-label');
    const aiSuggestions = document.getElementById('ai-suggestions');

    // Toggle password visibility
    togglePasswordVisibility.addEventListener('click', () => {
        const isPassword = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
        eyeIconShow.classList.toggle('hidden', isPassword);
        eyeIconHide.classList.toggle('hidden', !isPassword);
    });

    // Real-time analysis logic
    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        
        if (password.length === 0) {
            entropyValue.textContent = '0 bits';
            crackTime.textContent = 'Instantly';
            strengthBar.style.width = '0';
            strengthBar.style.backgroundColor = 'var(--danger)';
            strengthLabel.textContent = 'Strength: Too Short';
            aiSuggestions.textContent = 'Enter a password to initiate character composition, byte entropy analysis, and credential fortification recommendations.';
            return;
        }

        // Calculate Pool Size R
        let poolSize = 0;
        let hasLower = false;
        let hasUpper = false;
        let hasDigit = false;
        let hasSpecial = false;

        if (/[a-z]/.test(password)) { poolSize += 26; hasLower = true; }
        if (/[A-Z]/.test(password)) { poolSize += 26; hasUpper = true; }
        if (/[0-9]/.test(password)) { poolSize += 10; hasDigit = true; }
        if (/[^a-zA-Z0-9]/.test(password)) { poolSize += 33; hasSpecial = true; }

        // Calculate Entropy E = L * log2(R)
        // log2(R) = ln(R) / ln(2)
        const log2Pool = Math.log(poolSize) / Math.log(2);
        const entropy = Math.round(password.length * log2Pool);

        entropyValue.textContent = `${entropy} bits`;

        // Estimate Crack Time (Assuming 10 Billion attempts per second - typical hacker rig)
        // Total attempts space = R^L = 2^Entropy
        // Average attempts to crack = (2^Entropy) / 2 = 2^(Entropy - 1)
        // Time (s) = 2^(Entropy - 1) / 1e10
        const crackTimeSec = Math.pow(2, entropy - 1) / 10000000000;
        crackTime.textContent = formatTime(crackTimeSec);

        // Common easy words check
        const lowerPassword = password.toLowerCase();
        const commonWords = ["123456", "password", "qwerty", "admin", "welcome", "amrutha", "amru", "securesolutions"];
        const isCommon = commonWords.some(word => lowerPassword.includes(word));

        // Evaluate strength categories
        let strength = "";
        let barColor = "";
        let barWidth = "";
        let advice = "";

        if (password.length < 6) {
            strength = "Strength: Too Short";
            barColor = "var(--danger)";
            barWidth = "15%";
            advice = "⚠️ Critical: The password is too short. AI recommends using at least 12 characters to defend against brute force algorithms.";
        } else if (isCommon) {
            strength = "Strength: Compromised Pattern";
            barColor = "var(--danger)";
            barWidth = "30%";
            advice = "❌ Warning: Detected common keywords or dictionary phrases. Automated dictionaries will bypass this instantly. Use randomized word clusters.";
        } else if (entropy < 40) {
            strength = "Strength: Weak";
            barColor = "var(--danger)";
            barWidth = "40%";
            advice = "💡 Warning: Weak password. Add capital letters, numeric digits, and special characters to expand the character pool size.";
        } else if (entropy < 60) {
            strength = "Strength: Medium";
            barColor = "var(--warning)";
            barWidth = "65%";
            advice = "⚡ Moderately Secure: Decent entropy pool. Fortify this further by adding length. Length is the single most powerful factor in password security.";
        } else if (entropy < 80) {
            strength = "Strength: Strong";
            barColor = "var(--secondary)";
            barWidth = "85%";
            advice = "🔒 Robust Defense: Excellent complexity balance! The entropy metrics satisfy industry standards. Ready for database storage deployment.";
        } else {
            strength = "Strength: Fortified (Excellent)";
            barColor = "var(--success)";
            barWidth = "100%";
            advice = "🏆 Bulletproof: Extreme entropy pool verified. Cracking this credentials signature requires cosmic scales of time and resources.";
        }

        // Update elements
        strengthLabel.textContent = strength;
        strengthBar.style.width = barWidth;
        strengthBar.style.backgroundColor = barColor;
        aiSuggestions.textContent = advice;
    });

    // Helper to format cracking time into human-readable strings
    function formatTime(seconds) {
        if (seconds === Infinity || seconds > 3.1536e18) return 'Over 100 Trillion Years';
        if (seconds > 3.1536e10) return `${Math.round(seconds / 3.1536e7).toLocaleString()} Years`;
        if (seconds > 3.1536e7) return `${Math.round(seconds / 3.1536e7)} Years`;
        if (seconds > 2.628e6) return `${Math.round(seconds / 2.628e6)} Months`;
        if (seconds > 86400) return `${Math.round(seconds / 86400)} Days`;
        if (seconds > 3600) return `${Math.round(seconds / 3600)} Hours`;
        if (seconds > 60) return `${Math.round(seconds / 60)} Minutes`;
        if (seconds < 0.001) return 'Instantly (Milliseconds)';
        if (seconds < 1) return 'Instantly (Sub-second)';
        return `${Math.round(seconds)} Seconds`;
    }

    // 6. CONTACT FORM SIMULATOR
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnIcon = document.getElementById('btn-icon-send');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable button & change status
        submitBtn.disabled = true;
        btnText.textContent = "Sending...";
        btnIcon.style.opacity = '0.5';
        formStatus.textContent = "";
        formStatus.className = "form-status";

        // Simulate secure SMTP routing delay
        setTimeout(() => {
            // Validation check (basic)
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-message').value;

            if (name && email && message) {
                formStatus.textContent = "Message sent successfully! Thank you for reaching out.";
                formStatus.classList.add('success');
                contactForm.reset();
            } else {
                formStatus.textContent = "Failed to dispatch. Please ensure all form inputs are completed.";
                formStatus.classList.add('error');
            }

            // Restore button state
            submitBtn.disabled = false;
            btnText.textContent = "Send Message";
            btnIcon.style.opacity = '1';
        }, 1500);
    });
});
