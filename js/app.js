/* ===================================================
   LAUNCHPAD PLATFORM — MAIN APPLICATION SCRIPT
   =================================================== */

/* ─── AUTH SYSTEM ────────────────────────────────── */
const Auth = (() => {
  const USERS_KEY = 'lp_users';
  const SESSION_KEY = 'lp_session';

  const defaultUsers = [
    {
      id: 'admin-001', name: 'Sarah Mitchell', email: 'admin@launchpad.com',
      password: 'admin123', role: 'admin', avatar: 'SM',
      joined: '2024-01-01'
    },
    {
      id: 'mem-001', name: 'David Okafor', email: 'david@launchpad.com',
      password: 'member123', role: 'member', avatar: 'DO',
      skill: 'Product Design', experience: '2 years',
      projects: 5, revenue: 280000, skills_learned: 8,
      fund_total: 50000, fund_released: 35000, fund_pending: 15000,
      status: 'active', joined: '2024-03-15'
    },
    {
      id: 'mem-002', name: 'Amara Nwosu', email: 'amara@launchpad.com',
      password: 'member123', role: 'member', avatar: 'AN',
      skill: 'Web Development', experience: '1 year',
      projects: 3, revenue: 120000, skills_learned: 5,
      fund_total: 30000, fund_released: 20000, fund_pending: 10000,
      status: 'active', joined: '2024-05-20'
    }
  ];

  function init() {
    if (!localStorage.getItem(USERS_KEY)) {
      localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    }
  }

  function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function login(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const session = { ...user };
      delete session.password;
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return { success: true, user: session };
    }
    return { success: false, error: 'Invalid email or password' };
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = 'index.html';
  }

  function getSession() {
    const s = localStorage.getItem(SESSION_KEY);
    return s ? JSON.parse(s) : null;
  }

  function isLoggedIn() {
    return !!getSession();
  }

  function requireAuth(role) {
    const user = getSession();
    if (!user) { window.location.href = 'login.html'; return null; }
    if (role && user.role !== role) { window.location.href = 'dashboard.html'; return null; }
    return user;
  }

  function addMember(data) {
    const users = getUsers();
    const newUser = {
      id: 'mem-' + Date.now(),
      name: data.name, email: data.email, password: 'member123',
      role: 'member', avatar: data.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
      skill: data.skill, experience: data.experience,
      projects: 0, revenue: 0, skills_learned: 0,
      fund_total: 0, fund_released: 0, fund_pending: 0,
      status: 'pending', joined: new Date().toISOString().split('T')[0]
    };
    users.push(newUser);
    saveUsers(users);
    return newUser;
  }

  return { init, login, logout, getSession, isLoggedIn, requireAuth, getUsers, addMember };
})();

