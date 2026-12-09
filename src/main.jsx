import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BriefcaseBusiness,
  Check,
  Cloud,
  Code2,
  Copy,
  Database,
  Download,
  Eye,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Palette,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import "./style.css";

const profile = {
  name: "Moch Dwi Teguh Akbar Rusdianto",
  shortName: "Teguh",
  role: "Junior Mobile & Web Developer",
  email: "teguhdwi939@gmail.com",
  phone: "+62 895-2655-1155",
  location: "Tangerang Selatan, Indonesia",
  github: "https://github.com/dwiteguh",
  linkedin: "https://www.linkedin.com/in/m-dwi-teguh-rusdianto",
};

const skills = [
  {
    title: "Mobile Development",
    icon: Smartphone,
    items: [
      { name: "Flutter", logo: "https://cdn.simpleicons.org/flutter/02569B" },
      { name: "Dart", logo: "https://cdn.simpleicons.org/dart/0175C2" },
    ],
  },
  {
    title: "Web Development",
    icon: Code2,
    items: [
      { name: "Laravel", logo: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "PHP", logo: "https://cdn.simpleicons.org/php/777BB4" },
      { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "HTML5", logo: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS3", logo: "https://cdn.simpleicons.org/css/1572B6" },
    ],
  },
  {
    title: "Programming Language",
    icon: Code2,
    items: [
      { name: "Java", logo: "https://cdn.simpleicons.org/openjdk/ED8B00" },
      { name: "C++", logo: "https://cdn.simpleicons.org/cplusplus/00599C" },
    ],
  },
  {
    title: "Database Management",
    icon: Database,
    items: [
      { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "DBVisualizer", logo: null },
    ],
  },
  {
    title: "UI/UX & Graphic Design",
    icon: Palette,
    items: [
      { name: "Figma", logo: "https://cdn.simpleicons.org/figma/F24E1E" },
      { name: "Photoshop", logo: "https://cdn.simpleicons.org/adobephotoshop/31A8FF" },
      { name: "Illustrator", logo: "https://cdn.simpleicons.org/adobeillustrator/FF9A00" },
    ],
  },
  {
    title: "Data Analytics & BI",
    icon: BarChart3,
    items: [
      { name: "Power BI", logo: "https://cdn.simpleicons.org/powerbi/F2C811" },
      { name: "Tableau", logo: "https://cdn.simpleicons.org/tableau/E97627" },
    ],
  },
  {
    title: "Cloud, Networking & Tools",
    icon: Cloud,
    items: [
      { name: "AWS", logo: "https://cdn.simpleicons.org/amazonaws/232F3E" },
      { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", logo: "https://cdn.simpleicons.org/github/FFFFFF" },
      { name: "Cisco Packet Tracer", logo: null },
      { name: "ClickUp", logo: "https://cdn.simpleicons.org/clickup/7B68EE" },
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "Keuangan & Prediksi",
    category: "Finance Analytics Dashboard · Web App",
    filter: "Dashboard",
    featured: true,
    description:
      "Dashboard analitik keuangan dan prediksi arus kas berbasis web untuk memantau pemasukan, pengeluaran, saldo bersih, distribusi metode bayar, prediksi (Moving Average & Exponential Smoothing), optimasi target saldo, dan penyesuaian anggaran adaptif.",
    details: [
      "Dasbor utama & arus kas harian",
      "Prediksi MA & ES (2 metode)",
      "Optimasi target & batas harian",
      "Dasbor adaptif anggaran dinamis",
      "Distribusi metode bayar (QRIS, Cash, mBanking)",
      "Filter periode & Export/Import CSV",
    ],
    image: `${import.meta.env.BASE_URL}images/finance-dashboard.jpg`,
    link: "https://dahsboard-a3wc.vercel.app",
    github: null,
    label: "Dashboard analitik",
  },
  {
    number: "02",
    name: "VANESIA",
    category: "Website Komersial · Laravel",
    filter: "Web",
    featured: false,
    description:
      "Website profil bisnis untuk membantu pemasok vanila premium Indonesia menjangkau calon pembeli, termasuk pasar internasional.",
    details: [
      "Desain responsif",
      "Struktur informasi 5 bagian",
      "Domain dan deployment",
      "Optimasi dasar SEO",
    ],
    image: `${import.meta.env.BASE_URL}images/vanesia.jpg`,
    link: "https://vanesia.web.id",
    github: "https://github.com/dwiteguh/vanesia",
    label: "Website bisnis",
  },
  {
    number: "03",
    name: "MyFinance",
    category: "Aplikasi Keuangan · Flutter",
    filter: "Mobile",
    featured: false,
    description:
      "Aplikasi pencatatan keuangan pribadi untuk membantu pengguna memantau saldo, pemasukan, pengeluaran, dan transaksi terbaru.",
    details: [
      "Flutter & Dart",
      "Firebase Authentication",
      "Dashboard keuangan",
      "Riwayat transaksi",
      "Pencatatan pemasukan dan pengeluaran",
    ],
    image: `${import.meta.env.BASE_URL}images/myfinance.jpg`,
    link: "https://github.com/dwiteguh/myfinance",
    github: "https://github.com/dwiteguh/myfinance",
    label: "Aplikasi mobile",
  },
  {
    number: "04",
    name: "KosMonitor",
    category: "Sistem Informasi · Laravel",
    filter: "Web",
    featured: false,
    description:
      "Aplikasi monitoring dan pengelolaan kos berbasis web untuk membantu pemilik kos mengelola kamar, penghuni, penyewaan, keuangan, tagihan, dan keluhan.",
    details: [
      "Dashboard pemilik kos",
      "Manajemen data kamar",
      "Manajemen data penghuni",
      "Pengelolaan penyewaan",
      "Keuangan dan tagihan",
      "Monitoring keluhan",
    ],
    image: `${import.meta.env.BASE_URL}images/kosmonitor.jpg`,
    link: null,
    github: "https://github.com/dwiteguh/kosmonitor",
    label: "Sistem informasi kos",
  },
];

const navItems = [
  ["Beranda", "#beranda"],
  ["Tentang", "#tentang"],
  ["Keahlian", "#keahlian"],
  ["Proyek", "#proyek"],
  ["Pengalaman", "#pengalaman"],
  ["Kontak", "#kontak"],
];

const filterCategories = ["Semua", "Dashboard", "Web", "Mobile"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [previewProject, setPreviewProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("#beranda");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const filteredProjects =
    activeFilter === "Semua"
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);

      const sections = navItems.map(([, href]) => document.querySelector(href));
      const offset = scrollTop + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= offset) {
          setActiveSection(navItems[i][1]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setPreviewProject(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <div className="bg-grid" aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="ambient ambient-three" aria-hidden="true" />

      <header className="header-shell">
        <div className="header">
          <a className="brand" href="#beranda" onClick={closeMenu}>
            <span className="brand-mark">T.</span>
            <span>
              teguh<span className="brand-dot">.</span>
            </span>
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={menuOpen ? "nav nav-open" : "nav"}>
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={activeSection === href ? "nav-active" : ""}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <a className="nav-contact" href="#kontak" onClick={closeMenu}>
              Hubungi Saya <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="beranda">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> TERBUKA UNTUK PELUANG
            </div>
            <p className="hero-pretitle">Halo, saya</p>
            <h1>
              Moch Dwi Teguh
              <br />
              <span>Akbar Rusdianto.</span>
            </h1>
            <h2>
              Mahasiswa Sistem Informasi <i>·</i> {profile.role}
            </h2>
            <p className="hero-desc">
              Saya membangun aplikasi mobile, website, dan dashboard analitik
              yang fungsional, responsif, serta berorientasi pada kebutuhan
              pengguna. Senang mempelajari teknologi baru dan mengubah ide menjadi
              produk digital.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#proyek">
                Lihat Proyek <ArrowRight size={17} />
              </a>

              <a
                className="button button-ghost"
                href={`${import.meta.env.BASE_URL}Moch_Dwi_Teguh_CV_Mobile_Developer.pdf`}
                download
              >
                Download CV <Download size={17} />
              </a>
            </div>
            <div className="hero-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
              <span className="social-line" />
              <span className="social-caption">Temukan saya di internet</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="profile-frame">
              <div className="profile-placeholder">
                <img
                  src={`${import.meta.env.BASE_URL}images/profil.jpg`}
                  alt="Foto Profil Moch Dwi Teguh Akbar Rusdianto"
                />
              </div>
              <div className="frame-corner corner-tl" />
              <div className="frame-corner corner-br" />
            </div>
            <div className="floating-card card-code">
              <Code2 size={17} />
              <span>Clean Code</span>
              <b>01</b>
            </div>
            <div className="floating-card card-stack">
              <span className="stack-icon">✦</span>
              <div>
                <b>Flutter · Laravel · Analytics</b>
                <small>Tech Stack Utama</small>
              </div>
            </div>
            <div className="hero-index">PORTOFOLIO / 2026</div>
          </div>

          <a className="scroll-indicator" href="#tentang">
            <span>GULIR UNTUK MELIHAT</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="about section-wrap section-space reveal" id="tentang">
          <div className="section-kicker">01 / TENTANG SAYA</div>
          <div className="about-grid">
            <div>
              <h2 className="section-title">
                Membangun solusi digital
                <br />
                <span>dengan tujuan.</span>
              </h2>
            </div>
            <div className="about-content">
              <p className="about-lead">
                Saya adalah mahasiswa Sistem Informasi di Universitas Pamulang
                yang memiliki ketertarikan pada pengembangan aplikasi mobile,
                web, dan visualisasi data.
              </p>
              <p>
                Dalam proses belajar dan mengembangkan proyek, saya terbiasa
                terlibat mulai dari perancangan tampilan, pengembangan fitur,
                pengelolaan basis data, analisis data, hingga proses deployment
                website. Saya percaya teknologi yang baik bukan hanya terlihat
                menarik, tetapi juga mudah digunakan dan mampu menjawab kebutuhan.
              </p>
              <div className="about-meta">
                <div>
                  <span>LOKASI</span>
                  <b>
                    <MapPin size={14} /> {profile.location}
                  </b>
                </div>
                <div>
                  <span>PENDIDIKAN</span>
                  <b>
                    <GraduationCap size={15} /> Universitas Pamulang
                  </b>
                </div>
              </div>
            </div>
          </div>
          <div className="stats-row">
            <div>
              <strong>
                04<span>+</span>
              </strong>
              <small>Proyek utama</small>
            </div>
            <div>
              <strong>
                07<span>+</span>
              </strong>
              <small>Area keahlian</small>
            </div>
            <div>
              <strong>
                02<span>+</span>
              </strong>
              <small>Sertifikasi & pelatihan</small>
            </div>
            <div className="stats-note">
              <Sparkles size={18} />
              <span>Terus belajar, terus berkembang.</span>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-space reveal" id="keahlian">
          <div className="section-kicker">02 / KEAHLIAN</div>
          <div className="section-heading">
            <h2 className="section-title">
              Teknologi yang saya
              <br />
              <span>gunakan.</span>
            </h2>
            <p>
              Perangkat dan kemampuan yang saya gunakan untuk merancang serta
              membangun solusi digital.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, i) => (
              <article className="skill-card" key={title}>
                <div className="skill-top">
                  <span className="skill-icon">
                    <Icon size={21} />
                  </span>
                  <span className="skill-number">0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <div className="skill-tags">
                  {items.map((item) => (
                    <span className="skill-item" key={item.name}>
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={`${item.name} logo`}
                          className="skill-logo"
                          loading="lazy"
                        />
                      ) : (
                        <Database size={18} />
                      )}
                      {item.name}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-space reveal" id="proyek">
          <div className="section-kicker">03 / PROYEK PILIHAN</div>
          <div className="section-heading">
            <h2 className="section-title">
              Beberapa hal yang
              <br />
              <span>pernah saya bangun.</span>
            </h2>
            <p>
              Setiap proyek menjadi kesempatan untuk menerapkan pengetahuan dan
              mengembangkan kemampuan baru.
            </p>
          </div>

          <div className="project-filters" role="tablist" aria-label="Filter proyek">
            {filterCategories.map((category) => {
              const count =
                category === "Semua"
                  ? projects.length
                  : projects.filter((p) => p.filter === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === category}
                  className={`filter-pill ${
                    activeFilter === category ? "filter-pill-active" : ""
                  }`}
                  onClick={() => setActiveFilter(category)}
                >
                  <Layers size={13} />
                  <span>{category}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>

          <div className="project-list">
            {filteredProjects.map((project) => (
              <article
                className={`project-card reveal is-visible ${
                  project.featured ? "project-card-featured" : ""
                }`}
                key={project.number}
              >
                <div
                  className="project-image-wrap"
                  onClick={() => setPreviewProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPreviewProject(project);
                    }
                  }}
                  aria-label={`Lihat pratinjau ${project.name}`}
                >
                  <div
                    className="project-image"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(9,7,17,.06), rgba(9,7,17,.36)), url("${project.image}")`,
                    }}
                  />
                  <span className="project-image-label">{project.label}</span>
                  {project.featured && (
                    <span className="project-featured-badge">
                      <Sparkles size={11} /> TERBARU
                    </span>
                  )}
                  <span className="project-number">{project.number}</span>
                  <span className="project-preview-hint">
                    <Eye size={14} /> Pratinjau
                  </span>
                </div>

                <div className="project-info">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-details">
                    {project.details.map((d) => (
                      <span key={d}>
                        <i />
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.link && (
                      <a
                        className="project-live-btn"
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Lihat Proyek <ArrowUpRight size={15} />
                      </a>
                    )}

                    <button
                      type="button"
                      className="preview-btn"
                      onClick={() => setPreviewProject(project)}
                    >
                      <Eye size={15} /> Pratinjau
                    </button>

                    {project.github && (
                      <a
                        className="github-link"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={15} /> Kode Sumber
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-wrap section-space reveal" id="pengalaman">
          <div className="section-kicker">04 / PENGALAMAN & PENDIDIKAN</div>
          <div className="timeline-grid">
            <div>
              <h2 className="section-title">
                Perjalanan
                <br />
                <span>saya.</span>
              </h2>
              <p className="timeline-intro">
                Pengalaman proyek dan proses pembelajaran yang membentuk
                kemampuan saya hingga saat ini.
              </p>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <span className="timeline-dot" />
                <span className="timeline-date">OKTOBER – NOVEMBER 2026</span>
                <h3>
                  <BarChart3 size={17} /> Dashboard Keuangan & Prediksi
                </h3>
                <p>
                  Merancang dan mendeploy dashboard analitik keuangan berbasis
                  web dengan pemantauan arus kas harian, distribusi metode bayar,
                  prediksi Moving Average & Exponential Smoothing, optimasi
                  target saldo, serta dasbor anggaran adaptif.
                </p>
                <span className="timeline-type">PROYEK ANALITIK WEB</span>
              </article>

              <article className="timeline-item">
                <span className="timeline-dot" />
                <span className="timeline-date">SEPTEMBER 2026</span>
                <h3>
                  <BriefcaseBusiness size={17} /> Pengembangan Website VANESIA
                </h3>
                <p>
                  Mengembangkan website bisnis secara end-to-end, mulai dari
                  desain antarmuka, pengembangan halaman, hingga konfigurasi
                  domain dan hosting.
                </p>
                <span className="timeline-type">PROYEK KOMERSIAL</span>
              </article>

              <article className="timeline-item">
                <span className="timeline-dot" />
                <span className="timeline-date">AGUSTUS 2026</span>
                <h3>
                  <Smartphone size={17} /> Pengembangan MyFinance
                </h3>
                <p>
                  Membangun aplikasi pencatatan keuangan pribadi lintas platform
                  menggunakan Flutter dan Dart, dengan autentikasi serta
                  dashboard keuangan.
                </p>
                <span className="timeline-type">PROYEK PRIBADI</span>
              </article>

              <article className="timeline-item">
                <span className="timeline-dot" />
                <span className="timeline-date">PROYEK PENGEMBANGAN</span>
                <h3>
                  <BriefcaseBusiness size={17} /> Pengembangan KosMonitor
                </h3>
                <p>
                  Mengembangkan sistem informasi monitoring kos berbasis web
                  menggunakan Laravel, dengan fitur pengelolaan kamar, penghuni,
                  penyewaan, keuangan, tagihan, dan keluhan.
                </p>
                <span className="timeline-type">SISTEM INFORMASI</span>
              </article>

              <article className="timeline-item">
                <span className="timeline-dot" />
                <span className="timeline-date">2024</span>
                <h3>
                  <GraduationCap size={17} /> Universitas Pamulang
                </h3>
                <p>
                  Program Studi Sistem Informasi. IPK yang tercantum pada CV:
                  3,33 / 4,00.
                </p>
                <span className="timeline-type">PENDIDIKAN</span>
              </article>
            </div>
          </div>

          <div className="certificates">
            <div className="certificate-heading">
              <Award size={19} />
              <h3>Pelatihan & Sertifikasi</h3>
            </div>
            <div className="certificate-item">
              <div>
                <b>UI/UX Designer Bootcamp</b>
                <span>Hacktiv8 Indonesia · Januari 2024</span>
              </div>
              <span className="certificate-type">BOOTCAMP</span>
            </div>
            <div className="certificate-item">
              <div>
                <b>Cloud Practitioner Essentials</b>
                <span>Dicoding Academy · September 2023</span>
              </div>
              <a
                href="https://www.dicoding.com/"
                target="_blank"
                rel="noreferrer"
              >
                Lihat penyelenggara <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        <section className="contact section-wrap section-space reveal" id="kontak">
          <div className="contact-panel">
            <div className="section-kicker">05 / HUBUNGI SAYA</div>
            <div className="contact-content">
              <div>
                <h2>
                  Punya ide menarik?
                  <br />
                  <span>Mari kita wujudkan.</span>
                </h2>
                <p>
                  Saya terbuka untuk diskusi proyek, kesempatan magang,
                  kolaborasi, maupun bertukar pengalaman seputar teknologi.
                </p>
              </div>
              <div className="contact-actions">
                <a
                  className="button button-primary contact-button"
                  href={`mailto:${profile.email}?subject=Diskusi%20dan%20Kolaborasi`}
                >
                  Kirim Email <ArrowUpRight size={18} />
                </a>
                <a
                  className="button button-ghost whatsapp-button"
                  href="https://wa.me/6289526551155"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            <div className="contact-bottom">
              <div className="contact-email-group">
                <a href={`mailto:${profile.email}`}>
                  <Mail size={16} /> {profile.email}
                </a>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} /> Tersalin
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Salin
                    </>
                  )}
                </button>
              </div>
              <span>
                <MapPin size={16} /> {profile.location}
              </span>
              <div className="contact-social">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#beranda">
          <span className="brand-mark">T.</span>
          <span>
            teguh<span className="brand-dot">.</span>
          </span>
        </a>
        <span>© 2026 {profile.name}. Dibuat dengan semangat belajar.</span>
        <a href="#beranda">Kembali ke atas ↑</a>
      </footer>

      {previewProject && (
        <div
          className="modal-backdrop"
          onClick={() => setPreviewProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${previewProject.name}`}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setPreviewProject(null)}
              aria-label="Tutup pratinjau"
            >
              <X size={20} />
            </button>
            <div className="modal-image-wrap">
              <img src={previewProject.image} alt={previewProject.name} />
            </div>
            <div className="modal-body">
              <div className="modal-meta">
                <span className="project-category">
                  {previewProject.category}
                </span>
                <span className="modal-number">#{previewProject.number}</span>
              </div>
              <h3>{previewProject.name}</h3>
              <p>{previewProject.description}</p>
              <div className="modal-tags">
                {previewProject.details.map((detail) => (
                  <span key={detail}>{detail}</span>
                ))}
              </div>
              <div className="modal-actions">
                {previewProject.link && (
                  <a
                    className="button button-primary"
                    href={previewProject.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Buka Live App <ArrowUpRight size={16} />
                  </a>
                )}
                {previewProject.github && (
                  <a
                    className="button button-ghost"
                    href={previewProject.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={16} /> Kode Sumber
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
