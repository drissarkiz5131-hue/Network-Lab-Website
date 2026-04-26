<div align="center">

# 🌐 Network Lab Portfolio

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Cisco](https://img.shields.io/badge/Cisco-1BA0D7?style=flat-square&logo=cisco&logoColor=white)](https://www.cisco.com/)

> **A professional technical portfolio for IT students & aspiring Network Engineers.**  
> Showcase your Cisco labs, configurations, and networking skills to recruiters.

[🚀 Live Demo](#-how-to-use) • [📂 Project Structure](#-project-structure) • [🧪 Labs](#-labs-included) • [🛠️ Technologies](#%EF%B8%8F-technologies)

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Labs Included](#-labs-included)
- [How to Use](#-how-to-use)
- [Screenshots](#-screenshots)
- [Technologies](#%EF%B8%8F-technologies)
- [Contributing](#-contributing)
- [Future Improvements](#-future-improvements)
- [Contact](#-contact)
- [License](#-license)

---

## 🎯 Overview

This is a **static, multi-page website portfolio** designed specifically for IT students and aspiring Network Engineers. It provides a clean, professional way to document and present your hands-on Cisco networking labs to potential employers, recruiters, and peers.

### Why This Portfolio?

Recruiters see hundreds of resumes. This portfolio **proves** your skills by showing:

- ✅ **Practical Cisco IOS configurations** — real CLI commands, not theory
- ✅ **Network design & topology skills** — visual documentation of your labs
- ✅ **Technical writing ability** — clear explanations of complex concepts
- ✅ **Frontend development skills** — you built the portfolio itself (HTML/CSS/JS)

> 💡 **Pro Tip**: Hosting this on GitHub Pages makes it instantly accessible to anyone with a link. No downloads needed.

---

## ✨ Features

### 📄 Multi-Page Website

| Page | Purpose |
|------|---------|
| **[Home](index.html)** | Hero section, profile card, technologies overview, featured labs preview |
| **[Labs](labs.html)** | Full catalog of 6 labs with **live search** and **category filters** |
| **[Lab Details](lab-details.html)** | Dynamic page per lab: topology, CLI configs, objectives, screenshots, downloads |
| **[Tutorials](tutorials.html)** | Step-by-step guides with interactive accordion sections |
| **[About](about.html)** | Skills with animated progress bars, certifications timeline, contact form |

### 🎨 UI & Theme

- 🌙 **Dark Mode Toggle** — Switch between light/dark themes. Preference saved in `localStorage`.
- 📱 **Fully Responsive** — Built with Bootstrap 5 grid. Looks great on mobile, tablet, and desktop.
- ✨ **Scroll Reveal Animations** — Elements fade in as you scroll using the Intersection Observer API.
- 🎨 **CSS Variables** — Easy to customize colors, fonts, and spacing from a single place.

### 🔍 Interactive Functionality

| Feature | Description |
|---------|-------------|
| **Live Search** | Filter labs instantly by name or description |
| **Category Filters** | One-click filter by `Routing`, `Switching`, or `Infrastructure` |
| **Dynamic Lab Loader** | `lab-details.html` loads content based on URL parameters (`?lab=ospf`) |
| **Difficulty Badges** | Visual `Beginner` / `Advanced` tags for each lab |
| **Copy to Clipboard** | One-click copy of CLI configurations |
| **Download Links** | Direct `.pkt` file downloads for each lab |

---

## 📁 Project Structure

```
network-lab-website/
│
├── index.html              # 🏠 Home page
├── labs.html               # 📡 Lab catalog with search & filters
├── lab-details.html        # 🖥️ Dynamic lab detail template
├── tutorials.html          # 📚 Step-by-step tutorials
├── about.html              # 👨‍💻 Portfolio & contact page
├── README.md               # 📖 This file
├── TODO.md                 # ✅ Project tracker
│
├── css/
│   └── style.css           # 🎨 Custom styles, dark mode, animations
│
├── js/
│   └── script.js           # ⚙️ Logic: dark mode, search/filter, dynamic loader
│
├── labs/
│   ├── README.txt          # 📝 Instructions for .pkt files
│   └── *.pkt               # 📦 Your Packet Tracer files (add these)
│
└── images/                 # 🖼️ Screenshots & topology diagrams (add these)
```

---

## 🧪 Labs Included

| # | Lab Name | Category | Level | Key Concepts |
|---|----------|----------|-------|--------------|
| 1 | **VLAN Configuration** | Switching | 🟢 Beginner | VLAN creation, port assignment, `show vlan brief` |
| 2 | **Static Routing** | Routing | 🟢 Beginner | Static routes, next-hop, `show ip route` |
| 3 | **OSPF Configuration** | Routing | 🔴 Advanced | Dynamic routing, areas, neighbor adjacency, LSDB |
| 4 | **DHCP Server** | Infrastructure | 🟢 Beginner | DHCP pools, exclusions, lease configuration |
| 5 | **NAT Configuration** | Infrastructure | 🔴 Advanced | PAT overload, inside/outside interfaces, ACLs |
| 6 | **Inter-VLAN Routing** | Switching | 🔴 Advanced | Router-on-a-stick, 802.1Q, trunk ports, subinterfaces |

Each lab contains:
- 📐 **Topology Diagram** — placeholder ready for your Packet Tracer screenshots
- 🎯 **Objectives** — what the lab aims to achieve
- ✅ **Expected Results** — success criteria
- 💻 **Full CLI Configuration** — copy-paste ready Cisco IOS commands
- 📸 **Screenshots Gallery** — placeholder for verification images
- 📥 **Packet Tracer Download** — link to the `.pkt` file

---

## 🚀 How to Use

### Option 1: Quick Preview (Local)

Since this is a static website (no server required), just open `index.html` in your browser:

```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### Option 2: Local Server (Recommended)

For the best navigation experience (especially for dynamic lab pages):

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# Then visit: http://localhost:8000
```

### Option 3: Host on GitHub Pages (FREE)

1. Fork or upload this repository to your GitHub account
2. Go to **Settings → Pages**
3. Select branch: `main` → folder: `/ (root)`
4. Your site will be live at `https://yourusername.github.io/network-lab-website/`

---

## 🛠️ Customization Guide

### 1. Add Your Personal Info

| File | What to Edit |
|------|-------------|
| `index.html` | Your name, bio, university in the profile card |
| `about.html` | Full profile, skill percentages, certifications |
| All footers | GitHub, LinkedIn, and email links |

### 2. Add Packet Tracer Files

1. Export `.pkt` files from Cisco Packet Tracer
2. Place them in the `labs/` folder
3. Ensure filenames match the `pktFile` values in `js/script.js`:

```javascript
// js/script.js
const labData = {
  vlan: {
    // ... other properties
    pktFile: 'vlan-config.pkt'  // <-- must match your filename
  }
};
```

### 3. Add Screenshots

Replace the placeholder `topology-box` and `img-placeholder` elements in `lab-details.html` with actual `<img>` tags pointing to your screenshots:

```html
<!-- Before -->
<div class="topology-box">
  <i class="fas fa-image fa-3x mb-3"></i>
  <p>Replace this placeholder...</p>
</div>

<!-- After -->
<img src="images/vlan-topology.png" alt="VLAN Topology" class="img-fluid rounded">
```

### 4. Add More Labs

To add a new lab:
1. Add a new card in `labs.html`
2. Add a new entry in the `labData` object in `js/script.js`
3. Create the `.pkt` file and place it in `labs/`

---

## 📸 Screenshots

> 📷 **Add your own screenshots here** once you've customized the site and added your Packet Tracer images.

| 🏠 Home Page | 📡 Labs Page | 🖥️ Lab Details |
|:---:|:---:|:---:|
| *(add screenshot)* | *(add screenshot)* | *(add screenshot)* |

| 🌙 Dark Mode | 📱 Mobile View | 🔍 Search & Filter |
|:---:|:---:|:---:|
| *(add screenshot)* | *(add screenshot)* | *(add screenshot)* |

---

## 🛠️ Technologies

| Tech | Version | Purpose |
|------|---------|---------|
| **HTML5** | — | Semantic page structure |
| **CSS3** | — | Custom styling, CSS variables, animations, dark mode |
| **JavaScript (ES6+)** | — | Interactivity, dynamic content, local storage |
| **Bootstrap** | 5.3 | Responsive grid system, components, navbar |
| **Font Awesome** | 6.5 | Icons across the entire interface |
| **Cisco Packet Tracer** | — | Network simulation and lab creation |

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this template:

1. **Fork** the repository
2. Create a **feature branch**: `git checkout -b feature/your-feature`
3. **Commit** your changes: `git commit -m 'Add some feature'`
4. **Push** to the branch: `git push origin feature/your-feature`
5. Open a **Pull Request**

### Ideas for Contributions
- 🌍 Add translations (French, Arabic, Spanish, etc.)
- 🧪 Add more labs (EIGRP, BGP, ACLs, IPv6, WAN)
- 🎨 New color themes
- ♿ Accessibility improvements
- 📄 PDF export feature for lab configs

---

## 🔮 Future Improvements

- [ ] **More Labs** — EIGRP, BGP, WAN technologies, IPv6 configurations
- [ ] **Interactive CLI** — In-browser command simulator for practice
- [ ] **Backend API** — Node.js + MongoDB for dynamic lab CRUD
- [ ] **React/Vue Migration** — Convert to modern SPA framework
- [ ] **PDF Generator** — Export lab configs as printable documents
- [ ] **Comment System** — Let visitors leave feedback on labs
- [ ] **Multi-language** — French, Arabic, Spanish support

---

## 🙋‍♂️ Author

**IT Student & Aspiring Network Engineer**

- 🔗 **GitHub**: [@yourusername](https://github.com/yourusername)
- 💼 **LinkedIn**: [Your Name](https://linkedin.com/in/yourprofile)
- 📧 **Email**: [your.email@example.com](mailto:your.email@example.com)

> ⭐ **If you found this project helpful, please give it a star!** It helps others discover it.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

You are free to:
- ✅ Use this template for personal or commercial projects
- ✅ Modify and customize it
- ✅ Share it with others
- ✅ Use it in your job applications and portfolios

Just include a link back to this repo if you publish your version online! 🙏

---

<div align="center">

**Made with ❤️ for Network Engineers**

[⬆ Back to Top](#-network-lab-portfolio)

</div>