/* ─── MOCK DATA ──────────────────────────────────── */
const Data = {
  products: [
    {
      id: 1, name: 'TaskFlow Pro',
      description: 'A powerful project management tool built for growing teams. Streamline workflows, track milestones, and boost team productivity with AI-powered insights.',
      creator: 'David Okafor', creatorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
      price: '₦15,000/mo', status: 'available', category: 'SaaS', stars: 4.8, reviews: 124
    },
    {
      id: 2, name: 'BrandKit AI',
      description: 'Generate complete brand identities in minutes. Logos, color palettes, typography, and brand guidelines — powered by artificial intelligence.',
      creator: 'Amara Nwosu', creatorImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&q=80',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
      price: '₦8,500/mo', status: 'available', category: 'Design', stars: 4.6, reviews: 89
    },
    {
      id: 3, name: 'SalesTrack CRM',
      description: 'Nigerian-first CRM solution built for SMEs. Track leads, manage pipelines, and close deals faster with localized payment integrations.',
      creator: 'Chidi Eze', creatorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      price: '₦12,000/mo', status: 'available', category: 'CRM', stars: 4.7, reviews: 67
    },
    {
      id: 4, name: 'EduLaunch LMS',
      description: 'Host and sell your online courses with zero technical knowledge. Built-in payment, certificates, and community features.',
      creator: 'Fatima Al-Hassan', creatorImg: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80',
      price: 'Free + Commission', status: 'available', category: 'EdTech', stars: 4.5, reviews: 203
    },
    {
      id: 5, name: 'PayPulse Analytics',
      description: 'Real-time financial analytics dashboard for Nigerian businesses. Monitor cash flow, forecast revenue, and make data-driven decisions.',
      creator: 'David Okafor', creatorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      price: '₦20,000/mo', status: 'development', category: 'FinTech', stars: 0, reviews: 0
    },
    {
      id: 6, name: 'LocalMart Connect',
      description: 'Connecting local artisans and makers directly to customers. A marketplace built for Nigerian handmade and custom products.',
      creator: 'Amara Nwosu', creatorImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&q=80',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      price: 'Free for Sellers', status: 'development', category: 'Marketplace', stars: 0, reviews: 0
    }
  ],

  stories: [
    {
      id: 1, name: 'David Okafor', role: 'Product Designer → Founder',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      before: 'Freelancer, ₦30k/month', after: 'SaaS Founder, ₦280k/month',
      projects: 5, revenue: '₦280k/mo', skills: 8, growth: '+833%',
      quote: '🚀',
      story: '"LaunchPad didn\'t just fund me — they gave me a roadmap. I went from designing logos for clients to building my own product. The support from the community changed everything."',
      images: [
        'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&q=80',
        'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&q=80'
      ]
    },
    {
      id: 2, name: 'Amara Nwosu', role: 'Computer Science Graduate → Tech Founder',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
      before: 'Jobless graduate', after: 'Running 2 products',
      projects: 3, revenue: '₦120k/mo', skills: 5, growth: '+∞',
      quote: '💡',
      story: '"I graduated with no job and no direction. Within 8 months in LaunchPad, I have two live products and a growing customer base. This program is real, not hype."',
      images: [
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80',
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80'
      ]
    },
    {
      id: 3, name: 'Chidi Eze', role: 'Civil Servant → Digital Entrepreneur',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      before: 'Civil servant, unhappy', after: '3 clients, own business',
      projects: 4, revenue: '₦190k/mo', skills: 6, growth: '+540%',
      quote: '🔥',
      story: '"I had a government job and a side hustle going nowhere. LaunchPad helped me take the leap. The structured funding made the transition possible without financial stress."',
      images: [
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80',
        'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&q=80'
      ]
    }
  ],

  fundRequests: [
    { id: 'FR-001', member: 'David Okafor', amount: '₦20,000', stage: 'Stage 2', date: '2025-04-10', status: 'pending', purpose: 'Server infrastructure upgrade' },
    { id: 'FR-002', member: 'Amara Nwosu',  amount: '₦10,000', stage: 'Stage 1', date: '2025-04-08', status: 'pending', purpose: 'Domain and hosting' },
    { id: 'FR-003', member: 'Chidi Eze',    amount: '₦15,000', stage: 'Stage 3', date: '2025-04-05', status: 'approved', purpose: 'Marketing campaign' },
    { id: 'FR-004', member: 'David Okafor', amount: '₦20,000', stage: 'Stage 1', date: '2025-03-20', status: 'released', purpose: 'Initial development costs' },
  ],

  applications: [
    { id: 'APP-001', name: 'Kemi Adeyemi',   skill: 'UI/UX Design',     experience: '2 years', date: '2025-04-15', status: 'pending', email: 'kemi@example.com' },
    { id: 'APP-002', name: 'Emeka Obi',      skill: 'Backend Dev',       experience: '3 years', date: '2025-04-14', status: 'pending', email: 'emeka@example.com' },
    { id: 'APP-003', name: 'Ngozi Ibe',      skill: 'Digital Marketing', experience: '1 year',  date: '2025-04-12', status: 'approved', email: 'ngozi@example.com' },
    { id: 'APP-004', name: 'Tunde Bakare',   skill: 'Mobile Dev',        experience: '4 years', date: '2025-04-10', status: 'rejected', email: 'tunde@example.com' },
  ],

  notifications: {
    admin: [
      { type: 'alert',   title: 'New Funding Request', text: 'David Okafor submitted Stage 2 funding request for ₦20,000.', time: '2 hours ago', read: false },
      { type: 'info',    title: 'New Application',      text: 'Kemi Adeyemi applied to join LaunchPad.', time: '4 hours ago', read: false },
      { type: 'success', title: 'Progress Update',       text: 'Amara Nwosu submitted weekly progress report.', time: '1 day ago', read: true },
      { type: 'info',    title: 'New Application',      text: 'Emeka Obi applied — Backend Developer, 3 years exp.', time: '2 days ago', read: true },
    ],
    member: [
      { type: 'success', title: 'Stage 1 Funds Released!',   text: 'Your Stage 1 funding of ₦20,000 has been sent to your account.', time: '3 days ago', read: false },
      { type: 'info',    title: 'Progress Review Scheduled', text: 'Admin will review your latest submission on Friday.', time: '1 week ago', read: true },
      { type: 'warning', title: 'Proof Required',            text: 'Please upload proof of work for Stage 2 fund release.', time: '1 week ago', read: true },
    ]
  }
};

