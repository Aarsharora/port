/* ===================================================
   PORTFOLIO MAIN JS
=================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Theme ----
  const html = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  const savedTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  
  if (themeIcon) {
    themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      if (themeIcon) {
        themeIcon.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      }
    });
  }

  // ---- Preloader ----
  const loader = document.getElementById('preloader');
  if (loader) {
    const hideLoader = () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => { loader.style.display = 'none'; }, 600);
      }, 500);
    };

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
      // Failsafe: always hide after 3s even if load event doesn't fire
      setTimeout(hideLoader, 3000);
    }
  }

  // ---- Custom Cursor ----
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (cursor && follower) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    });
    
    const hoverElements = document.querySelectorAll('a, button, .btn, .filter-btn, .social-icon');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        follower.style.transform = 'translate(-50%, -50%) scale(2)';
        follower.style.background = 'rgba(79, 142, 247, 0.1)';
        follower.style.borderColor = 'var(--accent-blue)';
      });
      el.addEventListener('mouseleave', () => {
        follower.style.transform = 'translate(-50%, -50%) scale(1)';
        follower.style.background = 'transparent';
        follower.style.borderColor = 'var(--accent-purple)';
      });
    });
  }

  // ---- Mobile Menu (Hamburger) ----
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');
  const navOverlay = document.getElementById('nav-overlay');

  function openMenu() {
    hamburger.classList.add('active');
    navLinksContainer.classList.add('active');
    if (navOverlay) navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      if (hamburger.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when a nav link is clicked
    navLinksContainer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close menu when overlay is clicked
    if (navOverlay) {
      navOverlay.addEventListener('click', closeMenu);
    }

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // ---- Active Nav on Scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  function updateActiveLink() {
    let scrollY = window.scrollY;
    if (sections.length > 0) {
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 150;
        const sectionId = current.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && (href.includes(sectionId) || (sectionId === 'hero' && link.getAttribute('data-page') === 'home'))) {
              link.classList.add('active');
            }
          });
        }
      });
    }
    
    // Back to top visibility
    const btt = document.getElementById('back-to-top');
    if (btt) {
      if (window.scrollY > 500) {
        btt.classList.add('visible');
      } else {
        btt.classList.remove('visible');
      }
    }
    
    // Navbar background change on scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

  // ---- Back to Top ----
  const bttBtn = document.getElementById('back-to-top');
  if (bttBtn) {
    bttBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Typing Effect ----
  const typedTextSpan = document.getElementById('typed-text');
  if (typedTextSpan) {
    const textArray = ["Full Stack Developer", "UI/UX Designer", "Creative Thinker", "Problem Solver"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
      if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
      } else {
        setTimeout(erase, newTextDelay);
      }
    }

    function erase() {
      if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
      } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
      }
    }

    type();
  }

  // ---- Scroll Reveal (AOS alternative) ----
  const revealElements = document.querySelectorAll('[data-aos]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay');
        if (delay) {
          setTimeout(() => entry.target.classList.add('aos-animate'), parseInt(delay));
        } else {
          entry.target.classList.add('aos-animate');
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // Trigger elements already in viewport on load
  setTimeout(() => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const delay = el.getAttribute('data-aos-delay');
        if (delay) {
          setTimeout(() => el.classList.add('aos-animate'), parseInt(delay));
        } else {
          el.classList.add('aos-animate');
        }
      }
    });
  }, 100);

  // ---- Animated Counters ----
  const stats = document.querySelectorAll('.stat-number');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        let count = 0;
        const speed = target / 100;
        
        const updateCount = () => {
          if (count < target) {
            count += speed;
            entry.target.textContent = Math.ceil(count);
            setTimeout(updateCount, 15);
          } else {
            entry.target.textContent = target;
          }
        };
        updateCount();
        entry.target.classList.add('counted');
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => statsObserver.observe(stat));

  // ---- Skill Bars Animation ----
  const skillBars = document.querySelectorAll('.skill-bar-fill, .skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        entry.target.style.width = width + '%';
      }
    });
  }, { threshold: 0.1 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ---- Particles Canvas ----
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = getComputedStyle(document.documentElement).getPropertyValue('--accent-blue').trim() || '#4f8ef7';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init() {
      particlesArray = [];
      for (let i = 0; i < 60; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      requestAnimationFrame(animate);
    }

    init();
    animate();
  }

  // ---- Contact Form ----
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.btn-submit');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');
      
      // Simple validation
      let isValid = true;
      contactForm.querySelectorAll('[required]').forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.parentElement.classList.add('error');
        } else {
          input.parentElement.classList.remove('error');
        }
      });

      if (!isValid) return;

      // Simulate sending
      if (btnText) btnText.classList.add('hidden');
      if (btnLoading) btnLoading.classList.remove('hidden');
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.classList.add('hidden');
        if (formSuccess) formSuccess.classList.remove('hidden');
        
        // Reset form after delay
        setTimeout(() => {
          contactForm.reset();
          contactForm.classList.remove('hidden');
          if (formSuccess) formSuccess.classList.add('hidden');
          if (btnText) btnText.classList.remove('hidden');
          if (btnLoading) btnLoading.classList.add('hidden');
          submitBtn.disabled = false;
        }, 5000);
      }, 1500);
    });
  }

  // ---- Testimonial Slider ----
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dots = document.querySelectorAll('.slider-dots .dot');
  if (track && prevBtn && nextBtn) {
    const cards = track.querySelectorAll('.testimonial-card');
    let current = 0;
    const goTo = (index) => {
      current = Math.max(0, Math.min(index, cards.length - 1));
      track.style.transform = `translateX(calc(-${current * (100 / cards.length)}% - ${current * 2.5}rem))`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };
    track.style.display = 'flex';
    track.style.transition = 'transform 0.5s ease';
    track.style.overflow = 'visible';
    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    setInterval(() => goTo((current + 1) % cards.length), 5000);
  }

  // ---- Contact Character Counter ----
  const msgArea = document.getElementById('contact-message');
  const charCount = document.getElementById('char-count');
  if (msgArea && charCount) {
    msgArea.addEventListener('input', () => {
      charCount.textContent = `${msgArea.value.length} / 1000 characters`;
    });
  }

  // ---- Timeline Tabs (About Page) ----
  const timelineTabs = document.querySelectorAll('.timeline-tab');
  const timelineContents = document.querySelectorAll('.timeline-content');
  if (timelineTabs.length > 0) {
    timelineTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');
        timelineTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        timelineContents.forEach(content => {
          content.classList.remove('active');
          content.classList.add('hidden');
          if (content.id === `${target}-timeline`) {
            content.classList.add('active');
            content.classList.remove('hidden');
          }
        });
      });
    });
  }

  // ---- Skill Category Tabs (Skills Page) ----
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');
  if (skillTabs.length > 0) {
    skillTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const category = tab.getAttribute('data-cat');
        skillTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        skillCards.forEach(card => {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = '';
            setTimeout(() => card.style.opacity = '1', 10);
          } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
          }
        });
      });
    });
  }

  // ---- Circular Progress Animation ----
  const circleFillers = document.querySelectorAll('.circle-fill');
  if (circleFillers.length > 0) {
    const circleObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          circleObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    circleFillers.forEach(c => circleObserver.observe(c));
  }

  // ---- Project Search & Filter (Projects Page) ----
  const projectSearch = document.getElementById('project-search');
  const projectTabs = document.querySelectorAll('.filter-tab');
  const projects = document.querySelectorAll('.project-card');
  const noResults = document.getElementById('no-results');

  if (projectSearch || projectTabs.length > 0) {
    const filterProjects = () => {
      const searchTerm = projectSearch ? projectSearch.value.toLowerCase() : '';
      const activeTab = document.querySelector('.filter-tab.active');
      const category = activeTab ? activeTab.getAttribute('data-filter') : 'all';
      let visibleCount = 0;

      projects.forEach(project => {
        const name = project.getAttribute('data-name').toLowerCase();
        const projectCat = project.getAttribute('data-category');
        const matchesSearch = name.includes(searchTerm);
        const matchesCat = category === 'all' || projectCat === category;

        if (matchesSearch && matchesCat) {
          project.style.display = 'block';
          setTimeout(() => project.style.opacity = '1', 10);
          visibleCount++;
        } else {
          project.style.opacity = '0';
          setTimeout(() => project.style.display = 'none', 300);
        }
      });

      if (noResults) {
        if (visibleCount === 0) noResults.classList.remove('hidden');
        else noResults.classList.add('hidden');
      }
    };

    if (projectSearch) {
      projectSearch.addEventListener('input', filterProjects);
    }

    projectTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        projectTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        filterProjects();
      });
    });

    const clearSearch = document.getElementById('clear-search');
    if (clearSearch) {
      clearSearch.addEventListener('click', () => {
        if (projectSearch) projectSearch.value = '';
        projectTabs.forEach(t => t.classList.remove('active'));
        if (projectTabs[0]) projectTabs[0].classList.add('active');
        filterProjects();
      });
    }
  }

  // ---- Project Modal ----
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  const modalContent = document.getElementById('modal-content');

  const projectData = {
    ecommerce: { title: 'E-Commerce Platform', icon: 'fa-shopping-cart', color: '#6C63FF', tags: ['React', 'Node.js', 'MongoDB', 'Stripe'], description: 'A full-featured online shopping platform with real-time cart, payment integration via Stripe, an admin dashboard with analytics, and order tracking system.', features: ['Real-time cart & wishlist', 'Stripe payment integration', 'Admin dashboard with analytics', 'Order tracking system'], demo: '#', github: '#' },
    taskapp: { title: 'Task Management App', icon: 'fa-tasks', color: '#00D9A5', tags: ['React', 'Express', 'Socket.io', 'JWT'], description: 'Real-time collaborative task manager with drag-and-drop boards, team workspaces, live notifications via WebSockets, and analytics.', features: ['Real-time collaboration via WebSockets', 'Drag & drop Kanban boards', 'Team workspaces', 'Analytics dashboard'], demo: '#', github: '#' },
    aiimage: { title: 'AI Image Generator', icon: 'fa-brain', color: '#FF6B6B', tags: ['React', 'OpenAI API', 'Tailwind'], description: 'A creative AI-powered image generation tool using DALL-E API with custom prompts, a shareable gallery, and social sharing features.', features: ['DALL-E API integration', 'Custom prompt builder', 'Image gallery & download', 'Social sharing'], demo: '#', github: '#' },
    restapi: { title: 'RESTful API Server', icon: 'fa-server', color: '#4ECDC4', tags: ['Node.js', 'Express', 'PostgreSQL', 'Docker'], description: 'A scalable, secure REST API with JWT authentication, rate limiting, Swagger documentation, containerized with Docker.', features: ['JWT Authentication & RBAC', 'Rate limiting & throttling', 'Swagger/OpenAPI docs', 'Docker containerization'], demo: '#', github: '#' },
    portfolio: { title: 'Developer Portfolio', icon: 'fa-user-tie', color: '#A855F7', tags: ['HTML', 'CSS', 'JavaScript', 'GSAP'], description: 'This very portfolio — a premium, animated, multi-page portfolio website with glassmorphism, dark/light mode, particle canvas, and smooth transitions.', features: ['Dark/Light mode toggle', 'Particle canvas background', 'AOS scroll animations', 'Fully responsive'], demo: '#', github: '#' },
    weather: { title: 'Smart Weather App', icon: 'fa-cloud-sun', color: '#F59E0B', tags: ['React Native', 'Weather API', 'Geolocation'], description: 'A beautiful mobile weather app with real-time forecasts, location-based data, animated weather icons, and 7-day predictions.', features: ['Real-time weather data', 'GPS geolocation', 'Animated weather icons', '7-day forecast'], demo: '#', github: '#' }
  };

  function openModal(key) {
    const p = projectData[key];
    if (!p || !modalContent) return;
    modalContent.innerHTML = `
      <div style="background:radial-gradient(circle at top,${p.color}33 0%,transparent 60%);padding:2.5rem;margin:-3rem -3rem 2rem;text-align:center;">
        <i class="fas ${p.icon}" style="font-size:4rem;color:${p.color};"></i>
      </div>
      <h2 style="font-size:2rem;font-family:var(--font-main);margin-bottom:1rem;">${p.title}</h2>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:1.5rem;">${p.tags.map(t=>`<span style="padding:5px 14px;background:rgba(0,210,255,0.1);color:var(--accent-blue);border:1px solid rgba(0,210,255,0.2);border-radius:50px;font-size:0.8rem;font-weight:700;">${t}</span>`).join('')}</div>
      <p style="color:var(--text-secondary);line-height:1.8;margin-bottom:2rem;">${p.description}</p>
      <h4 style="margin-bottom:1rem;color:#fff;font-family:var(--font-main);">Key Features</h4>
      <ul style="list-style:none;margin-bottom:2.5rem;">${p.features.map(f=>`<li style="color:var(--text-secondary);padding:10px 0;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;"><i class="fas fa-check-circle" style="color:var(--accent-blue);"></i>${f}</li>`).join('')}</ul>
      <div style="display:flex;gap:1.5rem;">
        <a href="${p.demo}" target="_blank" class="btn btn-primary" style="flex:1;justify-content:center;"><i class="fas fa-external-link-alt"></i> Live Demo</a>
        <a href="${p.github}" target="_blank" class="btn btn-outline" style="flex:1;justify-content:center;"><i class="fab fa-github"></i> GitHub</a>
      </div>`;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (modalOverlay) { modalOverlay.classList.remove('active'); document.body.style.overflow = ''; }
  }

  if (modalOverlay) {
    document.querySelectorAll('.project-modal-btn').forEach(btn => btn.addEventListener('click', () => openModal(btn.getAttribute('data-project'))));
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }



});
