// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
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
            entry.target.classList.add('fade-in-up');
            
            // Add staggered animation for skill items
            if (entry.target.classList.contains('skill-category')) {
                const skillItems = entry.target.querySelectorAll('.skill-item');
                skillItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 100);
                });
            }
            
            // Add staggered animation for project cards
            if (entry.target.classList.contains('project-card')) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) rotateY(0)';
                }, 200);
            }
            
            // Add animation for timeline items
            if (entry.target.classList.contains('timeline-item')) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, 300);
            }
            
            // Add animation for achievement cards
            if (entry.target.classList.contains('achievement-card')) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, 200);
            }
            
            // Add animation for testimonial cards
            if (entry.target.classList.contains('testimonial-card')) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) rotateX(0)';
                }, 300);
            }
            
            // Add animation for CTA stats
            if (entry.target.classList.contains('cta-stat')) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, 200);
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.skill-category, .project-card, .stat, .about-content, .contact-content, .timeline-item, .achievement-card, .testimonial-card, .cta-stat');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Initialize skill items with opacity 0
    document.querySelectorAll('.skill-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.5s ease';
    });
    
    // Initialize project cards with opacity 0
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) rotateY(10deg)';
        card.style.transition = 'all 0.6s ease';
    });
    
    // Initialize timeline items
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = 'all 0.8s ease';
    });
    
    // Initialize achievement cards
    document.querySelectorAll('.achievement-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.8)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    });
    
    // Initialize testimonial cards
    document.querySelectorAll('.testimonial-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) rotateX(10deg)';
        card.style.transition = `all 0.7s ease ${index * 0.2}s`;
    });
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        this.reset();
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Enhanced typing animation for hero title with coding effects
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            // Add cursor effect
            const cursor = '<span class="typing-cursor">|</span>';
            element.innerHTML = text.substring(0, i + 1) + cursor;
            i++;
            setTimeout(type, speed);
        } else {
            // Remove cursor when done
            element.innerHTML = text;
        }
    }
    
    type();
}

// Add typing cursor styles
const cursorStyles = `
    .typing-cursor {
        animation: blink 1s infinite;
        color: #fbbf24;
    }
    
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
`;

const cursorStyleSheet = document.createElement('style');
cursorStyleSheet.textContent = cursorStyles;
document.head.appendChild(cursorStyleSheet);

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 1000);
    }
});

// Enhanced parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
        
        // Parallax for hero content
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
        
        // Parallax for hero image
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * -0.2}px) rotateY(${scrolled * 0.02}deg)`;
        }
    }
});

// Skill items hover effect
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Enhanced project cards click effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            z-index: 10;
        `;
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Scale effect
        this.style.transform = 'scale(0.95) rotateY(10deg)';
        setTimeout(() => {
            this.style.transform = 'translateY(-15px) rotateY(5deg)';
        }, 150);
    });
});

// Add ripple animation to CSS
const rippleStyles = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

const rippleStyleSheet = document.createElement('style');
rippleStyleSheet.textContent = rippleStyles;
document.head.appendChild(rippleStyleSheet);

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add loading class to body
document.body.classList.add('loading');

