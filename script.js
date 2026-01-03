// ============================================
// Mobile Navigation Toggle
// ============================================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});


// ============================================
// Smooth Scroll for Navigation Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Scroll Animations (Fade-in)
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ============================================
// Header Scroll Effect
// ============================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// Gallery Lightbox Functionality
// ============================================
const galleryImages = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentImageIndex = 0;
const imageSources = Array.from(galleryImages).map(img => img.src);

// Open lightbox when clicking on gallery image
galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
});

// Close lightbox
lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            showPreviousImage();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        }
    }
});

// Previous image
lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showPreviousImage();
});

// Next image
lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showNextImage();
});

function updateLightboxImage() {
    lightboxImg.src = imageSources[currentImageIndex];
    lightboxImg.alt = galleryImages[currentImageIndex].alt;
}

function showPreviousImage() {
    currentImageIndex = (currentImageIndex - 1 + imageSources.length) % imageSources.length;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % imageSources.length;
    updateLightboxImage();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

// ============================================
// Registration Modal
// ============================================
const registrationModal = document.getElementById('registration-modal');
const modalClose = document.getElementById('modal-close');
const registrationForm = document.getElementById('registration-form');
const regFormInputs = {
    name: document.getElementById('reg-name'),
    mobile: document.getElementById('reg-mobile'),
    email: document.getElementById('reg-email'),
    city: document.getElementById('reg-city')
};

const regErrorMessages = {
    name: document.getElementById('reg-name-error'),
    mobile: document.getElementById('reg-mobile-error'),
    email: document.getElementById('reg-email-error'),
    city: document.getElementById('reg-city-error')
};

const regFormSuccess = document.getElementById('reg-form-success');
const regServerError = document.getElementById('reg-server-error');
let currentAction = '';
let currentLink = ''; 

// Sheet.best API configuration
const SHEET_BEST_API_URL = 'https://api.sheetbest.com/sheets/b8a87efe-d430-4782-9395-083dc2b484ff';

// Validation functions
function validateRegName(name) {
    if (!name.trim()) {
        return 'Name is required';
    }
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters';
    }
    return '';
}

function validateRegMobile(mobile) {
    if (!mobile.trim()) {
        return 'Mobile number is required';
    }
    // Remove all non-digit characters (spaces, dashes, etc.)
    const cleanedMobile = mobile.replace(/\D/g, '');
    
    // Check if it's exactly 10 digits
    if (cleanedMobile.length !== 10) {
        return 'Please enter a valid 10-digit mobile number';
    }
    
    // Accept any 10-digit number
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(cleanedMobile)) {
        return 'Please enter a valid 10-digit mobile number';
    }
    return '';
}

function validateRegCity(city) {
    if (!city.trim()) {
        return 'City/Village is required';
    }
    if (city.trim().length < 2) {
        return 'City/Village must be at least 2 characters';
    }
    return '';
}

function validateRegEmail(email) {
    const value = (email || '').trim();
    if (!value) {
        return 'Email is required';
    }
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
    }
    return '';
}