/* ─── NAVBAR ─────────────────────────────────────── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const burger = document.querySelector('.nav-burger');
  const mobileNav = document.querySelector('.nav-mobile');

  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Mark active page
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
  });

  // Update nav CTA based on auth state
  const user = Auth.getSession();
  const navCtaContainer = document.querySelector('.nav-cta');
  if (navCtaContainer && user) {
    navCtaContainer.innerHTML = `
      <a href="dashboard.html" class="btn btn-dark btn-sm">
        <span>⚡</span> Dashboard
      </a>
      <div class="nav-user">
        <div class="nav-avatar">${user.avatar || user.name.slice(0,2).toUpperCase()}</div>
      </div>`;
  }
}

/* ─── SCROLL ANIMATIONS ──────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

/* ─── COUNTER ANIMATION ──────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target') || el.textContent.replace(/[^0-9]/g, ''));
  const suffix = el.getAttribute('data-suffix') || '';
  const prefix = el.getAttribute('data-prefix') || '';
  const duration = 1800;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = prefix + current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));
}

/* ─── TOAST ──────────────────────────────────────── */
function showToast(message, type = 'info', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeIn .25s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ─── MODAL ──────────────────────────────────────── */
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (e.target.classList.contains('modal-close')) {
    e.target.closest('.modal-overlay')?.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ─── PRODUCTS PAGE ──────────────────────────────── */
function initProductsPage() {
  const grid = document.getElementById('products-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!grid) return;

  function renderProducts(filter = 'all') {
    const filtered = filter === 'all' ? Data.products :
                     filter === 'available' ? Data.products.filter(p => p.status === 'available') :
                     Data.products.filter(p => p.category.toLowerCase() === filter.toLowerCase());

    grid.innerHTML = filtered.map((p, i) => `
      <div class="card product-card animate-on-scroll animate-delay-${(i % 3) + 1}">
        <div class="product-card-img-wrap">
          <img class="product-card-img" src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="product-status">
            ${p.status === 'available'
              ? '<span class="badge badge-green">✓ Available</span>'
              : '<span class="badge badge-yellow">⚙ In Development</span>'}
          </div>
        </div>
        <div class="product-card-body">
          <div class="product-creator">
            <img class="creator-avatar" src="${p.creatorImg}" alt="${p.creator}">
            <span class="creator-name">by ${p.creator}</span>
            <span class="badge badge-gray" style="margin-left:auto">${p.category}</span>
          </div>
          <div class="product-name">${p.name}</div>
          <p class="product-desc">${p.description}</p>
          <div class="product-footer">
            <div class="product-price ${p.price === 'Free + Commission' || p.price === 'Free for Sellers' ? 'product-price-free' : ''}">${p.price || 'Free'}</div>
            ${p.stars > 0 ? `<div style="font-size:.82rem;color:#F59E0B">★ ${p.stars} <span style="color:var(--gray-300)">(${p.reviews})</span></div>` : '<span style="font-size:.78rem;color:var(--gray-400)">Coming Soon</span>'}
          </div>
        </div>
      </div>
    `).join('');
    initScrollAnimations();
  }

  renderProducts();

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });

  // Search
  const search = document.getElementById('product-search');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.toLowerCase();
      const cards = grid.querySelectorAll('.product-card');
      cards.forEach(c => {
        const name = c.querySelector('.product-name').textContent.toLowerCase();
        const desc = c.querySelector('.product-desc').textContent.toLowerCase();
        c.style.display = (name.includes(q) || desc.includes(q)) ? '' : 'none';
      });
    });
  }
}