// Preloader styles (add to CSS if needed)
const preloaderStyles = `
    .loading {
        overflow: hidden;
    }
    
    .loaded {
        overflow: auto;
    }
    
    .preloader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    }
    
    .preloader.hidden {
        opacity: 0;
        pointer-events: none;
    }
    
    .loader {
        width: 50px;
        height: 50px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top: 3px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

// Add preloader styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = preloaderStyles;
document.head.appendChild(styleSheet);

// Create and show preloader
const preloader = document.createElement('div');
preloader.className = 'preloader';
preloader.innerHTML = '<div class="loader"></div>';
document.body.appendChild(preloader);

// Hide preloader when page is loaded
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }, 1000);
});

// Add active class to current navigation item
function setActiveNavItem() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Call setActiveNavItem on scroll
window.addEventListener('scroll', setActiveNavItem);

// Initialize on page load
document.addEventListener('DOMContentLoaded', setActiveNavItem);

// Counter animation for achievement metrics
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Observe achievement cards for counter animation
const achievementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const metricNumber = entry.target.querySelector('.metric-number');
            if (metricNumber) {
                const text = metricNumber.textContent;
                if (text.includes('%')) {
                    const number = parseInt(text);
                    animateCounter(metricNumber, number);
                } else if (text.includes('$')) {
                    const number = parseInt(text.replace(/[$,]/g, ''));
                    animateCounter(metricNumber, number, 3000);
                } else if (text.includes('+')) {
                    const number = parseInt(text);
                    animateCounter(metricNumber, number);
                }
            }
        }
    });
}, { threshold: 0.5 });

// Observe achievement cards
document.querySelectorAll('.achievement-card').forEach(card => {
    achievementObserver.observe(card);
});

// Create floating code particles
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particlesContainer);
    
    // Code symbols for particles
    const codeSymbols = ['{', '}', '<', '>', '(', ')', '[', ']', ';', '=', '+', '-', '*', '/', '//', '/*', '*/'];
    
    // Create dark particles
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const symbol = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
        particle.textContent = symbol;
        particle.style.cssText = `
            position: absolute;
            font-family: 'Courier New', monospace;
            font-size: ${Math.random() * 10 + 6}px;
            color: rgba(31, 41, 55, ${Math.random() * 0.6 + 0.3});
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: dark-float-particle ${Math.random() * 25 + 15}s linear infinite;
            animation-delay: ${Math.random() * 8}s;
            font-weight: bold;
            text-shadow: 
                0 0 4px rgba(31, 41, 55, 0.8),
                0 0 8px rgba(31, 41, 55, 0.4);
            opacity: 0.7;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Add dark particle animation styles
const particleStyles = `
    @keyframes dark-float-particle {
        0% {
            transform: translateY(100vh) translateX(0) rotate(0deg);
            opacity: 0;
            filter: blur(0px);
        }
        10% {
            opacity: 0.8;
            filter: blur(0px);
        }
        50% {
            opacity: 0.6;
            filter: blur(1px);
        }
        90% {
            opacity: 0.4;
            filter: blur(2px);
        }
        100% {
            transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
            opacity: 0;
            filter: blur(3px);
        }
    }
    
    @keyframes dark-particle-glow {
        0%, 100% {
            text-shadow: 
                0 0 4px rgba(31, 41, 55, 0.8),
                0 0 8px rgba(31, 41, 55, 0.4);
        }
        50% {
            text-shadow: 
                0 0 8px rgba(31, 41, 55, 1),
                0 0 16px rgba(31, 41, 55, 0.6),
                0 0 24px rgba(31, 41, 55, 0.3);
        }
    }
`;

const particleStyleSheet = document.createElement('style');
particleStyleSheet.textContent = particleStyles;
document.head.appendChild(particleStyleSheet);

// Initialize particles when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(createParticles, 1000);
});

// Add dark-themed cursor trail effect
let mouseX = 0;
let mouseY = 0;
let trail = [];

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create trail element with dark code symbols
    const codeSymbols = ['{', '}', '<', '>', '(', ')', ';', '=', '+', '-', '*', '/'];
    const randomSymbol = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
    
    const trailElement = document.createElement('div');
    trailElement.textContent = randomSymbol;
    trailElement.style.cssText = `
        position: fixed;
        font-family: 'Courier New', monospace;
        font-size: 14px;
        color: #1f2937;
        font-weight: bold;
        pointer-events: none;
        z-index: 9999;
        left: ${mouseX}px;
        top: ${mouseY}px;
        animation: dark-trail-fade 1.2s ease-out forwards;
        text-shadow: 
            0 0 8px rgba(31, 41, 55, 0.9),
            0 0 16px rgba(31, 41, 55, 0.6),
            0 0 24px rgba(31, 41, 55, 0.3);
        background: rgba(31, 41, 55, 0.1);
        padding: 2px 4px;
        border-radius: 4px;
        backdrop-filter: blur(2px);
    `;
    
    document.body.appendChild(trailElement);
    
    // Remove trail element after animation
    setTimeout(() => {
        trailElement.remove();
    }, 1200);
});

