// ===== CURSOR PERSONALIZADO =====
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

if (cursor && follower) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    }, 50);
  });

  // Efeito hover em links e botões
  document.querySelectorAll('a, button, .contact-card, .feature-card, .school-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
      follower.style.borderColor = 'var(--cor-vermelho)';
    });
    el.addEventListener('mouseleave', () => {
      follower.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.borderColor = 'var(--cor-vermelho-light)';
    });
  });
}

// ===== MENU MOBILE =====
const mobileToggle = document.getElementById('mobileToggle');
const nav = document.querySelector('.nav');

if (mobileToggle && nav) {
  mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    mobileToggle.innerHTML = nav.classList.contains('active') 
      ? '<i class="fas fa-times"></i>' 
      : '<i class="fas fa-bars"></i>';
  });
}

// ===== BUSCA DE CONTATOS =====
const searchInput = document.getElementById('searchInput');
const contactsGrid = document.getElementById('contactsGrid');

if (searchInput && contactsGrid) {
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const cards = contactsGrid.querySelectorAll('.contact-card');
    
    cards.forEach(card => {
      const name = card.dataset.name || '';
      const sector = card.dataset.sector || '';
      const text = card.textContent.toLowerCase();
      
      if (name.includes(term) || sector.includes(term) || text.includes(term)) {
        card.style.display = 'flex';
        card.classList.add('fade-in');
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// ===== FILTROS POR SETOR =====
const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Atualiza botões
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.dataset.filter;
      const cards = document.querySelectorAll('.contact-card');
      
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.sector === filter) {
          card.style.display = 'flex';
          card.classList.add('fade-in');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

const whatsappButtons = document.querySelectorAll('.btn-whatsapp-sm, .btn-whatsapp');
if (whatsappButtons.length) {
  whatsappButtons.forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.contact-card') || button.closest('.supervisor-card');
      if (!card) return;
      const telLink = card.querySelector('.phones a[href^="tel:"]') || card.querySelector('a[href^="tel:"]');
      if (!telLink) return;
      const raw = telLink.getAttribute('href').replace(/\D/g, '');
      const phone = raw ? `55${raw}` : null;
      if (phone) {
        window.open(`https://wa.me/${phone}`, '_blank');
      }
    });
  });
}

// ===== COPIAR TELEFONE =====
if (typeof ClipboardJS !== 'undefined') {
  const clipboard = new ClipboardJS('.btn-copy', {
    text: trigger => trigger.dataset.clipboard
  });

  const toast = document.getElementById('toast');
  
  clipboard.on('success', () => {
    if (toast) {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2000);
    }
  });
}

// ===== TABS - GESTORES ESCOLARES =====
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

if (tabBtns.length) {
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(tab).classList.add('active');
      
      // Inicializa mapa se necessário
      if (tab === 'mapa' && typeof L !== 'undefined') {
        initMap();
      }
    });
  });
}

// ===== MAPA LEAFLET =====
function initMap() {
  const mapEl = document.getElementById('map');
  if (!mapEl || mapEl._leaflet_id) return;
  
  // Coordenadas de Concórdia-SC
  const map = L.map('map').setView([-27.2344, -52.0278], 12);
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);
  
  // Exemplo de marcadores
  const escolas = [
    { lat: -27.2344, lng: -52.0278, name: 'EB Centro', type: 'urban' },
    { lat: -27.25, lng: -52.04, name: 'EB Rural Norte', type: 'rural' },
    // Adicione mais escolas aqui
  ];
  
  escolas.forEach(escola => {
    const color = escola.type === 'urban' ? '#c41e3a' : '#27ae60';
    L.circleMarker([escola.lat, escola.lng], {
      radius: 8,
      fillColor: color,
      color: '#fff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.8
    }).addTo(map).bindPopup(`<strong>${escola.name}</strong><br>${escola.type === 'urban' ? 'Urbana' : 'Rural'}`);
  });
}

const schoolsGrid = document.getElementById('schoolsGrid');
const searchSchool = document.getElementById('searchSchool');

