document.addEventListener('DOMContentLoaded', () => {
  if (typeof FEST_DATA === 'undefined') {
    console.error("FEST_DATA is not defined. Make sure eventsData.js is loaded first.");
    return;
  }
  initThreeJsUniverse();
  initHeroAndStats();
  initCountdownTimer();
  initEventFiltersAndGrid();
  initScheduleTimeline();
  initAccordions();
  initPartnersGrid();
  initGoogleFormIntegration();
  initModalLogic();
  initNavbarScroll();
  initMobileMenu();
  initGsapMotion();
  initTiltCards();
});

function initThreeJsUniverse() {
  const container = document.getElementById('webgl-container');
  const canvas = document.getElementById('canvas-3d');
  if (!container || !canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05070B, 0.0015);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1500);
  camera.position.z = 450;

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const particleCount = 1800;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorEmerald = new THREE.Color(0x00E676);
  const colorGold = new THREE.Color(0xFFB300);
  const colorCyan = new THREE.Color(0x00E5FF);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 1400;
    positions[i + 1] = (Math.random() - 0.5) * 1400;
    positions[i + 2] = (Math.random() - 0.5) * 1400;

    const randColor = Math.random();
    let chosenColor = colorEmerald;
    if (randColor > 0.65) chosenColor = colorGold;
    else if (randColor > 0.88) chosenColor = colorCyan;

    colors[i] = chosenColor.r;
    colors[i + 1] = chosenColor.g;
    colors[i + 2] = chosenColor.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 2.8,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending
  });

  const particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);
  const torusGeo = new THREE.TorusGeometry(180, 40, 16, 100);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0x00E676,
    wireframe: true,
    transparent: true,
    opacity: 0.12
  });
  const torusMesh = new THREE.Mesh(torusGeo, torusMat);
  scene.add(torusMesh);

  const icoGeo = new THREE.IcosahedronGeometry(90, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0xFFB300,
    wireframe: true,
    transparent: true,
    opacity: 0.16
  });
  const icoMesh = new THREE.Mesh(icoGeo, icoMat);
  scene.add(icoMesh);

  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener('mousemove', (e) => {
    const halfX = window.innerWidth / 2;
    const halfY = window.innerHeight / 2;
    mouseX = (e.clientX - halfX) * 0.15;
    mouseY = (e.clientY - halfY) * 0.15;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const elapsedTime = clock.getElapsedTime();
    particleSystem.rotation.y = elapsedTime * 0.04;
    particleSystem.rotation.x = elapsedTime * 0.02;
    torusMesh.rotation.x = elapsedTime * 0.2;
    torusMesh.rotation.y = elapsedTime * 0.15;
    icoMesh.rotation.y = -elapsedTime * 0.25;
    icoMesh.rotation.z = elapsedTime * 0.1;
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    camera.position.x += (targetX - camera.position.x) * 0.08;
    camera.position.y += (-targetY - camera.position.y) * 0.08;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();
}

function initGsapMotion() {
  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const isMobile = window.innerWidth <= 768;
  gsap.from('.gsap-hero-reveal', {
    opacity: 0,
    y: isMobile ? 20 : 35,
    duration: isMobile ? 0.6 : 0.8,
    stagger: isMobile ? 0.08 : 0.12,
    ease: 'power3.out',
    delay: 0.15,
    clearProps: 'all'
  });
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.utils.toArray('.gsap-scroll-fade').forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: isMobile ? 25 : 40,
        duration: isMobile ? 0.6 : 0.7,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: element,
          start: isMobile ? 'top 92%' : 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });
  }
}

function initTiltCards() {
  if (typeof VanillaTilt === 'undefined') return;

  const cards = document.querySelectorAll('.tilt-card');
  VanillaTilt.init(cards, {
    max: 8,
    speed: 400,
    glare: false,
    scale: 1.02,
    perspective: 1000
  });
}
function initHeroAndStats() {
  const brandTitleEl = document.getElementById('navbar-brand-title');
  if (brandTitleEl) brandTitleEl.textContent = FEST_DATA.festName;

  const statsGrid = document.getElementById('stats-grid');
  if (statsGrid && FEST_DATA.stats) {
    statsGrid.innerHTML = FEST_DATA.stats.map(stat => `
      <div class="stat-card tilt-card" data-tilt data-tilt-max="8">
        <div class="hud-corner-tl"></div><div class="hud-corner-tr"></div>
        <div class="hud-corner-bl"></div><div class="hud-corner-br"></div>
        <span class="stat-value">${stat.value}</span>
        <span class="stat-label">${stat.label}</span>
      </div>
    `).join('');
    setTimeout(initTiltCards, 50);
  }
}