/* ─── STORIES PAGE ───────────────────────────────── */
function initStoriesPage() {
  const grid = document.getElementById('stories-grid');
  if (!grid) return;

  grid.innerHTML = Data.stories.map((s, i) => `
    <div class="card story-card animate-on-scroll animate-delay-${i + 1}">
      <div class="story-card-header">
        <img class="story-avatar" src="${s.avatar}" alt="${s.name}">
        <div class="story-member-info">
          <div class="story-member-name">${s.name}</div>
          <div class="story-member-role">${s.role}</div>
          <div class="story-quote">${s.quote}</div>
        </div>
      </div>
      <div class="story-body">
        <div class="story-transformation">
          <div class="story-before">
            <div class="story-before-label">Before</div>
            <div class="story-before-text">${s.before}</div>
          </div>
          <div class="story-arrow">→</div>
          <div class="story-after">
            <div class="story-after-label">After</div>
            <div class="story-after-text">${s.after}</div>
          </div>
        </div>
        <div class="story-metrics">
          <div class="story-metric">
            <div class="story-metric-val">${s.projects}</div>
            <div class="story-metric-key">Projects</div>
          </div>
          <div class="story-metric">
            <div class="story-metric-val red">${s.revenue}</div>
            <div class="story-metric-key">Revenue</div>
          </div>
          <div class="story-metric">
            <div class="story-metric-val">${s.growth}</div>
            <div class="story-metric-key">Growth</div>
          </div>
        </div>
        <p class="story-text">${s.story}</p>
        <div class="story-imgs">
          <img src="${s.images[0]}" alt="Before">
          <img src="${s.images[1]}" alt="After">
        </div>
      </div>
    </div>
  `).join('');
  initScrollAnimations();
}

/* ─── APPLY PAGE ─────────────────────────────────── */
function initApplyPage() {
  const form = document.getElementById('apply-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<span style="display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,.4);border-top-color:white;border-radius:50%;animation:spin .7s linear infinite;margin-right:8px"></span>Submitting…';

    setTimeout(() => {
      const data = Object.fromEntries(new FormData(form));
      Auth.addMember(data);
      document.getElementById('apply-form-wrap').innerHTML = `
        <div class="success-screen">
          <div class="success-icon">🎉</div>
          <div class="success-title">Application Received!</div>
          <p class="success-text">
            Thank you <strong>${data.name}</strong>! Your application is under review.
            We'll reach out to <strong>${data.email}</strong> within 3 business days.
          </p>
          <a href="index.html" class="btn btn-primary" style="margin-top:24px">← Back to Home</a>
        </div>`;
    }, 1800);
  });
}

