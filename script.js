// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (toggle && navMenu) {
  toggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#nav-menu a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => sectionObserver.observe(s));

// Fade-in on scroll
const fadeTargets = document.querySelectorAll(
  '.project-card, .timeline-item, .hero-name, .hero-tagline, .hero-bio, .hero-cta, .hero-visual, .contact-body, .section-header'
);

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger cards and timeline items
      const delay = entry.target.closest('.projects-grid, .timeline') ? i * 60 : 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

fadeTargets.forEach(el => {
  el.classList.add('fade-in');
  fadeObserver.observe(el);
});

// ── Career Journey ─────────────────────────────────────────
const journeyData = [
  {
    tag: "Charles & Keith Group",
    title: "Sales and Operations Associate",
    company: "Charles & Keith Group",
    dates: "Sep 2018 – Aug 2019",
    desc: "My first dive into e-commerce right out of university. Got a sense of how online retail actually operates — from mapping user journeys to commercial analysis and performance tracking.",
    skills: ["🛒 E-commerce", "🗺️ User journey mapping", "📊 Commercial analysis"]
  },
  {
    tag: "Shopee",
    title: "Business Development Consultant · Regional Business Development",
    company: "Shopee",
    dates: "Sep 2019 – Mar 2022",
    desc: "Started off managing a portfolio of key merchants and helping them grow their business on the platform. Later transitioned into a regional role, working on an internal automation tool for pricing and assortment checks — to ease the exact pains I'd experienced as an account manager myself.",
    skills: ["🤝 Account management", "📈 Business development", "⚙️ Process automation"]
  },
  {
    tag: "Glints",
    title: "Senior Regional Operations Associate",
    company: "Glints",
    dates: "Apr 2022 – Apr 2024",
    desc: "Classic startup life — wore a lot of hats across product operations, business ops and change management. This is where I really built my foundation in process excellence, change management and user enablement.",
    skills: ["🧩 Product operations", "🛠️ Process excellence", "🔄 Change management", "🚀 User enablement"]
  },
  {
    tag: "Public Service Division",
    title: "Senior Analyst, Change Management",
    company: "Public Service Division",
    dates: "May 2024 – Apr 2025",
    desc: "My first time implementing an enterprise SaaS system at proper scale — a solid learning ground for large-scale stakeholder engagement and structured change management.",
    skills: ["☁️ Enterprise SaaS implementation", "👥 Stakeholder engagement"]
  },
  {
    tag: "Shopee",
    title: "Senior Business Analyst, Regional Operations",
    company: "Shopee",
    dates: "Jul 2025 – Nov 2026",
    desc: "Came back to Shopee but switched things up — moved into anti-fraud, risk and trust & safety. Really opened my eyes to thinking about the business holistically and balancing risk, commercial goals and user experience all at once.",
    skills: ["🛡️ Risk management", "🔍 Anti-fraud", "🔒 Trust & safety"]
  }
];

function initJourney() {
  const nodes = document.querySelectorAll('button.journey-node');
  const panel = document.getElementById('journey-panel');
  if (!nodes.length || !panel) return;

  const chips = (list, cls) =>
    list.map(skill => `<li class="skill-chip ${cls}">${skill}</li>`).join('');

  function showEntry(index) {
    const d = journeyData[index];
    const earlier = journeyData.slice(0, index).flatMap(e => e.skills);
    panel.classList.add('fading');
    setTimeout(() => {
      panel.innerHTML = `
        <div class="panel-tag">${d.tag}</div>
        <p class="panel-title">${d.title}</p>
        <p class="panel-meta">${d.company} &nbsp;·&nbsp; ${d.dates}</p>
        <p class="panel-desc">${d.desc}</p>
        <div class="panel-skills">
          <p class="panel-skills-label">Skills gained</p>
          <ul class="panel-skills-list">${chips(d.skills, 'is-new')}</ul>
          ${earlier.length ? `
            <p class="panel-skills-label">Built on</p>
            <ul class="panel-skills-list">${chips(earlier, 'is-earlier')}</ul>` : ''}
        </div>
      `;
      panel.classList.remove('fading');
    }, 150);
  }

  nodes.forEach((node, i) => {
    node.addEventListener('click', () => {
      nodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      showEntry(i);
    });
  });

  // Activate the most recent (last) entry by default
  const defaultIndex = journeyData.length - 1;
  nodes[defaultIndex].classList.add('active');
  showEntry(defaultIndex);
}

initJourney();