// Add dark trail animation styles
const trailStyles = `
    @keyframes dark-trail-fade {
        0% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
            filter: blur(0px);
        }
        50% {
            opacity: 0.8;
            transform: scale(1.2) rotate(180deg);
            filter: blur(1px);
        }
        100% {
            opacity: 0;
            transform: scale(0.3) rotate(360deg);
            filter: blur(3px);
        }
    }
    
    @keyframes dark-trail-glow {
        0%, 100% {
            box-shadow: 
                0 0 5px rgba(31, 41, 55, 0.5),
                0 0 10px rgba(31, 41, 55, 0.3),
                0 0 15px rgba(31, 41, 55, 0.1);
        }
        50% {
            box-shadow: 
                0 0 10px rgba(31, 41, 55, 0.8),
                0 0 20px rgba(31, 41, 55, 0.5),
                0 0 30px rgba(31, 41, 55, 0.2);
        }
    }
`;

const trailStyleSheet = document.createElement('style');
trailStyleSheet.textContent = trailStyles;
document.head.appendChild(trailStyleSheet); 

// Run My Code Section functionality
function setupRunMyCode() {
    const runBtn = document.getElementById('run-code-btn');
    const codeEditor = document.getElementById('code-editor');
    const codeOutput = document.getElementById('code-output');
    if (!runBtn || !codeEditor || !codeOutput) return;

    // Sample code examples
    const codeSamples = {
        fibonacci: `// Sample Algorithm: Fibonacci Sequence
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log('Fibonacci Sequence (first 10 numbers):');
for (let i = 0; i < 10; i++) {
    console.log(\`F(\${i}) = \${fibonacci(i)}\`);
}

// Sample Data Structure: Binary Search
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
const searchTarget = 7;
const result = binarySearch(sortedArray, searchTarget);
console.log(\`\\nBinary Search for \${searchTarget} in [\${sortedArray.join(', ')}]:\`);
console.log(result !== -1 ? \`Found at index: \${result}\` : 'Not found');`,

        sorting: `// Sorting Algorithms Comparison
function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

function quickSort(arr) {
    if (arr.length <= 1) return arr;
    
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);
    
    return [...quickSort(left), ...middle, ...quickSort(right)];
}

const unsortedArray = [64, 34, 25, 12, 22, 11, 90];
console.log('Original Array:', unsortedArray);
console.log('Bubble Sort:', bubbleSort([...unsortedArray]));
console.log('Quick Sort:', quickSort([...unsortedArray]));`,

        'data-structures': `// Data Structures Implementation
class Stack {
    constructor() {
        this.items = [];
    }
    
    push(element) {
        this.items.push(element);
    }
    
    pop() {
        if (this.isEmpty()) return "Underflow";
        return this.items.pop();
    }
    
    peek() {
        return this.items[this.items.length - 1];
    }
    
    isEmpty() {
        return this.items.length === 0;
    }
    
    size() {
        return this.items.length;
    }
}

class Queue {
    constructor() {
        this.items = [];
    }
    
    enqueue(element) {
        this.items.push(element);
    }
    
    dequeue() {
        if (this.isEmpty()) return "Underflow";
        return this.items.shift();
    }
    
    front() {
        if (this.isEmpty()) return "Queue is empty";
        return this.items[0];
    }
    
    isEmpty() {
        return this.items.length === 0;
    }
}

// Testing Stack and Queue
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
console.log('Stack operations:');
console.log('Pop:', stack.pop());
console.log('Peek:', stack.peek());
console.log('Size:', stack.size());

const queue = new Queue();
queue.enqueue('A');
queue.enqueue('B');
queue.enqueue('C');
console.log('\\nQueue operations:');
console.log('Dequeue:', queue.dequeue());
console.log('Front:', queue.front());`,

        algorithms: `// Advanced Algorithms
function dijkstra(graph, start) {
    const distances = {};
    const visited = new Set();
    
    // Initialize distances
    for (let vertex in graph) {
        distances[vertex] = Infinity;
    }
    distances[start] = 0;
    
    while (visited.size < Object.keys(graph).length) {
        let minVertex = null;
        let minDistance = Infinity;
        
        for (let vertex in distances) {
            if (!visited.has(vertex) && distances[vertex] < minDistance) {
                minDistance = distances[vertex];
                minVertex = vertex;
            }
        }
        
        if (minVertex === null) break;
        visited.add(minVertex);
        
        for (let neighbor in graph[minVertex]) {
            const distance = distances[minVertex] + graph[minVertex][neighbor];
            if (distance < distances[neighbor]) {
                distances[neighbor] = distance;
            }
        }
    }
    
    return distances;
}

// Sample graph for Dijkstra's algorithm
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 1, 'D': 5 },
    'C': { 'A': 2, 'B': 1, 'D': 8, 'E': 10 },
    'D': { 'B': 5, 'C': 8, 'E': 2 },
    'E': { 'C': 10, 'D': 2 }
};

console.log('Dijkstra\\'s Shortest Path from A:');
console.log(dijkstra(graph, 'A'));`,

        patterns: `// Design Patterns Examples
// Singleton Pattern
class Singleton {
    constructor() {
        if (Singleton.instance) {
            return Singleton.instance;
        }
        Singleton.instance = this;
        this.data = [];
    }
    
    addItem(item) {
        this.data.push(item);
    }
    
    getItems() {
        return this.data;
    }
}

// Factory Pattern
class ShapeFactory {
    createShape(type) {
        switch(type) {
            case 'circle':
                return new Circle();
            case 'rectangle':
                return new Rectangle();
            default:
                throw new Error('Unknown shape type');
        }
    }
}

class Circle {
    draw() {
        return 'Drawing Circle';
    }
}

class Rectangle {
    draw() {
        return 'Drawing Rectangle';
    }
}

// Observer Pattern
class Subject {
    constructor() {
        this.observers = [];
    }
    
    attach(observer) {
        this.observers.push(observer);
    }
    
    notify(data) {
        this.observers.forEach(observer => observer.update(data));
    }
}

class Observer {
    constructor(name) {
        this.name = name;
    }
    
    update(data) {
        console.log(\`\${this.name} received: \${data}\`);
    }
}

// Testing Design Patterns
console.log('Design Patterns Demo:');
const singleton1 = new Singleton();
const singleton2 = new Singleton();
console.log('Singleton test:', singleton1 === singleton2);

const factory = new ShapeFactory();
const circle = factory.createShape('circle');
const rectangle = factory.createShape('rectangle');
console.log('Factory pattern:', circle.draw(), rectangle.draw());

const subject = new Subject();
const observer1 = new Observer('Observer 1');
const observer2 = new Observer('Observer 2');
subject.attach(observer1);
subject.attach(observer2);
subject.notify('Hello Observers!');`
    };

    // Setup sample button functionality
    const sampleButtons = document.querySelectorAll('.sample-btn');
    sampleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            sampleButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Load the selected sample code
            const sampleType = btn.getAttribute('data-sample');
            if (codeSamples[sampleType]) {
                codeEditor.value = codeSamples[sampleType];
                codeOutput.textContent = '';
            }
        });
    });

    runBtn.addEventListener('click', () => {
        codeOutput.textContent = '';
        let output = '';
        const originalLog = console.log;
        const originalError = console.error;
        try {
            console.log = function(...args) {
                output += args.map(String).join(' ') + '\n';
                originalLog.apply(console, args);
            };
            console.error = function(...args) {
                output += '[Error] ' + args.map(String).join(' ') + '\n';
                originalError.apply(console, args);
            };
            // eslint-disable-next-line no-eval
            eval(codeEditor.value);
        } catch (err) {
            output += '[Exception] ' + err + '\n';
        } finally {
            codeOutput.textContent = output;
            console.log = originalLog;
            console.error = originalError;
        }
    });
}

document.addEventListener('DOMContentLoaded', setupRunMyCode); 