function initCountdownTimer() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetDate = new Date("October 16, 2026 09:00:00").getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(minutes).padStart(2, '0');
    secsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

function initEventFiltersAndGrid() {
  const filterContainer = document.getElementById('filter-tabs');
  const eventsGrid = document.getElementById('events-grid');

  if (!filterContainer || !eventsGrid) return;

  filterContainer.innerHTML = FEST_DATA.categories.map(cat => `
    <button class="filter-btn ${cat.id === 'all' ? 'active' : ''}" data-category="${cat.id}">
      [ ${cat.name} ]
    </button>
  `).join('');

  renderEvents('all');

  filterContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.getAttribute('data-category');
    renderEvents(category);
  });

  function renderEvents(category) {
    let filtered = FEST_DATA.events;
    if (category !== 'all') {
      filtered = FEST_DATA.events.filter(ev => ev.category === category || (category === 'flagship' && ev.featured));
    }

    if (filtered.length === 0) {
      eventsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 50px; color: var(--text-muted);">// NO COMPETITIONS FOUND IN THIS SECTOR</div>`;
      return;
    }

    eventsGrid.innerHTML = filtered.map(ev => `
      <div class="event-card tilt-card view-details-trigger" data-event-id="${ev.id}" data-tilt data-tilt-max="8">
        <div class="hud-corner-tl"></div><div class="hud-corner-tr"></div>
        <div class="hud-corner-bl"></div><div class="hud-corner-br"></div>
        
        <div class="event-img-box">
          <img src="${ev.image}" alt="${ev.title}" class="event-card-img" loading="lazy">
        </div>

        <div>
          <div class="event-top">
            <span class="event-tag">${ev.tag}</span>
            <span class="event-prize">${ev.prizePool}</span>
          </div>
          <h3 class="event-title">${ev.title}</h3>
          <p class="event-desc">${ev.shortDesc}</p>
        </div>
        
        <div>
          <div class="event-meta">
            <div class="meta-item">
              <strong>TEAM:</strong> <span>${ev.teamSize}</span>
            </div>
            <div class="meta-item">
              <strong>VENUE:</strong> <span>${ev.venue.split('-')[0]}</span>
            </div>
          </div>
          <button class="event-card-btn view-details-btn" data-event-id="${ev.id}">
            <span>View Full Specs & Enroll</span>
          </button>
        </div>
      </div>
    `).join('');

    setTimeout(() => {
      initTiltCards();
      if (typeof gsap !== 'undefined') {
        gsap.from('#events-grid .event-card', {
          opacity: 0,
          scale: 0.94,
          y: 20,
          duration: 0.45,
          stagger: 0.06,
          ease: 'back.out(1.3)',
          clearProps: 'all'
        });
      }
    }, 50);
  }
}

function initScheduleTimeline() {
  const scheduleTabsContainer = document.getElementById('schedule-tabs');
  const timelineContainer = document.getElementById('timeline-list');
  const timelineHeader = document.getElementById('timeline-header');

  if (!scheduleTabsContainer || !timelineContainer || !timelineHeader) return;

  const phases = ['morning', 'afternoon', 'evening'];
  const phaseNames = { morning: 'Morning Phase (08:30 AM)', afternoon: 'Afternoon Phase (11:00 AM)', evening: 'Evening Finale (04:30 PM)' };

  scheduleTabsContainer.innerHTML = phases.map(p => `
    <button class="schedule-tab ${p === 'morning' ? 'active' : ''}" data-day="${p}">
      ${phaseNames[p]}
    </button>
  `).join('');

  renderPhase('morning');

  scheduleTabsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.schedule-tab');
    if (!btn) return;

    scheduleTabsContainer.querySelectorAll('.schedule-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    renderPhase(btn.getAttribute('data-day'));
  });

  function renderPhase(phaseKey) {
    const phaseData = FEST_DATA.schedule[phaseKey];
    if (!phaseData) return;

    timelineHeader.textContent = phaseData.dateTitle;

    timelineContainer.innerHTML = phaseData.slots.map(slot => `
      <div class="timeline-slot">
        <span class="slot-time">${slot.time}</span>
        <div class="slot-details">
          <h4 class="slot-title">${slot.title}</h4>
          <span class="slot-venue">VENUE: ${slot.venue}</span>
        </div>
        <span class="slot-track">${slot.track}</span>
      </div>
    `).join('');

    if (typeof gsap !== 'undefined') {
      gsap.from('.timeline-slot', {
        opacity: 0,
        x: -25,
        duration: 0.4,
        stagger: 0.06,
        ease: 'power2.out'
      });
    }
  }
}