/* ─── LOGIN PAGE ─────────────────────────────────── */
function initLoginPage() {
  if (!document.getElementById('login-page')) return;

  // Redirect if already logged in
  if (Auth.isLoggedIn()) { window.location.href = 'dashboard.html'; return; }

  const form = document.getElementById('login-form');
  const emailInput = document.getElementById('login-email');
  const passInput  = document.getElementById('login-pass');
  const errorEl    = document.getElementById('login-error');
  const btn        = document.getElementById('login-btn');

  // Demo account quick-fill
  document.querySelectorAll('.demo-account').forEach(el => {
    el.addEventListener('click', () => {
      emailInput.value = el.dataset.email;
      passInput.value  = el.dataset.pass;
      emailInput.classList.add('demo-filled');
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    btn.disabled = true;
    btn.innerHTML = '<span style="display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,.4);border-top-color:white;border-radius:50%;animation:spin .7s linear infinite;margin-right:8px"></span>Signing in…';
    errorEl.style.display = 'none';

    setTimeout(() => {
      const result = Auth.login(emailInput.value.trim(), passInput.value.trim());
      if (result.success) {
        showToast('Welcome back, ' + result.user.name + '!', 'success');
        setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
      } else {
        errorEl.textContent = result.error;
        errorEl.style.display = 'block';
        btn.disabled = false;
        btn.innerHTML = 'Sign In <span>→</span>';
      }
    }, 1200);
  });
}

/* ─── DASHBOARD ──────────────────────────────────── */
function initDashboard() {
  if (!document.getElementById('dashboard-page')) return;

  const user = Auth.requireAuth();
  if (!user) return;

  // Fill user info
  document.querySelectorAll('[data-user-name]').forEach(el => el.textContent = user.name);
  document.querySelectorAll('[data-user-role]').forEach(el => el.textContent = user.role === 'admin' ? 'Administrator' : 'Member');
  document.querySelectorAll('[data-user-avatar]').forEach(el => el.textContent = user.avatar || user.name.slice(0,2).toUpperCase());

  // Show correct role panel
  document.querySelectorAll('[data-role-show]').forEach(el => {
    el.style.display = (el.dataset.roleShow === user.role || el.dataset.roleShow === 'all') ? '' : 'none';
  });

  // Sidebar navigation
  const sidebarLinks = document.querySelectorAll('.sidebar-link[data-panel]');
  const panels = document.querySelectorAll('.dash-panel');

  function activatePanel(panelId) {
    panels.forEach(p => p.classList.remove('active'));
    sidebarLinks.forEach(l => l.classList.remove('active'));
    const panel = document.getElementById(panelId);
    const link = document.querySelector(`.sidebar-link[data-panel="${panelId}"]`);
    if (panel) panel.classList.add('active');
    if (link) link.classList.add('active');
    document.querySelectorAll('[data-topbar-title]').forEach(el => {
      el.textContent = link ? link.querySelector('.sidebar-link-text')?.textContent || 'Dashboard' : 'Dashboard';
    });
  }

  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
      activatePanel(link.dataset.panel);
      // Close mobile sidebar
      document.querySelector('.sidebar')?.classList.remove('open');
      document.querySelector('.sidebar-overlay')?.classList.add('hidden');
    });
  });

  // Default panel
  activatePanel(user.role === 'admin' ? 'panel-overview' : 'panel-my-dashboard');

  // Mobile sidebar toggle
  const toggleBtn = document.querySelector('.sidebar-toggle-btn');
  const overlay = document.querySelector('.sidebar-overlay');
  const sidebar = document.querySelector('.sidebar');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('hidden');
    });
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.add('hidden');
    });
  }

  // Logout
  document.querySelectorAll('[data-logout]').forEach(el => {
    el.addEventListener('click', () => Auth.logout());
  });

  // Render content based on role
  if (user.role === 'admin') initAdminDashboard();
  else initMemberDashboard(user);

  // Progress bars animate
  setTimeout(() => {
    document.querySelectorAll('.progress-fill[data-width]').forEach(el => {
      el.style.width = el.dataset.width;
    });
    document.querySelectorAll('.stat-card-bar-fill[data-width]').forEach(el => {
      el.style.width = el.dataset.width;
    });
  }, 400);

  initScrollAnimations();
  initCounters();
}

function initAdminDashboard() {
  renderFundRequests();
  renderApplications();
  renderAdminMemberTable();
  renderAdminNotifications();
  renderAdminActivity();
  drawRevenueChart();
}

function initMemberDashboard(user) {
  renderMemberNotifications(user);
  renderMemberFundStages(user);
  renderMemberProgress(user);
}

