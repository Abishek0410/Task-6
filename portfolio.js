// Portfolio JavaScript - Interactive Navigation and Smooth Scrolling

document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  
  // Navigation functionality
  function showSection(targetId) {
    // Hide all sections
    sections.forEach(section => {
      section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.classList.add('active');
    }
    
    // Update active nav link
    navLinks.forEach(link => {
      link.classList.remove('active');
    });
    
    const activeLink = document.querySelector([data-section="${targetId}"]);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }
  
  // Add click event listeners to navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      const targetSection = this.getAttribute('data-section');
      showSection(targetSection);
    });
  });
  
  // Smooth scroll behavior for anchor links (if any)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      showSection(targetId);
    });
  });
  
  // Initialize with home section active
  showSection('home');
  
  // Add some interactive effects
  const projectCards = document.querySelectorAll('.project-card');
  const contactCards = document.querySelectorAll('.contact-card');
  const aboutCards = document.querySelectorAll('.about-card');
  
  // Add hover effects to cards
  function addCardHoverEffects(cards) {
    cards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
    });
  }
  
  addCardHoverEffects(projectCards);
  addCardHoverEffects(contactCards);
  addCardHoverEffects(aboutCards);
  
  // Add scroll detection for better UX (optional enhancement)
  let isScrolling = false;
  
  function handleScroll() {
    if (!isScrolling) {
      // Add any scroll-based animations here if needed
    }
  }
  
  // Keyboard navigation support
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      // Could be used to close any modals or return to home
      showSection('home');
    }
  });
  
  // Add smooth transitions for better UX
  const style = document.createElement('style');
  style.textContent = `
    .section {
      transition: opacity 0.3s ease-in-out;
    }
    
    .section:not(.active) {
      opacity: 0;
      pointer-events: none;
    }
    
    .section.active {
      opacity: 1;
      pointer-events: auto;
    }
  `;
  document.head.appendChild(style);
  
  // Console message for developers
  console.log('🚀 Abishek\'s Portfolio loaded successfully!');
  console.log('📧 Contact: abisheknnask@gmail.com');
  console.log('📱 Phone: +91 7845913352');
});
