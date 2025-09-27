// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const modal = document.getElementById('orderModal');
const closeModal = document.querySelector('.close');
const contactForm = document.getElementById('contactForm');

// Mobile Navigation Toggle
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// Smooth Scrolling Function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Counter Animation
function animateCounter(element, target, duration = 2000) {
    const start = parseInt(element.textContent) || 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number with appropriate prefix/suffix
        if (element.textContent.includes('$')) {
            element.textContent = '$' + Math.floor(current);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Initialize counters when page loads
window.addEventListener('load', () => {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        if (target) {
            setTimeout(() => {
                animateCounter(counter, target);
            }, 500);
        }
    });
});

// Scroll Animation Observer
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
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
    
    // Add fade-in class to sections for animation
    const sections = document.querySelectorAll('.about, .flavors, .donate, .contact');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Order Modal Functions
let currentFlavor = '';
const flavorInfo = {
    strawberry: {
        name: 'Strawberry Bliss',
        description: 'Fresh strawberries and cream',
        price: 5,
        emoji: '🍓'
    },
    chocolate: {
        name: 'Chocolate Dream',
        description: 'Rich Belgian chocolate',
        price: 5,
        emoji: '🍫'
    },
    vanilla: {
        name: 'Vanilla Classic',
        description: 'Pure Madagascar vanilla',
        price: 5,
        emoji: '🍦'
    },
    mango: {
        name: 'Mango Twist',
        description: 'Tropical mango sensation',
        price: 5,
        emoji: '🥭'
    },
    mint: {
        name: 'Mint Chip',
        description: 'Cool mint with chocolate chips',
        price: 5,
        emoji: '🍃'
    },
    cherry: {
        name: 'Cherry Delight',
        description: 'Sweet cherries and cream',
        price: 5,
        emoji: '🍒'
    }
};

function orderFlavor(flavor) {
    currentFlavor = flavor;
    const flavorData = flavorInfo[flavor];
    
    if (flavorData) {
        const orderDetails = document.getElementById('orderDetails');
        orderDetails.innerHTML = `
            <div style="text-align: center; margin-bottom: 20px;">
                <div style="font-size: 3rem; margin-bottom: 10px;">${flavorData.emoji}</div>
                <h4>${flavorData.name}</h4>
                <p style="color: #7f8c8d; margin-bottom: 10px;">${flavorData.description}</p>
                <p style="font-size: 1.5rem; color: #ff6b6b; font-weight: bold;">$${flavorData.price} per scoop</p>
            </div>
        `;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeOrderModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('customerName').value = '';
    document.getElementById('customerEmail').value = '';
    document.getElementById('customerPhone').value = '';
    document.getElementById('quantity').value = '1';
}

function submitOrder() {
    const name = document.getElementById('customerName').value;
    const email = document.getElementById('customerEmail').value;
    const phone = document.getElementById('customerPhone').value;
    const quantity = document.getElementById('quantity').value;
    
    if (!name || !email || !phone) {
        showNotification('Please fill in all required fields!', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }
    
    const flavorData = flavorInfo[currentFlavor];
    const total = flavorData.price * quantity;
    
    // Simulate order processing
    const submitBtn = document.querySelector('.modal-content .btn-primary');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Processing...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        closeOrderModal();
        
        showNotification(
            `Thank you ${name}! Your order for ${quantity} ${flavorData.name} scoop(s) has been received. Total: $${total}. We'll contact you soon!`,
            'success'
        );
        
        // Update statistics
        updateStats(parseInt(quantity), total);
    }, 2000);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Update statistics
function updateStats(scoops, amount) {
    const scoopsStat = document.querySelector('.stat-number[data-target="500"]');
    const amountStat = document.querySelector('.stat-number[data-target="2500"]');
    const customersStat = document.querySelector('.stat-number[data-target="150"]');
    
    if (scoopsStat) {
        const currentScoops = parseInt(scoopsStat.textContent) || 0;
        animateCounter(scoopsStat, currentScoops + scoops, 1000);
        scoopsStat.dataset.target = currentScoops + scoops;
    }
    
    if (amountStat) {
        const currentAmount = parseInt(amountStat.textContent.replace('$', '')) || 0;
        animateCounter(amountStat, currentAmount + amount, 1000);
        amountStat.dataset.target = currentAmount + amount;
    }
    
    if (customersStat) {
        const currentCustomers = parseInt(customersStat.textContent) || 0;
        animateCounter(customersStat, currentCustomers + 1, 1000);
        customersStat.dataset.target = currentCustomers + 1;
    }
}

// Modal event listeners
closeModal?.addEventListener('click', closeOrderModal);

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeOrderModal();
    }
});