/* Admin: Fund Requests Table */
function renderFundRequests() {
  const tbody = document.getElementById('fund-requests-table');
  if (!tbody) return;

  let requests = JSON.parse(localStorage.getItem('lp_fund_requests') || 'null') || Data.fundRequests;

  tbody.innerHTML = requests.map(r => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td>${r.member}</td>
      <td><strong>${r.amount}</strong></td>
      <td>${r.stage}</td>
      <td>${r.purpose}</td>
      <td>${r.date}</td>
      <td>
        ${r.status === 'pending' ? `<span class="badge badge-yellow">⏳ Pending</span>` :
          r.status === 'approved' ? `<span class="badge badge-green">✓ Approved</span>` :
          r.status === 'released' ? `<span class="badge badge-gray">💸 Released</span>` :
          `<span class="badge badge-red">✗ Rejected</span>`}
      </td>
      <td>
        <div class="dash-table-actions">
          ${r.status === 'pending' ? `
            <button class="tbl-btn tbl-btn-approve" onclick="handleFundAction('${r.id}','approved')">Approve</button>
            <button class="tbl-btn tbl-btn-reject"  onclick="handleFundAction('${r.id}','rejected')">Reject</button>` : ''}
          ${r.status === 'approved' ? `
            <button class="tbl-btn tbl-btn-release" onclick="handleFundAction('${r.id}','released')">Release</button>` : ''}
          ${r.status === 'released' || r.status === 'rejected' ? `<span style="font-size:.78rem;color:var(--gray-400)">Done</span>` : ''}
        </div>
      </td>
    </tr>
  `).join('');
}

window.handleFundAction = function(id, action) {
  let requests = JSON.parse(localStorage.getItem('lp_fund_requests') || 'null') || Data.fundRequests;
  const req = requests.find(r => r.id === id);
  if (req) {
    req.status = action;
    localStorage.setItem('lp_fund_requests', JSON.stringify(requests));
    renderFundRequests();
    const msgs = { approved: 'Fund request approved ✓', rejected: 'Fund request rejected', released: 'Funds released successfully 💸' };
    const types = { approved: 'success', rejected: 'error', released: 'success' };
    showToast(msgs[action], types[action]);
  }
};

/* Admin: Applications Table */
function renderApplications() {
  const tbody = document.getElementById('applications-table');
  if (!tbody) return;

  let apps = JSON.parse(localStorage.getItem('lp_applications') || 'null') || Data.applications;

  tbody.innerHTML = apps.map(a => `
    <tr>
      <td><strong>${a.id}</strong></td>
      <td>${a.name}</td>
      <td>${a.email}</td>
      <td>${a.skill}</td>
      <td>${a.experience}</td>
      <td>${a.date}</td>
      <td>
        ${a.status === 'pending'  ? `<span class="badge badge-yellow">⏳ Pending</span>`  :
          a.status === 'approved' ? `<span class="badge badge-green">✓ Approved</span>` :
          `<span class="badge badge-red">✗ Rejected</span>`}
      </td>
      <td>
        <div class="dash-table-actions">
          ${a.status === 'pending' ? `
            <button class="tbl-btn tbl-btn-approve" onclick="handleAppAction('${a.id}','approved')">Approve</button>
            <button class="tbl-btn tbl-btn-reject"  onclick="handleAppAction('${a.id}','rejected')">Reject</button>` :
          `<span style="font-size:.78rem;color:var(--gray-400)">Done</span>`}
        </div>
      </td>
    </tr>
  `).join('');
}

window.handleAppAction = function(id, action) {
  let apps = JSON.parse(localStorage.getItem('lp_applications') || 'null') || Data.applications;
  const app = apps.find(a => a.id === id);
  if (app) {
    app.status = action;
    localStorage.setItem('lp_applications', JSON.stringify(apps));
    renderApplications();
    showToast(action === 'approved' ? `${app.name} approved as member!` : `${app.name}'s application rejected`, action === 'approved' ? 'success' : 'error');
  }
};

/* Admin: Members Table */
function renderAdminMemberTable() {
  const el = document.getElementById('admin-members-list');
  if (!el) return;
  const members = Auth.getUsers().filter(u => u.role === 'member');
  el.innerHTML = members.map(m => `
    <div class="member-row">
      <div style="width:40px;height:40px;border-radius:50%;background:var(--grad-red);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:.85rem;flex-shrink:0">${m.avatar}</div>
      <div>
        <div class="member-row-name">${m.name}</div>
        <div class="member-row-info">${m.skill || 'Member'} · Joined ${m.joined}</div>
      </div>
      <div class="member-row-right">
        <div class="member-row-val">${m.projects || 0} projects</div>
        <div class="member-row-sub">${m.status === 'active' ? '🟢 Active' : '🟡 Pending'}</div>
      </div>
    </div>
  `).join('');
}