function initAccordions() {
  const rulesContainer = document.getElementById('rules-accordion');
  if (rulesContainer && FEST_DATA.rulesAndRegulations) {
    rulesContainer.innerHTML = FEST_DATA.rulesAndRegulations.map((rule, idx) => `
      <div class="accordion-item ${idx === 0 ? 'active' : ''}">
        <button class="accordion-header" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${rule.title}</span>
          <span>▼</span>
        </button>
        <div class="accordion-content" style="${idx === 0 ? 'max-height: 350px;' : ''}">
          <div class="accordion-body">${rule.content}</div>
        </div>
      </div>
    `).join('');
  }

  const faqContainer = document.getElementById('faq-accordion');
  if (faqContainer && FEST_DATA.faqs) {
    faqContainer.innerHTML = FEST_DATA.faqs.map((faq, idx) => `
      <div class="accordion-item">
        <button class="accordion-header" aria-expanded="false">
          <span>Q: ${faq.question}</span>
          <span>▼</span>
        </button>
        <div class="accordion-content">
          <div class="accordion-body">${faq.answer}</div>
        </div>
      </div>
    `).join('');
  }

  document.addEventListener('click', (e) => {
    const header = e.target.closest('.accordion-header');
    if (!header) return;

    const item = header.parentElement;
    const content = item.querySelector('.accordion-content');
    const isActive = item.classList.contains('active');

    if (isActive) {
      item.classList.remove('active');
      header.setAttribute('aria-expanded', 'false');
      content.style.maxHeight = null;
    } else {
      item.classList.add('active');
      header.setAttribute('aria-expanded', 'true');
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
}
function initPartnersGrid() {
  const partnersGrid = document.getElementById('partners-grid');
  if (partnersGrid && FEST_DATA.partners) {
    partnersGrid.innerHTML = FEST_DATA.partners.map(p => `
      <div class="partner-item">
        <img src="${p.logoUrl}" alt="${p.name}" class="partner-logo-img" loading="lazy">
        <div class="partner-name">${p.name}</div>
        <div class="partner-tier">${p.tier}</div>
      </div>
    `).join('');
  }

  const contactsGrid = document.getElementById('contacts-grid');
  if (contactsGrid && FEST_DATA.contacts) {
    contactsGrid.innerHTML = FEST_DATA.contacts.map(c => `
      <div class="contact-item">
        <div class="contact-avatar-box">
          <img src="${c.imageUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}" alt="${c.name}" class="contact-avatar-img" loading="lazy">
          <div class="avatar-glow-ring"></div>
        </div>
        <div class="contact-info">
          <span class="contact-role">${c.role}</span>
          <strong class="contact-name">${c.name}</strong>
          ${c.dept ? `<span class="contact-dept">${c.dept}</span>` : ''}
          ${c.phone ? `<span class="contact-phone">Tel: ${c.phone}</span>` : ''}
          ${c.email ? `<span class="contact-email">Email: ${c.email}</span>` : ''}
        </div>
      </div>
    `).join('');
  }
}

function initGoogleFormIntegration() {
  const toggleFormBtn = document.getElementById('toggle-embed-form-btn');
  const openExternalBtn = document.getElementById('open-external-form-btn');
  const previewContainer = document.getElementById('google-form-preview-container');

  if (openExternalBtn) {
    openExternalBtn.addEventListener('click', () => {
      window.open(FEST_DATA.googleFormDirectUrl, '_blank');
    });
  }

  if (toggleFormBtn && previewContainer) {
    toggleFormBtn.addEventListener('click', () => {
      const isHidden = previewContainer.style.display === 'none' || previewContainer.style.display === '';
      if (isHidden) {
        previewContainer.style.display = 'block';
        toggleFormBtn.innerHTML = '[ TERMINATE EMBEDDED FORM VIEW ]';
        const iframe = previewContainer.querySelector('iframe');
        if (iframe && !iframe.getAttribute('src')) {
          iframe.setAttribute('src', FEST_DATA.googleFormEmbedUrl);
        }
        previewContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        previewContainer.style.display = 'none';
        toggleFormBtn.innerHTML = '[ INITIALIZE EMBEDDED GOOGLE FORM ]';
      }
    });
  }
}

function initModalLogic() {
  const modalOverlay = document.getElementById('event-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (!modalOverlay || !modalCloseBtn) return;

  document.addEventListener('click', (e) => {
    const cardTrigger = e.target.closest('.view-details-trigger, .view-details-btn');
    if (!cardTrigger) return;

    const eventId = cardTrigger.getAttribute('data-event-id');
    const ev = FEST_DATA.events.find(item => item.id === eventId);
    if (!ev) return;

    populateModal(ev);
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (typeof gsap !== 'undefined') {
      gsap.from('#modal-content-box', {
        opacity: 0,
        rotateX: 12,
        scale: 0.92,
        y: 40,
        duration: 0.45,
        ease: 'power3.out'
      });
    }
  });

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  function populateModal(ev) {
    try {
      const modalImg = document.getElementById('modal-image');
      if (modalImg) {
        modalImg.src = ev.image || '';
        modalImg.alt = ev.title || 'Competition Banner';
      }
      const tagElem = document.getElementById('modal-tag');
      if (tagElem) tagElem.textContent = (ev.tag || 'COMPETITION').toUpperCase();
      
      const titleElem = document.getElementById('modal-title');
      if (titleElem) titleElem.textContent = ev.title || '';
      
      const prizeElem = document.getElementById('modal-prize');
      if (prizeElem) prizeElem.textContent = ev.prizePool || '';
      
      const teamElem = document.getElementById('modal-team');
      if (teamElem) teamElem.textContent = ev.teamSize || '';
      
      const feeElem = document.getElementById('modal-fee');
      if (feeElem) feeElem.textContent = ev.registrationFee || '';
      
      const venueElem = document.getElementById('modal-venue');
      if (venueElem) venueElem.textContent = ev.venue || '';
      
      const dateElem = document.getElementById('modal-date');
      if (dateElem) dateElem.textContent = ev.date || '';
      
      const descElem = document.getElementById('modal-full-desc');
      if (descElem) descElem.textContent = ev.fullDesc || '';

      const rulesList = document.getElementById('modal-rules-list');
      if (rulesList) {
        rulesList.innerHTML = (ev.rules || []).map(r => `<li>${r}</li>`).join('');
      }

      const coordContainer = document.getElementById('modal-coordinators-list');
      if (coordContainer) {
        coordContainer.innerHTML = (ev.coordinators || []).map(c => `
          <div class="coord-chip">
            <span class="coord-name">Lead: ${c.name}</span>
            ${c.phone ? `<span class="coord-phone">Phone: ${c.phone}</span>` : ''}
          </div>
        `).join('');
      }

      const modalRegBtn = document.getElementById('modal-register-cta');
      if (modalRegBtn) {
        modalRegBtn.onclick = () => {
          closeModal();
          const regSection = document.getElementById('registration');
          if (regSection) {
            regSection.scrollIntoView({ behavior: 'smooth' });
            const toggleBtn = document.getElementById('toggle-embed-form-btn');
            const previewContainer = document.getElementById('google-form-preview-container');
            if (toggleBtn && previewContainer && previewContainer.style.display !== 'block') {
              toggleBtn.click();
            }
          }
        };
      }
    } catch (err) {
      console.error("Error populating modal:", err);
    }
  }
}

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (!mobileMenuBtn || !mobileDrawer) return;

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileDrawer.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
  });

  document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('active');
      mobileMenuBtn.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (!mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target) && mobileDrawer.classList.contains('active')) {
      mobileDrawer.classList.remove('active');
      mobileMenuBtn.classList.remove('active');
    }
  });
}
