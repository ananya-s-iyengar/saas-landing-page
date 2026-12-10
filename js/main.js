/**
 * ==========================================================================
 * NEXORA AI - Main Interactive Controller & GSAP Orchestrator
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initLucideIcons();
  initHeaderScroll();
  initMobileNav();
  initBentoSpotlights();
  initShowcaseTabs();
  initPricingToggle();
  initFaqAccordion();
  initHeroPromptSimulation();
  initCommandPalette();
  initToastTriggers();
  initGsapAnimations();
});

/**
 * Initialize Lucide Icons with fallback
 */
function initLucideIcons() {
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

/**
 * 1. Sticky Header & Scroll Effects
 */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/**
 * 2. Mobile Navigation Drawer
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-nav-links .nav-link, .mobile-drawer-actions .btn');

  if (!toggleBtn || !drawer) return;

  const toggleDrawer = (open) => {
    const isOpen = open !== undefined ? open : !drawer.classList.contains('active');
    drawer.classList.toggle('active', isOpen);
    toggleBtn.classList.toggle('active', isOpen);
    toggleBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => toggleDrawer());

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      toggleDrawer(false);
    }
  });
}

/**
 * 3. Bento Grid Mouse Spotlight Hover Effect
 */
function initBentoSpotlights() {
  const bentoCards = document.querySelectorAll('.bento-card');

  bentoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/**
 * 4. Product Showcase Tab Controller
 */
function initShowcaseTabs() {
  const tabBtns = document.querySelectorAll('.showcase-tab-btn');
  const tabPanes = document.querySelectorAll('.showcase-tab-content');

  if (!tabBtns.length || !tabPanes.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
          lucide.createIcons();
        }
      }
    });
  });
}

/**
 * 5. Pricing Monthly / Annual Toggle
 */
function initPricingToggle() {
  const toggleSwitch = document.querySelector('.toggle-switch');
  const monthlyLabel = document.querySelector('.label-monthly');
  const annualLabel = document.querySelector('.label-annual');
  const priceElements = document.querySelectorAll('.price-value[data-monthly]');
  const periodElements = document.querySelectorAll('.price-period[data-period]');

  if (!toggleSwitch) return;

  let isAnnual = false;

  const updatePricing = () => {
    toggleSwitch.classList.toggle('annual', isAnnual);
    if (monthlyLabel) monthlyLabel.classList.toggle('active', !isAnnual);
    if (annualLabel) annualLabel.classList.toggle('active', isAnnual);

    priceElements.forEach(el => {
      const monthlyPrice = el.getAttribute('data-monthly');
      const annualPrice = el.getAttribute('data-annual');
      const targetVal = isAnnual ? annualPrice : monthlyPrice;

      // Animate price change
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      setTimeout(() => {
        el.textContent = targetVal;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 150);
    });

    periodElements.forEach(el => {
      el.textContent = isAnnual ? '/month, billed annually' : '/month';
    });
  };

  toggleSwitch.addEventListener('click', () => {
    isAnnual = !isAnnual;
    updatePricing();
    showToast(isAnnual ? 'Switched to Annual Billing (20% Discount applied)' : 'Switched to Monthly Billing', 'check-circle');
  });

  if (monthlyLabel) {
    monthlyLabel.addEventListener('click', () => {
      if (isAnnual) {
        isAnnual = false;
        updatePricing();
      }
    });
  }

  if (annualLabel) {
    annualLabel.addEventListener('click', () => {
      if (!isAnnual) {
        isAnnual = true;
        updatePricing();
      }
    });
  }
}

/**
 * 6. FAQ Accordion Component
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    const answer = item.querySelector('.faq-answer-wrapper');

    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close other accordions for sleek single-open accordion feel
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-question-btn');
          const otherAnswer = otherItem.querySelector('.faq-answer-wrapper');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherAnswer) otherAnswer.style.maxHeight = '0px';
        }
      });

      if (isActive) {
        item.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0px';
      } else {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
}

/**
 * 7. Hero AI Prompt Interactive Simulation
 */
function initHeroPromptSimulation() {
  const promptInput = document.querySelector('.ai-prompt-input');
  const sendBtn = document.querySelector('.ai-prompt-send-btn');
  const pipelineContainer = document.querySelector('.task-pipeline-cards');

  if (!promptInput || !sendBtn) return;

  const sampleWorkflows = [
    { title: 'Prioritize Q4 Roadmap Tasks', tag: 'AI Auto-Triaged', class: 'p-purple', progress: '94%' },
    { title: 'Automate Weekly Client Sync Briefs', tag: 'Workflow Active', class: 'p-cyan', progress: '82%' },
    { title: 'Sync GitHub PRs with Notion Backlog', tag: 'Triggered', class: 'p-emerald', progress: '100%' },
    { title: 'Block 2h Deep Work for High Focus', tag: 'Scheduled', class: 'p-amber', progress: '75%' }
  ];

  const handleSimulatedPrompt = () => {
    const val = promptInput.value.trim();
    if (!val) {
      showToast('Please type a task or workflow idea into the AI prompt', 'info');
      return;
    }

    sendBtn.disabled = true;
    sendBtn.innerHTML = `<span>Synthesizing...</span>`;

    setTimeout(() => {
      const randomTask = sampleWorkflows[Math.floor(Math.random() * sampleWorkflows.length)];
      showToast(`Simulated AI Pipeline Created: "${val}"`, 'sparkles');

      if (pipelineContainer) {
        const newCard = document.createElement('div');
        newCard.className = `pipeline-card ${randomTask.class}`;
        newCard.innerHTML = `
          <div class="pipeline-card-header">
            <span class="pipeline-tag">${randomTask.tag}</span>
            <span class="pipeline-time">Just now</span>
          </div>
          <div class="pipeline-card-title">${val}</div>
          <div class="pipeline-card-footer">
            <span>Simulated Execution</span>
            <div class="pipeline-progress-bar">
              <div class="pipeline-progress-fill" style="width: 100%"></div>
            </div>
          </div>
        `;
        pipelineContainer.prepend(newCard);
        if (pipelineContainer.children.length > 4) {
          pipelineContainer.lastElementChild.remove();
        }
      }

      promptInput.value = '';
      sendBtn.disabled = false;
      sendBtn.innerHTML = `<span>Execute</span><i data-lucide="arrow-right"></i>`;
      initLucideIcons();
    }, 800);
  };

  sendBtn.addEventListener('click', handleSimulatedPrompt);
  promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSimulatedPrompt();
  });
}

