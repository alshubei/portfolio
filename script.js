// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// Add scroll effect to navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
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

// Observe all sections and cards
document.querySelectorAll('section, .project-card, .business-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add active state to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Form validation (if you add a contact form later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Language translations
const translations = {
    en: {
        'nav.brand': 'Professional Portfolio',
        'nav.home': 'Home',
        'nav.businessCard': 'Business Card',
        'nav.cv': 'CV',
        'nav.projects': 'Projects',
        'nav.applications': 'Applications',
        'nav.contact': 'Contact',
        'hero.title': 'Professional Portfolio & CV',
        'hero.subtitle': 'Software Developer • Technical Professional • Continuous Learner',
        'hero.description': 'Showcasing professional experience, technical expertise, and ongoing professional development',
        'hero.button': 'View Profile',
        'businessCard.title': 'Digital Business Card',
        'businessCard.name': 'Your Name',
        'businessCard.titleText': 'Your Title',
        'businessCard.description': 'Dedicated software professional committed to continuous learning, technical excellence, and professional growth. Passionate about building innovative solutions and contributing to meaningful projects.',
        'cv.title': 'Curriculum Vitae',
        'cv.skills': 'Skills',
        'cv.languages': 'Languages',
        'cv.education': 'Education',
        'cv.experience': 'Professional Experience',
        'cv.achievements': 'Professional Development & Achievements',
        'cv.download': 'Download CV (PDF)',
        'projects.title': 'Technical Projects & Professional Development',
        'projects.intro': 'Projects developed as part of continuous professional development and technical skill enhancement',
        'applications.title': 'Applications & Tools',
        'applications.intro': 'Technical applications and tools developed as part of professional development and continuous learning initiatives',
        'contact.title': 'Get In Touch',
        'contact.description': 'Open to professional opportunities, technical discussions, and meaningful collaborations. Let\'s connect!',
        'footer.note': 'Professional portfolio showcasing technical expertise and continuous professional development',
        'wip.message': 'Work in progress - Content is being built. Check back soon!'
    },
    de: {
        'nav.brand': 'Professionelles Portfolio',
        'nav.home': 'Startseite',
        'nav.businessCard': 'Visitenkarte',
        'nav.cv': 'Lebenslauf',
        'nav.projects': 'Projekte',
        'nav.applications': 'Anwendungen',
        'nav.contact': 'Kontakt',
        'hero.title': 'Professionelles Portfolio & Lebenslauf',
        'hero.subtitle': 'Softwareentwickler • Technischer Experte • Kontinuierlicher Lerner',
        'hero.description': 'Präsentation von Berufserfahrung, technischer Expertise und kontinuierlicher beruflicher Entwicklung',
        'hero.button': 'Profil ansehen',
        'businessCard.title': 'Digitale Visitenkarte',
        'businessCard.name': 'Ihr Name',
        'businessCard.titleText': 'Ihr Titel',
        'businessCard.description': 'Engagierter Software-Experte, der sich kontinuierlichem Lernen, technischer Exzellenz und beruflichem Wachstum verschrieben hat. Leidenschaftlich für innovative Lösungen und bedeutungsvolle Projekte.',
        'cv.title': 'Lebenslauf',
        'cv.skills': 'Fähigkeiten',
        'cv.languages': 'Sprachen',
        'cv.education': 'Bildung',
        'cv.experience': 'Berufserfahrung',
        'cv.achievements': 'Berufliche Entwicklung & Erfolge',
        'cv.download': 'Lebenslauf herunterladen (PDF)',
        'projects.title': 'Technische Projekte & Berufliche Entwicklung',
        'projects.intro': 'Projekte, die im Rahmen kontinuierlicher beruflicher Entwicklung und technischer Kompetenzerweiterung entwickelt wurden',
        'applications.title': 'Anwendungen & Tools',
        'applications.intro': 'Technische Anwendungen und Tools, die im Rahmen beruflicher Entwicklung und kontinuierlicher Lerninitiativen entwickelt wurden',
        'contact.title': 'Kontakt aufnehmen',
        'contact.description': 'Offen für berufliche Möglichkeiten, technische Diskussionen und bedeutungsvolle Kooperationen. Lassen Sie uns in Kontakt treten!',
        'footer.note': 'Professionelles Portfolio zur Präsentation technischer Expertise und kontinuierlicher beruflicher Entwicklung',
        'wip.message': 'In Arbeit - Inhalte werden erstellt. Schauen Sie bald wieder vorbei!'
    }
};

// Language management
let currentLang = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update language switcher button to show the language you can switch TO
    const langCode = document.querySelector('.lang-code');
    if (langCode) {
        const nextLang = lang === 'en' ? 'de' : 'en';
        langCode.textContent = nextLang.toUpperCase();
    }
}

// Language switcher button
const languageSwitcher = document.querySelector('.language-switcher');
if (languageSwitcher) {
    languageSwitcher.addEventListener('click', () => {
        const newLang = currentLang === 'en' ? 'de' : 'en';
        setLanguage(newLang);
    });
}

// Initialize language on page load
setLanguage(currentLang);

// WIP Banner close functionality
const wipBanner = document.getElementById('wip-banner');
const wipClose = document.querySelector('.wip-close');

if (wipClose && wipBanner) {
    // Check if user has dismissed the banner before
    const bannerDismissed = sessionStorage.getItem('wip-banner-dismissed');
    
    if (bannerDismissed) {
        wipBanner.classList.add('hidden');
    }
    
    wipClose.addEventListener('click', () => {
        wipBanner.classList.add('hidden');
        sessionStorage.setItem('wip-banner-dismissed', 'true');
    });
}

// Console message
console.log('%c👋 Welcome to my portfolio!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cFeel free to explore the code and reach out if you have any questions!', 'color: #6b7280; font-size: 14px;');

