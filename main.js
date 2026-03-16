import { createIcons, ArrowLeft, Menu, FileSpreadsheet, Blocks, Clock, LayoutDashboard, Users, Zap, CreditCard, Bot, Wrench, Quote, Plus, Linkedin, Twitter, Instagram } from 'lucide';

// Initialize Lucide icons
createIcons({
  icons: {
    ArrowLeft,
    Menu,
    FileSpreadsheet,
    Blocks,
    Clock,
    LayoutDashboard,
    Users,
    Zap,
    CreditCard,
    Bot,
    Wrench,
    Quote,
    Plus,
    Linkedin,
    Twitter,
    Instagram
  }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    // Basic toggle for now (could be expanded with CSS animation classes)
    const isDisplayed = navLinks.style.display === 'flex';
    navLinks.style.display = isDisplayed ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(13, 15, 26, 0.95)';
    navLinks.style.width = '100%';
    navLinks.style.padding = '1rem';
    navLinks.style.borderBottom = '1px solid var(--card-border)';
  });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    
    // Close all other items
    faqItems.forEach(otherItem => {
      otherItem.classList.remove('active');
      otherItem.querySelector('.faq-answer').style.maxHeight = null;
    });

    if (!isActive) {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// Form Submission (Fallback)
const form = document.getElementById('booking-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate booking form logic. Usually integrates with Calendly/Formspree.
    const button = form.querySelector('.btn-submit');
    const originalText = button.textContent;
    button.textContent = 'הבקשה נשלחה בהצלחה!';
    button.style.background = '#27c93f';
    button.style.color = '#fff';
    setTimeout(() => {
      button.textContent = originalText;
      button.style.background = '';
      button.style.color = '';
      form.reset();
    }, 3000);
  });
}

// Scroll Reveals using Intersection Observer
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      
      // Trigger process line animation if it's the process section
      if (entry.target.id === 'how-it-works') {
        entry.target.querySelector('.process-steps').classList.add('animate');
      }
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Select elements to reveal
const revealElements = document.querySelectorAll('.card, .step, .section h2, .section .section-subtext, .faq-item, .contact-card');

revealElements.forEach(el => {
  // Set initial state
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
  
  observer.observe(el);
});

// Observe specific sections for custom animations
const processSection = document.getElementById('how-it-works');
if (processSection) {
  observer.observe(processSection);
}