/**
 * 8. Command Palette (Cmd+K / Interactive Demo Modal)
 */
function initCommandPalette() {
  const modal = document.querySelector('.modal-overlay');
  const closeBtn = document.querySelector('.modal-close-btn');
  const demoTriggers = document.querySelectorAll('.trigger-demo-modal');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  demoTriggers.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  }));

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      modal.classList.contains('active') ? closeModal() : openModal();
    }
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/**
 * 9. Toast Notification Helper
 */
window.showToast = function(message, iconName = 'sparkles') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon"><i data-lucide="${iconName}"></i></div>
    <div class="toast-message">${message}</div>
  `;

  container.appendChild(toast);
  initLucideIcons();

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
};

function initToastTriggers() {
  const simulateButtons = document.querySelectorAll('.simulate-action');
  simulateButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const actionName = btn.getAttribute('data-action') || 'Simulated action executed';
      showToast(`${actionName} (Demonstration Mode)`, 'check');
    });
  });
}

/**
 * 10. GSAP & ScrollTrigger Animations
 */
function initGsapAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return; // Respect reduced motion preferences
  }

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return; // Fallback gracefully if CDN is blocked
  }

  gsap.registerPlugin(ScrollTrigger);

  // Hero Entrance Sequence - fast, snappy, smooth
  const heroElements = [
    '.hero-badge-container',
    '.hero-headline',
    '.hero-description',
    '.hero-cta-group',
    '.hero-trust-bar',
    '.dashboard-mockup-frame'
  ];

  gsap.from(heroElements, {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'power2.out',
    clearProps: 'all'
  });

  // Bento Cards Scroll Stagger
  gsap.utils.toArray('.bento-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      duration: 0.7,
      delay: (i % 3) * 0.12,
      ease: 'power2.out'
    });
  });

  // How it works steps
  gsap.utils.toArray('.how-step-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.15,
      ease: 'power2.out'
    });
  });

  // Pricing Cards
  gsap.utils.toArray('.pricing-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.15,
      ease: 'power2.out'
    });
  });
}