// Open registration modal
function openRegistrationModal(action, link) {
    currentAction = action;
    currentLink = link;
    registrationModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close registration modal
function closeRegistrationModal() {
    registrationModal.classList.remove('active');
    document.body.style.overflow = '';
    registrationForm.reset();
    Object.values(regErrorMessages).forEach(msg => msg.textContent = '');
    Object.values(regFormInputs).forEach(input => {
        if (input) input.style.borderColor = '#e5e7eb';
    });
    regFormSuccess.style.display = 'none';
}

// Close modal handlers
if (modalClose) {
    modalClose.addEventListener('click', closeRegistrationModal);
}

if (registrationModal) {
    registrationModal.addEventListener('click', (e) => {
        if (e.target === registrationModal) {
            closeRegistrationModal();
        }
    });
}

// Real-time validation
if (regFormInputs.name) {
    regFormInputs.name.addEventListener('blur', () => {
        const error = validateRegName(regFormInputs.name.value);
        regErrorMessages.name.textContent = error;
        if (error) {
            regFormInputs.name.style.borderColor = '#dc2626';
        } else {
            regFormInputs.name.style.borderColor = '#16a34a';
        }
    });
}

if (regFormInputs.mobile) {
    regFormInputs.mobile.addEventListener('blur', () => {
        const error = validateRegMobile(regFormInputs.mobile.value);
        regErrorMessages.mobile.textContent = error;
        if (error) {
            regFormInputs.mobile.style.borderColor = '#dc2626';
        } else {
            regFormInputs.mobile.style.borderColor = '#16a34a';
        }
    });
}

if (regFormInputs.email) {
    regFormInputs.email.addEventListener('blur', () => {
        const error = validateRegEmail(regFormInputs.email.value);
        regErrorMessages.email.textContent = error;
        if (error) {
            regFormInputs.email.style.borderColor = '#dc2626';
        } else {
            regFormInputs.email.style.borderColor = '#16a34a';
        }
    });
}

if (regFormInputs.city) {
    regFormInputs.city.addEventListener('blur', () => {
        const error = validateRegCity(regFormInputs.city.value);
        regErrorMessages.city.textContent = error;
        if (error) {
            regFormInputs.city.style.borderColor = '#dc2626';
        } else {
            regFormInputs.city.style.borderColor = '#16a34a';
        }
    });
}

// Registration form submission
if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        Object.values(regErrorMessages).forEach(msg => msg.textContent = '');
        
        // Validate all fields
        const nameError = validateRegName(regFormInputs.name.value);
        const mobileError = validateRegMobile(regFormInputs.mobile.value);
        const cityError = validateRegCity(regFormInputs.city.value);
        const emailError = validateRegEmail(regFormInputs.email.value);
        
        let hasErrors = false;
        
        if (nameError) {
            regErrorMessages.name.textContent = nameError;
            regFormInputs.name.style.borderColor = '#dc2626';
            hasErrors = true;
        } else {
            regFormInputs.name.style.borderColor = '#16a34a';
        }
        
        if (mobileError) {
            regErrorMessages.mobile.textContent = mobileError;
            regFormInputs.mobile.style.borderColor = '#dc2626';
            hasErrors = true;
        } else {
            regFormInputs.mobile.style.borderColor = '#16a34a';
        }
        
        if (emailError) {
            regErrorMessages.email.textContent = emailError;
            regFormInputs.email.style.borderColor = '#dc2626';
            hasErrors = true;
        } else {
            regFormInputs.email.style.borderColor = '#16a34a';
        }
        
        if (cityError) {
            regErrorMessages.city.textContent = cityError;
            regFormInputs.city.style.borderColor = '#dc2626';
            hasErrors = true;
        } else {
            regFormInputs.city.style.borderColor = '#16a34a';
        }
        
        if (!hasErrors) {
            // Show loading state
            const submitButton = registrationForm.querySelector('.btn-submit');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Submitting...';
            submitButton.disabled = true;
            
            // Prepare data for sheet.best API
            // Clean mobile number (remove all non-digit characters)
            const cleanedPhone = regFormInputs.mobile.value.replace(/\D/g, '');
            const registrationData = {
                name: regFormInputs.name.value.trim(),
                phone: cleanedPhone,
                email: regFormInputs.email.value.trim(),
                city: regFormInputs.city.value.trim(),
                createdAt: new Date().toISOString()
            };
            
            // Clear any previous server error
            if (regServerError) {
                regServerError.style.display = 'none';
                regServerError.textContent = '';
            }
            // Send data to sheet.best API
            fetch(SHEET_BEST_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(registrationData)
            })
            .then(async response => {
                // Check if response is ok
                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(`Server error: ${response.status} - ${errorText}`);
                }
                // Try to parse JSON, but don't fail if it's not JSON
                try {
                    return await response.json();
                } catch (e) {
                    // If response is not JSON, that's okay - just return success
                    return { success: true };
                }
            })
            .then(data => {
                // Save registration in localStorage so returning users on the SAME DEVICE don't need to register again
                try {
                    localStorage.setItem('registeredUser', JSON.stringify(registrationData));
                } catch (e) {
                    console.warn('Could not save registration to localStorage', e);
                }

                // Clear any server error and show success message
                if (regServerError) {
                    regServerError.style.display = 'none';
                    regServerError.textContent = '';
                }
                regFormSuccess.style.display = 'block';
                
                // Redirect after short delay
                setTimeout(() => {
                    closeRegistrationModal();
                    if (currentAction === 'call') {
                        window.location.href = currentLink;
                    } else if (currentAction === 'whatsapp') {
                        window.open(currentLink, '_blank');
                    } else if (currentAction === 'email') {
                        window.location.href = currentLink;
                    } else {
                        // Default redirect to WhatsApp if no action triggered the registration
                        window.open('https://wa.me/919440173146', '_blank');
                    }
                }, 1500);
            })
            .catch(error => {
                console.error('Error submitting registration:', error);
                // Show helpful server error message in form (if available)
                const message = error && error.message ? error.message : 'Network error. Please check your connection and try again.';
                if (regServerError) {
                    regServerError.textContent = 'Submission failed: ' + message;
                    regServerError.style.display = 'block';
                } else {
                    alert('There was an error submitting your registration. Please try again.');
                }
                
                // Reset button state
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            });
        }
    });
}

// Helper to get registered user from localStorage
function getRegisteredUser() {
    try {
        return JSON.parse(localStorage.getItem('registeredUser'));
    } catch (e) {
        return null;
    }
}

function isRegistered() {
    return !!getRegisteredUser();
}

// Handle button clicks
document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const action = button.getAttribute('data-action');
        const link = button.getAttribute('data-link');

        // If already registered on this device, perform the action directly
        const user = getRegisteredUser();
        if (user) {
            // Optional: you could show a small confirmation or toast here
            if (action === 'call' || action === 'email') {
                window.location.href = link;
            } else if (action === 'whatsapp') {
                window.open(link, '_blank');
            }
            return;
        }

        // Not registered yet, open registration modal
        openRegistrationModal(action, link);
    });
});

// ============================================
// Initialize on page load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Add visible class to elements already in viewport on load
    const fadeInElements = document.querySelectorAll('.fade-in');
    fadeInElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('visible');
        }
    });
});