/* Admin: Notifications */
function renderAdminNotifications() {
  const el = document.getElementById('admin-notifs');
  if (!el) return;
  const icons = { alert: '🔴', info: '🔵', success: '🟢', warning: '🟡' };
  el.innerHTML = Data.notifications.admin.map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}">
      <div class="notif-icon ${n.type}">${icons[n.type]}</div>
      <div>
        <div class="notif-title">${n.title}</div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>
  `).join('');
}

/* Admin: Activity Timeline */
function renderAdminActivity() {
  const el = document.getElementById('admin-activity');
  if (!el) return;
  const items = [
    { dot: 'red',   title: 'Fund request submitted', time: '2 hours ago', desc: 'David Okafor: Stage 2 — ₦20,000' },
    { dot: 'green', title: 'Application approved',   time: '4 hours ago', desc: 'Ngozi Ibe joined as Member' },
    { dot: 'blue',  title: 'Progress report',        time: '1 day ago',   desc: 'Amara Nwosu submitted weekly update' },
    { dot: 'red',   title: 'Funds released',         time: '2 days ago',  desc: 'David Okafor Stage 1 — ₦20,000' },
    { dot: 'gray',  title: 'New product launched',   time: '3 days ago',  desc: 'EduLaunch LMS went live' },
  ];
  el.innerHTML = `<div class="timeline">${items.map(item => `
    <div class="timeline-item">
      <div class="timeline-dot ${item.dot}"></div>
      <div class="timeline-title">${item.title}</div>
      <div class="timeline-time">${item.time}</div>
      <div class="timeline-desc">${item.desc}</div>
    </div>
  `).join('')}</div>`;
}

/* Admin: Revenue Chart */
function drawRevenueChart() {
  const canvas = document.getElementById('revenue-chart');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth || 600;
  canvas.height = 220;

  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const values = [42000, 68000, 95000, 128000, 185000, 240000, 310000];
  const maxVal = Math.max(...values) * 1.1;

  const pad = { top: 20, right: 20, bottom: 36, left: 56 };
  const w = canvas.width - pad.left - pad.right;
  const h = canvas.height - pad.top - pad.bottom;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Grid lines
  ctx.strokeStyle = '#F0F0F0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (h / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + w, y); ctx.stroke();
    ctx.fillStyle = '#AAAAAA'; ctx.font = '11px Inter,sans-serif'; ctx.textAlign = 'right';
    const lbl = Math.round(maxVal - (maxVal / 4) * i);
    ctx.fillText('₦' + (lbl >= 1000 ? Math.round(lbl/1000) + 'k' : lbl), pad.left - 8, y + 4);
  }

  // Gradient fill
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + h);
  grad.addColorStop(0, 'rgba(232,25,44,0.25)');
  grad.addColorStop(1, 'rgba(232,25,44,0.01)');

  const pts = values.map((v, i) => ({
    x: pad.left + (w / (values.length - 1)) * i,
    y: pad.top + h - (v / maxVal) * h
  }));

  ctx.beginPath();
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.lineTo(pts[pts.length-1].x, pad.top + h);
  ctx.lineTo(pts[0].x, pad.top + h);
  ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();

  // Line
  ctx.beginPath();
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = '#E8192C'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke();

  // Dots + labels
  pts.forEach((p, i) => {
    ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#E8192C'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#555'; ctx.font = '11px Inter,sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(months[i], p.x, pad.top + h + 20);
  });
}

/* Member: Fund Stages */
function renderMemberFundStages(user) {
  const el = document.getElementById('member-fund-stages');
  if (!el) return;

  const total = user.fund_total || 50000;
  const released = user.fund_released || 35000;
  const stages = [
    { num: 1, title: 'Stage 1 — Initial',      amount: Math.round(total * .4),  status: 'released' },
    { num: 2, title: 'Stage 2 — Midpoint',      amount: Math.round(total * .3),  status: released > total * .4 ? 'released' : 'active' },
    { num: 3, title: 'Stage 3 — Final Release', amount: Math.round(total * .3),  status: 'pending'  }
  ];

  el.innerHTML = `<div class="fund-stages">${stages.map(s => `
    <div class="fund-stage ${s.status}">
      <div class="fund-stage-num">${s.status === 'released' ? '✓' : s.num}</div>
      <div class="fund-stage-info">
        <div class="fund-stage-title">${s.title}</div>
        <div class="fund-stage-amt">₦${s.amount.toLocaleString()}</div>
      </div>
      <div class="fund-stage-status">
        ${s.status === 'released' ? '✓ Released' : s.status === 'active' ? '⏳ Awaiting Proof' : '🔒 Locked'}
      </div>
    </div>
  `).join('')}</div>`;
}

/* Member: Progress Bars */
function renderMemberProgress(user) {
  const el = document.getElementById('member-progress-bars');
  if (!el) return;
  const items = [
    { label: 'Projects Completed', val: user.projects || 5, max: 10, pct: ((user.projects||5)/10*100).toFixed(0), color: '' },
    { label: 'Revenue Generated',  val: '₦' + ((user.revenue||280000)/1000).toFixed(0) + 'k', max: null, pct: Math.min(((user.revenue||280000)/500000*100),100).toFixed(0), color: 'green' },
    { label: 'Skills Learned',     val: user.skills_learned || 8, max: 12, pct: (((user.skills_learned||8)/12)*100).toFixed(0), color: 'blue' },
    { label: 'Fund Utilisation',   val: `${(((user.fund_released||35000)/(user.fund_total||50000))*100).toFixed(0)}%`, max: null, pct: (((user.fund_released||35000)/(user.fund_total||50000))*100).toFixed(0), color: 'yellow' }
  ];
  el.innerHTML = items.map(item => `
    <div class="progress-bar-wrap">
      <div class="progress-bar-label">${item.label} <span>${item.val}${item.max ? ' / ' + item.max : ''}</span></div>
      <div class="progress-bar"><div class="progress-fill ${item.color}" data-width="${item.pct}%" style="width:0%"></div></div>
    </div>
  `).join('');
}

/* Member: Notifications */
function renderMemberNotifications(user) {
  const el = document.getElementById('member-notifs');
  if (!el) return;
  const icons = { alert: '🔴', info: '🔵', success: '🟢', warning: '🟡' };
  el.innerHTML = Data.notifications.member.map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}">
      <div class="notif-icon ${n.type}">${icons[n.type]}</div>
      <div>
        <div class="notif-title">${n.title}</div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>
  `).join('');
}

