/* ============================================
   Network Lab Website - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  // ================================
  // 1. Dark / Light Mode Toggle
  // ================================
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
  const html = document.documentElement;

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  // ================================
  // 2. Scroll Animations (Intersection Observer)
  // ================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in-up').forEach(el => {
    fadeObserver.observe(el);
  });

  // ================================
  // 3. Labs Search & Filter
  // ================================
  const searchInput = document.getElementById('labSearch');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const labCards = document.querySelectorAll('.lab-card-item');

  let currentFilter = 'all';

  if (searchInput) {
    searchInput.addEventListener('input', filterLabs);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      filterLabs();
    });
  });

  function filterLabs() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    labCards.forEach(card => {
      const title = card.getAttribute('data-title').toLowerCase();
      const category = card.getAttribute('data-category');
      const desc = card.getAttribute('data-desc').toLowerCase();

      const matchesSearch = title.includes(query) || desc.includes(query);
      const matchesFilter = currentFilter === 'all' || category === currentFilter;

      if (matchesSearch && matchesFilter) {
        card.style.display = '';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
      }
    });
  }

  // ================================
  // 4. Dynamic Lab Details Loader
  // ================================
  const labDetailContainer = document.getElementById('labDetailContainer');

  if (labDetailContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const labId = urlParams.get('lab');

    if (labId && labData[labId]) {
      renderLabDetail(labData[labId]);
    } else {
      labDetailContainer.innerHTML = `
        <div class="text-center py-5">
          <i class="fas fa-exclamation-triangle fa-3x text-warning mb-3"></i>
          <h3 class="text-primary">Lab Not Found</h3>
          <p class="text-secondary">The requested lab does not exist. Please return to the labs page.</p>
          <a href="labs.html" class="btn btn-primary-custom mt-3">Back to Labs</a>
        </div>
      `;
    }
  }

  function renderLabDetail(lab) {
    document.getElementById('labDetailTitle').textContent = lab.title;
    document.getElementById('labDetailDesc').textContent = lab.description;
    document.getElementById('labDetailDifficulty').textContent = lab.difficulty;
    document.getElementById('labDetailDifficulty').className = `badge-difficulty ${lab.difficultyClass}`;
    document.getElementById('labDetailCategory').textContent = lab.category;

    // Objectives
    const objectivesHtml = lab.objectives.map(obj => `<li><i class="fas fa-check-circle text-success me-2"></i>${obj}</li>`).join('');
    document.getElementById('labObjectives').innerHTML = objectivesHtml;

    // Results
    const resultsHtml = lab.results.map(res => `<li><i class="fas fa-check-circle text-success me-2"></i>${res}</li>`).join('');
    document.getElementById('labResults').innerHTML = resultsHtml;

    // CLI Config
    document.getElementById('labConfig').textContent = lab.config;

    // Download link
    const downloadLink = document.getElementById('pktDownload');
    if (downloadLink) {
      if (lab.pktFile) {
        downloadLink.href = `labs/${lab.pktFile}`;
        downloadLink.style.display = 'inline-flex';
      } else {
        downloadLink.style.display = 'none';
      }
    }
  }

  // ================================
  // 5. Navbar Active Link
  // ================================
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});

// ==========================================
// Lab Data Object
// ==========================================
const labData = {
  vlan: {
    title: 'VLAN Configuration',
    description: 'Configure multiple VLANs on a Cisco switch to segment network traffic and improve security.',
    difficulty: 'Beginner',
    difficultyClass: 'badge-beginner',
    category: 'Switching',
    objectives: [
      'Create VLANs 10, 20, and 30',
      'Assign switch ports to appropriate VLANs',
      'Verify VLAN configuration with show commands',
      'Test inter-VLAN communication before routing'
    ],
    results: [
      'VLANs successfully created and ports assigned',
      'Hosts in same VLAN can communicate',
      'Hosts in different VLANs are isolated',
      'Configuration saved to startup-config'
    ],
    config: `! VLAN Configuration
enable
configure terminal
vlan 10
 name SALES
vlan 20
 name HR
vlan 30
 name IT
exit

interface range fa0/1-8
 switchport mode access
 switchport access vlan 10

interface range fa0/9-16
 switchport mode access
 switchport access vlan 20

interface range fa0/17-24
 switchport mode access
 switchport access vlan 30

end
write memory`,
    pktFile: 'vlan-config.pkt'
  },
  static: {
    title: 'Static Routing',
    description: 'Manually configure static routes between multiple networks using Cisco routers.',
    difficulty: 'Beginner',
    difficultyClass: 'badge-beginner',
    category: 'Routing',
    objectives: [
      'Configure IP addresses on router interfaces',
      'Add static routes for remote networks',
      'Verify routing table entries',
      'Test end-to-end connectivity'
    ],
    results: [
      'All interfaces are up/up',
      'Routing table shows static routes',
      'Ping successful between all networks',
      'No routing loops detected'
    ],
    config: `! Static Routing Configuration
enable
configure terminal

! Router 1
interface g0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown

interface g0/1
 ip address 10.0.0.1 255.255.255.252
 no shutdown

ip route 192.168.2.0 255.255.255.0 10.0.0.2
ip route 192.168.3.0 255.255.255.0 10.0.0.2

end
write memory`,
    pktFile: 'static-routing.pkt'
  },
  ospf: {
    title: 'OSPF Configuration',
    description: 'Implement OSPF dynamic routing protocol for automatic route discovery and convergence.',
    difficulty: 'Advanced',
    difficultyClass: 'badge-advanced',
    category: 'Routing',
    objectives: [
      'Enable OSPF process on routers',
      'Advertise networks in correct areas',
      'Verify neighbor adjacencies',
      'Test convergence after a link failure'
    ],
    results: [
      'OSPF neighbors in FULL state',
      'All routes learned dynamically',
      'LSDB synchronized across area',
      'Convergence time under 30 seconds'
    ],
    config: `! OSPF Configuration
enable
configure terminal

router ospf 1
 router-id 1.1.1.1
 network 192.168.1.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0

! Interface cost adjustments (optional)
interface g0/1
 ip ospf cost 10

end
write memory`,
    pktFile: 'ospf-config.pkt'
  },
  dhcp: {
    title: 'DHCP Server',
    description: 'Configure a Cisco router as a DHCP server to automatically assign IP addresses.',
    difficulty: 'Beginner',
    difficultyClass: 'badge-beginner',
    category: 'Infrastructure',
    objectives: [
      'Configure DHCP pool with network range',
      'Set default gateway and DNS server',
      'Exclude reserved IP addresses',
      'Verify client receives IP via DHCP'
    ],
    results: [
      'DHCP pool created successfully',
      'Clients receive correct IP/subnet/gateway',
      'Excluded IPs are not assigned',
      'DHCP bindings table populated'
    ],
    config: `! DHCP Server Configuration
enable
configure terminal

ip dhcp excluded-address 192.168.1.1 192.168.1.10
ip dhcp excluded-address 192.168.1.254

ip dhcp pool LAN-POOL
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
 dns-server 8.8.8.8 8.8.4.4
 domain-name lab.local
 lease 2

interface g0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown

end
write memory`,
    pktFile: 'dhcp-server.pkt'
  },
  nat: {
    title: 'NAT Configuration',
    description: 'Implement Network Address Translation to allow private hosts to access the internet.',
    difficulty: 'Advanced',
    difficultyClass: 'badge-advanced',
    category: 'Infrastructure',
    objectives: [
      'Configure inside and outside interfaces',
      'Create ACL for NAT translation',
      'Configure PAT overload',
      'Verify NAT translations'
    ],
    results: [
      'NAT interfaces correctly defined',
      'PAT overload translating multiple hosts',
      'Private hosts reach public destinations',
      'NAT translation table shows entries'
    ],
    config: `! NAT / PAT Configuration
enable
configure terminal

interface g0/0
 ip address 192.168.1.1 255.255.255.0
 ip nat inside
 no shutdown

interface g0/1
 ip address 203.0.113.1 255.255.255.252
 ip nat outside
 no shutdown

access-list 1 permit 192.168.1.0 0.0.0.255

ip nat inside source list 1 interface g0/1 overload

! Default route to ISP
ip route 0.0.0.0 0.0.0.0 203.0.113.2

end
write memory`,
    pktFile: 'nat-config.pkt'
  },
  intervlan: {
    title: 'Inter-VLAN Routing',
    description: 'Enable communication between VLANs using a router-on-a-stick configuration.',
    difficulty: 'Advanced',
    difficultyClass: 'badge-advanced',
    category: 'Switching',
    objectives: [
      'Configure trunk port on switch',
      'Create subinterfaces on router',
      'Enable 802.1Q encapsulation',
      'Verify routing between VLANs'
    ],
    results: [
      'Trunk link operational with allowed VLANs',
      'Router subinterfaces active',
      'Hosts in different VLANs can communicate',
      'Correct encapsulation on each subinterface'
    ],
    config: `! Router-on-a-Stick Configuration
enable
configure terminal

! Switch - Trunk Port
interface g0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
 no shutdown

! Router - Subinterfaces
interface g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0

interface g0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0

interface g0/0.30
 encapsulation dot1Q 30
 ip address 192.168.30.1 255.255.255.0

end
write memory`,
    pktFile: 'inter-vlan-routing.pkt'
  }
};