// Escape key to close modal
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        closeOrderModal();
    }
});

// Donation Functions
function donate(amount) {
    processDonation(amount);
}

function donateCustom() {
    const customAmount = document.getElementById('customAmount').value;
    const amount = parseFloat(customAmount);
    
    if (!amount || amount < 1) {
        showNotification('Please enter a valid donation amount!', 'error');
        return;
    }
    
    processDonation(amount);
    document.getElementById('customAmount').value = '';
}

function processDonation(amount) {
    // Find the clicked button
    const donationBtns = document.querySelectorAll('.donation-btn, .custom-donation .btn-primary');
    const clickedBtn = event.target;
    
    const originalText = clickedBtn.textContent;
    clickedBtn.innerHTML = '<span class="loading"></span> Processing...';
    clickedBtn.disabled = true;
    
    setTimeout(() => {
        clickedBtn.textContent = originalText;
        clickedBtn.disabled = false;
        
        showNotification(
            `Thank you for your generous donation of $${amount}! Your contribution makes a real difference.`,
            'success'
        );
        
        // Update donation statistics
        const amountStat = document.querySelector('.stat-number[data-target="2500"]');
        if (amountStat) {
            const currentAmount = parseInt(amountStat.textContent.replace('$', '')) || 0;
            animateCounter(amountStat, currentAmount + amount, 1000);
            amountStat.dataset.target = currentAmount + amount;
        }
    }, 1500);
}

// Contact Form Handling
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const message = formData.get('message') || e.target.querySelector('textarea').value;
    
    if (!name || !email || !message) {
        showNotification('Please fill in all fields!', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }
    
    const submitBtn = contactForm.querySelector('.btn-primary');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        contactForm.reset();
        
        showNotification(
            `Thank you ${name}! Your message has been sent. We'll get back to you soon!`,
            'success'
        );
    }, 2000);
});

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 3000;
        max-width: 400px;
        background: ${type === 'success' ? '#00b894' : '#e17055'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto close after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            closeNotification(notification);
        }
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.remove();
        }
    }, 300);
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (hero && scrolled < hero.offsetHeight) {
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }
});

// Flavor Card Hover Effects
document.querySelectorAll('.flavor-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.flavor-icon');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(10deg)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.flavor-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// Add loading states to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.classList.contains('btn-order') || this.classList.contains('donation-btn')) {
            // Handled by specific functions
            return;
        }
        
        // Add ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth reveal animation to page elements
    const elements = document.querySelectorAll('section, .flavor-card, .feature, .contact-item');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100 + 200);
    });
});

// Add easter egg - konami code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s infinite';
        showNotification('🎉 Easter egg activated! You found the secret code!', 'success');
        
        // Add rainbow animation
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(rainbowStyle);
        
        setTimeout(() => {
            document.body.style.animation = '';
            rainbowStyle.remove();
        }, 10000);
        
        konamiCode = [];
    }
});

console.log('🍦 Sweet Scoops for a Cause - Landing Page Loaded! 🍦');
console.log('Try the konami code for a surprise! ↑↑↓↓←→←→BA');