/* Upload area */
function initUploadArea() {
  document.querySelectorAll('.upload-area').forEach(area => {
    area.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('drag-over'); });
    area.addEventListener('dragleave', () => area.classList.remove('drag-over'));
    area.addEventListener('drop', e => {
      e.preventDefault(); area.classList.remove('drag-over');
      const files = e.dataTransfer.files;
      if (files.length) handleFileUpload(files, area);
    });
    area.addEventListener('click', () => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.multiple = true; inp.accept = 'image/*,.pdf,.doc,.docx';
      inp.onchange = () => handleFileUpload(inp.files, area);
      inp.click();
    });
  });
}

function handleFileUpload(files, area) {
  const names = Array.from(files).map(f => f.name).join(', ');
  area.innerHTML = `
    <div class="upload-icon">✅</div>
    <div class="upload-title">Files ready: ${files.length} file(s)</div>
    <div class="upload-hint">${names}</div>`;
  showToast(`${files.length} file(s) selected`, 'success');
}

/* Progress submission form */
function initProgressForm() {
  const form = document.getElementById('progress-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Submitting…';
    setTimeout(() => {
      showToast('Progress update submitted successfully!', 'success');
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Submit Update';
    }, 1500);
  });
}

/* Fund request form */
function initFundRequestForm() {
  const form = document.getElementById('fund-request-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    setTimeout(() => {
      showToast('Funding request sent to admin!', 'info');
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Submit Request';
    }, 1400);
  });
}

/* ─── INIT ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  Auth.init();
  initNavbar();
  initScrollAnimations();
  initCounters();
  initProductsPage();
  initStoriesPage();
  initApplyPage();
  initLoginPage();
  initDashboard();
  initUploadArea();
  initProgressForm();
  initFundRequestForm();
});

window.addEventListener('resize', () => {
  const canvas = document.getElementById('revenue-chart');
  if (canvas) { canvas.width = canvas.offsetWidth || 600; drawRevenueChart(); }
});