const gestoresEscolas = [
  {
    unidade: 'CEJA - CENTRO DE EDUCAÇÃO DE JOVENS E ADULTOS',
    gestor: 'Tatiane Maria Colla',
    email: 'diretor700541@sed.sc.gov.br',
    telefones: { direcao: '3482-6221', assessoria: '3482-6091', secretaria: '3482-6092', pedagogico: '3482-6079' }
  },
  {
    unidade: 'EEB CARLOS CHAGAS',
    gestor: 'Josseane Benjamini',
    email: 'diretor51373@sed.sc.gov.br',
    telefones: { direcao: '3482-6162', secretaria: '3482-6075' }
  },
  {
    unidade: 'EEB CARLOS FRIES',
    gestor: 'Eunice Gheno',
    email: 'diretor51160@sed.sc.gov.br',
    telefones: { direcao: '3482-6073', secretaria: '3482-6074' }
  },
  {
    unidade: 'EEB DEODORO',
    gestor: 'Roseli Dally',
    email: 'diretor49093@sed.sc.gov.br',
    telefones: { direcao: '3482-6096', secretaria: '3482-6095', pedagogico: '3482-6114' }
  },
  {
    unidade: 'EEB DOGELLO GOSS',
    gestor: 'Patrícia Fernanda Moers Pastre',
    email: 'diretor49107@sed.sc.gov.br',
    telefones: { secretaria: '3482-6247' }
  },
  {
    unidade: 'EEB DOIS IRMÃOS',
    gestor: 'Andréia Rosane Longhini Balzan',
    email: 'diretor49255@sed.sc.gov.br',
    telefones: { secretaria: '3482-6080' }
  },
  {
    unidade: 'EEB DOM FELÍCIO CÉSAR DA CUNHA VASCONCELOS',
    gestor: 'Cleide Teresinha de Moraes Veruck',
    email: 'diretor46558@sed.sc.gov.br',
    telefones: { direcao: '3482-6077', secretaria: '3482-6076', pedagogico: '3482-6119' }
  },
  {
    unidade: 'EEB DOMINGOS MAGARINOS',
    gestor: 'Aline Diersmann',
    email: 'diretor49654@sed.sc.gov.br',
    telefones: { secretaria: '3482-6033' }
  },
  {
    unidade: 'EEB IRMÃ ANUNCIATA SPERANDIO',
    gestor: 'Rosangela Freis Schwingel',
    email: 'diretor49727@sed.sc.gov.br',
    telefones: { direcao: '3482-6128', secretaria: '3482-6087' }
  },
  {
    unidade: 'EEB ISABEL DA SILVA TELLES',
    gestor: 'Debora Marina Dos Santos',
    email: 'diretor46566@sed.sc.gov.br',
    telefones: { direcao: '3482-6070', secretaria: '3482-6082' }
  },
  {
    unidade: 'EEB JOSÉ PEREZAN',
    gestor: 'Sandra Lesse',
    email: 'diretor48160@sed.sc.gov.br',
    telefones: { direcao: '3482-6249' }
  },
  {
    unidade: 'EEB PROF MANSUETO BOFF',
    gestor: 'Sandra Mara Gosenheimer',
    email: 'diretor48720@sed.sc.gov.br',
    telefones: { direcao: '3482-6125', secretaria: '3482-6097', pedagogico: '3482-6098' }
  },
  {
    unidade: 'EEB PROF OLAVO CECCO RIGON',
    gestor: 'Maristela Aires Pinto',
    email: 'diretor48658@sed.sc.gov.br',
    telefones: { direcao: '3482-6053', assessoria: '3482-6093', secretaria: '3482-6052', pedagogico: '3482-6094' }
  },
  {
    unidade: 'EEB SÃO JOÃO BATISTA DE LA SALLE',
    gestor: 'Janete da Silva',
    email: 'diretor49662@sed.sc.gov.br',
    telefones: { secretaria: '3482-6088', pedagogico: '3482-6105' }
  },
  {
    unidade: 'EEB TEIXEIRA DE FREITAS',
    gestor: 'Andréia Rosana Auer Raizer',
    email: 'diretor49670@sed.sc.gov.br',
    telefones: { direcao: '3482-6078', secretaria: '3482-6071' }
  },
  {
    unidade: 'EEB VIDAL RAMOS JÚNIOR',
    gestor: 'Marta Ines de Mello',
    email: 'diretor48208@sed.sc.gov.br',
    telefones: { assessoria: '3482-6090', secretaria: '3482-6089', pedagogico: '3482-6083' }
  },
  {
    unidade: 'EEB WALTER FONTANA',
    gestor: 'Roberta Favaretto',
    email: 'diretor49697@sed.sc.gov.br',
    telefones: { direcao: '3482-6084', secretaria: '3482-6085', pedagogico: '3482-6086' }
  },
  {
    unidade: 'EEF FRANCISCO BAGATINI',
    gestor: 'Maritania Rosangela Haas Bonissoni',
    email: 'diretor49301@sed.sc.gov.br',
    telefones: { direcao: '3482-6250' }
  },
  {
    unidade: 'EEF FREYA HOFEMANN WETTENGEL',
    gestor: 'Alexandra Dallagnol Gedua',
    email: 'diretor47716@sed.sc.gov.br',
    telefones: { secretaria: '3482-6251' }
  },
  {
    unidade: 'EEB ELÍDIA MARIA BIEZUS',
    gestor: 'Loreni Ruraro Savoldi',
    email: 'diretor48739@sed.sc.gov.br',
    telefones: { direcao: '3482-6248' }
  }
];

function onlyDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

function createPhoneLink(label, rawPhone) {
  const digits = onlyDigits(rawPhone);
  if (!digits) return null;

  const link = document.createElement('a');
  link.href = `tel:${digits}`;

  const icon = document.createElement('i');
  icon.className = 'fas fa-phone';

  link.appendChild(icon);
  link.appendChild(document.createTextNode(` ${label}: ${rawPhone}`));
  return link;
}

function createSchoolCard(school) {
  const card = document.createElement('div');
  card.className = 'school-card';
  card.setAttribute('data-tilt', '');
  card.dataset.name = `${school.unidade} ${school.gestor} ${school.email}`.toLowerCase();

  const avatar = document.createElement('div');
  avatar.className = 'contact-avatar';
  avatar.innerHTML = '<i class="fas fa-school"></i>';

  const info = document.createElement('div');
  info.className = 'contact-info';

  const title = document.createElement('h4');
  title.textContent = school.unidade;

  const gestor = document.createElement('span');
  gestor.className = 'sector-tag';
  gestor.textContent = school.gestor;

  const phones = document.createElement('div');
  phones.className = 'phones';

  const emailLink = document.createElement('a');
  emailLink.href = `mailto:${school.email}`;
  emailLink.innerHTML = `<i class="fas fa-envelope"></i> ${school.email}`;
  phones.appendChild(emailLink);

  const phoneLinks = [
    createPhoneLink('Direção', school.telefones?.direcao),
    createPhoneLink('Assessoria', school.telefones?.assessoria),
    createPhoneLink('Secretaria', school.telefones?.secretaria),
    createPhoneLink('Pedagógico', school.telefones?.pedagogico)
  ].filter(Boolean);

  phoneLinks.forEach(l => phones.appendChild(l));

  info.appendChild(title);
  info.appendChild(gestor);
  info.appendChild(phones);

  card.appendChild(avatar);
  card.appendChild(info);
  return card;
}

function renderGestoresEscolas() {
  if (!schoolsGrid) return;
  schoolsGrid.innerHTML = '';

  const fragment = document.createDocumentFragment();
  gestoresEscolas.forEach(school => {
    fragment.appendChild(createSchoolCard(school));
  });

  schoolsGrid.appendChild(fragment);
  setupTilt(document.querySelectorAll('[data-tilt]'));
  registerScrollAnimation(document.querySelectorAll('.school-card'));
}

// ===== ANIMAÇÃO AO SCROLL =====
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function registerScrollAnimation(elements) {
  Array.from(elements || []).forEach(el => {
    if (el.dataset.scrollAnimationReady === '1') return;
    el.dataset.scrollAnimationReady = '1';
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

registerScrollAnimation(document.querySelectorAll('.feature-card, .contact-card, .school-card, .mini-app-card'));

function setupTilt(elements) {
  Array.from(elements || []).forEach(card => {
    if (card.dataset.tiltReady === '1') return;
    card.dataset.tiltReady = '1';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}

setupTilt(document.querySelectorAll('[data-tilt]'));

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
  // Animação inicial dos elementos
  document.querySelectorAll('.fade-in, .fade-in-up, .float-in').forEach(el => {
    el.style.animationDelay = el.style.animationDelay || '0s';
  });

  renderGestoresEscolas();
  if (searchSchool && schoolsGrid) {
    searchSchool.addEventListener('input', (e) => {
      const term = String(e.target.value || '').toLowerCase().trim();
      const cards = schoolsGrid.querySelectorAll('.school-card');

      cards.forEach(card => {
        const haystack = (card.dataset.name || '') + ' ' + card.textContent.toLowerCase();
        if (!term || haystack.includes(term)) {
          card.style.display = 'flex';
          card.classList.add('fade-in');
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
  
  // Inicializa mapa se estiver na aba ativa
  if (document.getElementById('mapa')?.classList.contains('active')) {
    initMap();
  }
});
