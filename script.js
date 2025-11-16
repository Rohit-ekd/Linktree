// Intersection Observer for scroll animations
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

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add click animations to links
document.querySelectorAll('.link, .blog-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
            // Navigate to the link
            window.location.href = this.href;
        }, 150);
    });
});

// CTA button animation
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        this.textContent = 'Thanks for connecting!';
        this.style.backgroundColor = '#00ff88';
        setTimeout(() => {
            this.textContent = 'Get in Touch';
            this.style.backgroundColor = 'var(--accent-color)';
        }, 2000);
    });
}

// Typing effect for profile description
const profileDesc = document.querySelector('.profile p');
if (profileDesc) {
    const text = profileDesc.textContent;
    profileDesc.textContent = '';
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            profileDesc.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    setTimeout(typeWriter, 1000);
}

// Add particle effect (simple)
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '2px';
    particle.style.height = '2px';
    particle.style.backgroundColor = 'var(--accent-color)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = window.innerHeight + 'px';
    particle.style.animation = 'floatUp 5s linear infinite';
    document.body.appendChild(particle);

    setTimeout(() => {
        document.body.removeChild(particle);
    }, 5000);
}

setInterval(createParticle, 200);

// CSS for particle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-100vh);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
