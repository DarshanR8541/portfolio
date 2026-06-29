document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  /* ==========================================================================
     THEME TOGGLE
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Check saved theme or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark-theme';
  body.className = savedTheme;

  themeToggleBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('portfolio-theme', 'light-theme');
    } else {
      body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('portfolio-theme', 'dark-theme');
    }
  });

  /* ==========================================================================
     MOBILE NAVIGATION
     ========================================================================== */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileToggle.addEventListener('click', () => {
    navbar.classList.toggle('open');
    mobileToggle.classList.toggle('open');
  });

  // Close mobile menu on clicking links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('open');
      mobileToggle.classList.remove('open');
    });
  });

  /* ==========================================================================
     HEADER SCROLL EFFECT & SCROLL-TO-TOP BUTTON
     ========================================================================== */
  const header = document.querySelector('.header');
  const scrollToTopBtn = document.getElementById('scroll-to-top');

  window.addEventListener('scroll', () => {
    // Header shadow
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll to top button visibility
    if (window.scrollY > 500) {
      scrollToTopBtn.classList.add('show');
    } else {
      scrollToTopBtn.classList.remove('show');
    }

    // Dynamic navbar link active states on scroll
    updateActiveNavLink();
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 120; // offset for nav header height

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ==========================================================================
     INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
     ========================================================================== */
  const animatedElements = document.querySelectorAll('.glass-card, .section-header, .timeline-item, .project-card, .cert-card');
  
  // Set initial opacity and transform
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.7s cubic-bezier(0.25, 1, 0.5, 1), transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)';
  });

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        target.style.opacity = '1';
        target.style.transform = 'translateY(0)';
        observer.unobserve(target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => {
    scrollObserver.observe(el);
  });

  // Animate skill progress bars when visible
  const skillsSection = document.getElementById('skills');
  const progressBars = document.querySelectorAll('.progress-bar');
  
  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progressBars.forEach(bar => {
          const width = bar.style.width;
          bar.style.width = '0';
          setTimeout(() => {
            bar.style.transition = 'width 1.5s cubic-bezier(0.25, 1, 0.5, 1)';
            bar.style.width = width;
          }, 100);
        });
        skillsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  /* ==========================================================================
     CONTACT FORM HANDLING (SIMULATED)
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const statusMsgBox = document.getElementById('form-status-msg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      // Submit button state change
      const submitBtn = contactForm.querySelector('.btn-submit');
      const submitBtnText = submitBtn.querySelector('span');
      const originalText = submitBtnText.textContent;
      
      submitBtn.disabled = true;
      submitBtnText.textContent = 'Sending Message...';

      // Simulate network request
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtnText.textContent = originalText;

        // Reset form
        contactForm.reset();

        // Show status message
        statusMsgBox.className = 'status-msg-box success';
        statusMsgBox.innerHTML = `<strong>Thank you, ${name}!</strong> Your message has been received. Darshan will contact you shortly.`;
        
        // Hide after 5 seconds
        setTimeout(() => {
          statusMsgBox.className = 'status-msg-box hide';
        }, 5000);
      }, 1500);
    });
  }
});

/* ==========================================================================
   PROJECT DETAILS MODAL LOGIC
   ========================================================================== */
const projectData = {
  'resume-analyzer': {
    title: 'AI Based Resume Analyzer',
    icon: 'file-text',
    timeline: '2025 - 2026',
    subtitle: 'Extracting candidate parameters & giving job and resume guidance using Natural Language Processing.',
    description: 'This projects aims to reduce manual review overhead by scoring and categorizing resumes automatically.',
    features: [
      'Automatic entity extraction (skills, experience years, education, contact info) from PDF & DOCX resumes.',
      'Personalized job recommendations mapping parsed skills against a predefined set of career categories.',
      'Interactive dashboard for visual feedback showing resume completeness scores.',
      'Suggestions for resume enhancement, spotting missing keywords, and syntax clarity using NLP libraries.'
    ],
    techStack: ['Python', 'Natural Language Processing (NLP)', 'Flask Web Framework', 'MySQL Relational Database', 'TailwindCSS for Dashboard UI']
  },
  'apartment-system': {
    title: 'Apartment Management System',
    icon: 'home',
    timeline: '2024 - 2025',
    subtitle: 'Streamlining housing community communications, records keeping, and finance tracking.',
    description: 'A comprehensive, role-based web-portal for community managers, property owners, and tenants.',
    features: [
      'Multi-user role authorization flows supporting Administrator, Property Owner, and Tenant login scopes.',
      'Automated monthly rent invoice generation and online ledger logs to track payments.',
      'Online maintenance ticketing with image uploads, request priority selection, and status logs (Pending, In-Progress, Resolved).',
      'Community announcement bulletin board delivering real-time tenant notifications via email and dashboard alerts.'
    ],
    techStack: ['Python', 'Django Web Framework', 'SQLite / MySQL Database', 'HTML5 Semantic Structure', 'CSS Custom Grid layouts']
  },
  'baby-monitor': {
    title: 'Baby Heart Rate Monitoring System',
    icon: 'activity',
    timeline: '2023 - 2024',
    subtitle: 'Real-time vital tracker leveraging embedded systems and web-portal log archives.',
    description: 'An IoT system combining sensor devices and a remote monitoring web app to record and display heart rates during pregnancy.',
    features: [
      'Wearable heart rate sensor configuration connected to a micro-controller (e.g. ESP8266 or Arduino).',
      'Real-time pulse rate calculation displaying immediate readings on local hardware LCD screens.',
      'Automatic WiFi telemetry sending sensor metrics logs to a centralized Django database endpoint.',
      'Doctor & parent dashboard rendering interactive charts to trace historic metrics, triggering alerts for abnormalities.'
    ],
    techStack: ['C++ (Microcontroller Firmware)', 'Python', 'Django backend API', 'MySQL Database', 'Heart Rate Pulse Sensor & LCD Shield']
  }
};

function openProjectModal(projectId) {
  const modal = document.getElementById('project-modal');
  const detailsContainer = document.getElementById('modal-project-details');
  const data = projectData[projectId];

  if (!data) return;

  const techTagsHtml = data.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
  const featuresHtml = data.features.map(feat => `<li>${feat}</li>`).join('');

  detailsContainer.innerHTML = `
    <div class="modal-project-header">
      <div class="project-icon-badge">
        <i data-lucide="${data.icon}"></i>
      </div>
      <div>
        <h3 class="modal-project-title">${data.title}</h3>
        <span class="project-timeline-tag">${data.timeline}</span>
      </div>
    </div>
    
    <p class="modal-desc" style="font-weight: 600; color: var(--accent-color); margin-bottom: 0.5rem;">${data.subtitle}</p>
    <p class="modal-desc" style="margin-bottom: 1.5rem;">${data.description}</p>
    
    <h4 class="modal-section-title">Key Implementations</h4>
    <ul class="modal-bullets">
      ${featuresHtml}
    </ul>
    
    <h4 class="modal-section-title">Technologies Used</h4>
    <div class="tech-stack-tags">
      ${techTagsHtml}
    </div>
  `;

  modal.classList.remove('hide');
  document.body.style.overflow = 'hidden'; // prevent scrolling behind modal

  // Re-run Lucide to render icon inside modal
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.add('hide');
  document.body.style.overflow = ''; // restore scrolling
}

// Close modal when clicking outside content area
window.addEventListener('click', (e) => {
  const modal = document.getElementById('project-modal');
  if (e.target === modal) {
    closeProjectModal();
  }
});
