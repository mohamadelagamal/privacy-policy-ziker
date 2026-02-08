// Smooth scroll behavior for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation on scroll for policy sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all policy sections
    const sections = document.querySelectorAll('.policy-section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Add copy to clipboard functionality for email
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const email = this.textContent;
            
            // Create tooltip
            const tooltip = document.createElement('div');
            tooltip.textContent = 'Email copied to clipboard!';
            tooltip.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%);
                color: white;
                padding: 12px 24px;
                border-radius: 8px;
                font-size: 14px;
                font-weight: 500;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
                z-index: 1000;
                animation: slideInRight 0.3s ease-out;
            `;
            
            document.body.appendChild(tooltip);
            
            // Copy to clipboard
            if (navigator.clipboard) {
                navigator.clipboard.writeText(email).catch(err => {
                    console.error('Failed to copy email:', err);
                });
            }
            
            // Remove tooltip after 3 seconds
            setTimeout(() => {
                tooltip.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => {
                    document.body.removeChild(tooltip);
                }, 300);
            }, 3000);
        });
    });
    
    // Add reading progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #1e7e34 0%, #28a745 50%, #ffc107 100%);
        z-index: 9999;
        transition: width 0.1s ease-out;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        
        progressBar.style.width = progress + '%';
    });
    
    // Add keyboard navigation hint
    document.addEventListener('keydown', function(e) {
        // Press 'T' to scroll to top
        if (e.key === 't' || e.key === 'T') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        
        // Press 'B' to scroll to bottom
        if (e.key === 'b' || e.key === 'B') {
            window.scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: 'smooth'
            });
        }
    });
    
    // Add animations for info boxes
    const infoBoxes = document.querySelectorAll('.info-box');
    
    const infoBoxObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'fadeInScale 0.5s ease-out forwards';
                }, index * 100);
                
                infoBoxObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    infoBoxes.forEach(box => {
        box.style.opacity = '0';
        infoBoxObserver.observe(box);
    });
    
    // Add CSS animations dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: scale(0.95);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Console message for developers
    console.log('%c🌙 Islamic App Privacy Policy', 'font-size: 20px; font-weight: bold; color: #28a745;');
    console.log('%cThis privacy policy is designed to comply with Google Play Developer Policy and protect user privacy.', 'font-size: 12px; color: #666;');
    console.log('%cKeyboard shortcuts: Press T for top, B for bottom', 'font-size: 11px; color: #999;');
});

// Add print functionality
function printPolicy() {
    window.print();
}

// Export as PDF functionality (requires browser support)
function exportAsPDF() {
    if (window.print) {
        window.print();
    } else {
        alert('Please use your browser\'s print function (Ctrl+P or Cmd+P) and select "Save as PDF"');
    }
}

// Check if user prefers reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    console.log('Reduced motion preference detected. Animations minimized.');
}
