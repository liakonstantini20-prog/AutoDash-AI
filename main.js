import { createIcons, ArrowLeft, Menu, FileSpreadsheet, Blocks, Clock, LayoutDashboard, Users, Zap, CreditCard, Bot, Wrench, Quote, Plus, Linkedin, Twitter, Instagram, Mail } from 'lucide';

// Initialize Lucide icons
createIcons({
  icons: {
    ArrowLeft, Menu, FileSpreadsheet, Blocks, Clock,
    LayoutDashboard, Users, Zap, CreditCard, Bot, Wrench,
    Quote, Plus, Linkedin, Twitter, Instagram, Mail
  }
});

// #08 — Frosted glass navbar on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('mobile-open');
    if (isOpen) {
      navLinks.classList.remove('mobile-open');
      navLinks.style.display = 'none';
    } else {
      navLinks.classList.add('mobile-open');
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.right = '0';
      navLinks.style.left = '0';
      navLinks.style.background = 'rgba(13, 15, 26, 0.97)';
      navLinks.style.padding = '1rem 2rem';
      navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.06)';
      navLinks.style.gap = '1rem';
    }
  });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // Close all
    faqItems.forEach(other => {
      other.classList.remove('active');
      other.querySelector('.faq-answer').style.maxHeight = null;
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
    const button = form.querySelector('.btn-submit');
    const originalText = button.textContent;
    button.textContent = 'הבקשה נשלחה בהצלחה! ✓';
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

// #02 — Scroll Reveal using IntersectionObserver
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
