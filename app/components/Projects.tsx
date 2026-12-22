'use client'
import { GitBranch, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import NextImage from 'next/image'
import { useEffect, useState } from 'react'

const projects = [
  {
    title: 'Human Resource Information System (HRIS) with Face Recognition and LBS',
    tags: ['Golang', 'Fiber', 'MongoDB', 'Flutter', 'JWT', 'REST API'],
    desc: 'Developed a mobile-based HRIS for employee attendance and management, integrating Face Recognition for identity verification and Location Based Service (LBS) for geolocation validation. Built backend services using Golang, Fiber, and MongoDB, designing RESTful APIs for authentication and employee modules. Improved attendance accuracy and reduced fraudulent check-ins.',
    tagColors: { Golang: '#00ADD8', Fiber: '#000000', MongoDB: '#47A248', Flutter: '#02569B', JWT: '#000000', 'REST API': '#FF6F00' },
    images: ['/images/absen1.png', '/images/absen2.png', '/images/absen3.png', '/images/absen4.png', '/images/absen5.png', '/images/absen6.jpeg', '/images/absen7.jpeg', '/images/absen8.jpeg'],
    github: 'https://github.com/Samuelleonardonainggolan/HRIS.git',
  },
  // {
  //   title: 'Coding Camp Powered by DBS Foundation - AI Engineer',
  //   tags: ['Python', 'Machine Learning', 'Data Processing', 'Scikit-learn', 'Pandas'],
  //   desc: 'Developed and applied machine learning models for data analysis and prediction tasks. Performed data preprocessing, feature engineering, and model evaluation. Collaborated in project-based learning activities to solve real-world problems using AI approaches, utilizing Python and machine learning libraries for model development and experimentation.',
  //   tagColors: { Python: '#3776AB', 'Machine Learning': '#FF9900', 'Data Processing': '#1572B6', 'Scikit-learn': '#F7931E', Pandas: '#150458' },
  //   images: ['/images/profile.jpg', '/images/profile.jpg', '/images/profile.jpg'],
  // },
  {
    title: 'Pemesanan Tiket Konser - Ticketist',
    tags: ['Java', 'FXML', 'Scene Builder', 'MySQL', 'OOP'],
    desc: 'A Java-based concert ticket reservation system developed with FXML and Scene Builder. The platform supports two roles: Audience and Admin. Audience can register, log in, browse events and artists, select ticket categories, book seats, view payment status, and make payments. Admins are provided with full CRUD management for events, artists, areas, and ticket categories, as well as payment approval workflows. The system is built with an OOP structure documenting Use Case Diagrams, Class Diagrams, and a fully relational MySQL database.',
    tagColors: { Java: '#F7DF1E', FXML: '#000000', SceneBuilder: '#3776AB', MySQL: '#FF6F00' },
    images: ['/images/1.jpg', '/images/3.jpg', '/images/4.jpg', '/images/6.jpg', '/images/8.jpg'],
    github: '',
  },
  {
    title: 'Sistem Informasi SD Swasta Filadelfia Tarutung Berbasis Website',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap'],
    desc: 'The platform enables seamless access for public users to explore school profiles, latest news, facilities, and alumni data, while providing an admin dashboard for the principal to efficiently manage content through full CRUD operations. This system addresses inefficiencies in traditional communication channels by delivering structured, accurate, and real-time information. Designed with a responsive UI and built using PHP, MySQL, and Bootstrap, the project follows software developer best practices including system analysis, use case modeling, ERD design, and structured database implementation.',
    tagColors: { HTML: '#E34F26', CSS: '#1572B6', JavaScript: '#F7DF1E', PHP: '#777BB4', MySQL: '#4479A1', Bootstrap: '#7952B3' },
    images: ['/images/profile.jpg', '/images/profile.jpg', '/images/profile.jpg'],
    github: 'https://github.com/Samuelleonardonainggolan/PROYEK.git',
  },
  {
    title: 'Sistem Informasi Harga Pasar Toba Berbasis Web dan Mobile',
    tags: ['React', 'Flutter', 'Golang', 'REST API', 'MySQL', 'JWT'],
    desc: 'The platform serves multiple stakeholders including government (Koperindag), market managers, and the public, enabling real-time price monitoring, multi-market data aggregation, and data-driven decision making. Key features include role-based authentication, centralized price management, category and market administration, historical price tracking with graphical insights, and automated report generation (PDF/Excel). Built using Flutter for mobile, web technologies for frontend, and Golang RESTful APIs with MySQL database. Developed following Waterfall methodology with complete system design artifacts including UML diagrams, ERD, and structured software developer practices.',
    tagColors: { React: '#61DAFB', Flutter: '#02569B', 'Golang': '#00ADD8', 'REST API': '#FF6F00', MySQL: '#4479A1', JWT: '#000000' },
    images: ['/images/pasar1.png', '/images/pasar2.png', '/images/pasar3.png', '/images/pasar4.png', '/images/pasar5.jpeg', '/images/pasar6.png'],
    github: 'https://github.com/yosiagurning/AdminRetribusiHarga.git',
  },
  {
    title: 'Analisis Linearitas Pendidikan Terhadap Pekerjaan di Sumatera Utara',
    tags: ['Laravel', 'MySQL'],
    desc: 'This project aims to analyze the relationship between education and employment in North Sumatra to understand the level of education-job alignment, identify the determinants of this alignment, and provide policy recommendations.',
    decc: 'Its benefits include: 1. Providing an overview of the relationship and alignment between education levels and the types of employment held by the population in North Sumatra Province. 2. Serving as a reference for local government in data-driven human resource planning and development. 3. Applying Data Science and Machine Learning techniques to the analysis of population data in a real-world context.',
    tagColors: { Laravel: '#FF2D20', MySQL: '#4479A1' },
    images: ['/images/profile.jpg', '/images/profile.jpg', '/images/profile.jpg'],
  },
  // {
  //   title: 'Ternak Sepatu',
  //   tags: ['Asp.NET', 'C#', 'JavaScript'],
  //   desc: 'A web-based e-commerce platform for shoe sales, built using ASP.NET MVC and C#. Features include product catalog, shopping cart, checkout, order management, and user authentication with Razor View and JavaScript.',
  //   tagColors: { 'Asp.NET': '#512BD4', 'C#': '#239120', JavaScript: '#F7DF1E' },
  //   images: ['/images/profile.jpg', '/images/profile.jpg', '/images/profile.jpg'],
  // },
  // {
  //   title: 'Desa Balige II – Website Informasi dan Administrasi Desa',
  //   tags: ['Laravel', 'MySQL', 'JavaScript'],
  //   desc: 'A village website for Desa Balige II with CRUD features for news, events, citizen data, and services. Built using Laravel and MySQL, to help staff manage and share information efficiently, with extra features like gallery and announcements.',
  //   tagColors: { Laravel: '#FF2D20', MySQL: '#4479A1', JavaScript: '#F7DF1E' },
  //   images: ['/images/profile.jpg', '/images/profile.jpg', '/images/profile.jpg'],
  // },
  // {
  //   title: 'Campus Information System',
  //   tags: ['Flutter', 'Laravel', 'MySQL'],
  //   desc: 'A mobile application that replicates key academic features of IT Del\'s CIS system. Built using Flutter for the frontend and Laravel with MySQL for the backend, integrated via REST API to support academic activities for students.',
  //   tagColors: { Flutter: '#02569B', Laravel: '#FF2D20', MySQL: '#4479A1' },
  //   images: ['/images/profile.jpg', '/images/profile.jpg', '/images/profile.jpg'],
  // },
  // {
  //   title: 'Rivaldo Florist',
  //   tags: ['Laravel', 'MySQL', 'JavaScript'],
  //   desc: 'A dynamic website for a local florist business showcasing product catalogs, services, and contact options. Built with Laravel and MySQL, featuring WhatsApp-integrated ordering, flower detail pages, and admin content management.',
  //   tagColors: { Laravel: '#FF2D20', MySQL: '#4479A1', JavaScript: '#F7DF1E' },
  //   images: ['/images/profile.jpg', '/images/profile.jpg', '/images/profile.jpg'],
  // },
]

function TagBadge({ label }: { label: string }) {
  const colors: Record<string, { bg: string; color: string }> = {
    JavaScript: { bg: '#FFFBEB', color: '#92400E' },
    Flask: { bg: '#F3F4F6', color: '#374151' },
    Python: { bg: '#EFF6FF', color: '#1E40AF' },
    TensorFlow: { bg: '#FFF7ED', color: '#9A3412' },
    React: { bg: '#E0F2FE', color: '#0369A1' },
    Flutter: { bg: '#EFF6FF', color: '#1D4ED8' },
    'Express.js': { bg: '#F3F4F6', color: '#374151' },
    MySQL: { bg: '#F0FDF4', color: '#166534' },
    Laravel: { bg: '#FEF2F2', color: '#991B1B' },
    'Asp.NET': { bg: '#EDE9FE', color: '#5B21B6' },
    'C#': { bg: '#F0FDF4', color: '#166534' },
    'C++': { bg: '#FEF3C7', color: '#92400E' },
    'Golang': { bg: '#E0F2FE', color: '#0369A1' },
    'MongoDB': { bg: '#F0FDF4', color: '#166534' },
    'Fiber': { bg: '#F3F4F6', color: '#374151' },
    'JWT': { bg: '#FEF2F2', color: '#991B1B' },
    'Machine Learning': { bg: '#FFF7ED', color: '#9A3412' },
    'Scikit-learn': { bg: '#FFFBEB', color: '#92400E' },
    'Pandas': { bg: '#EFF6FF', color: '#1E40AF' },
    'Data Processing': { bg: '#F3F4F6', color: '#374151' },
  }
  const c = colors[label] || { bg: '#F3F4F6', color: '#374151' }
  return (
    <span style={{
      display: 'inline-block', padding: '3px 10px', borderRadius: 6,
      background: c.bg, color: c.color,
      fontSize: 11, fontWeight: 600, letterSpacing: '0.02em',
    }}>{label}</span>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<number | null>(null)
  const [activeImage, setActiveImage] = useState(0)

  const openProjectGallery = (index: number) => {
    setActiveImage(0)
    setActiveProject(index)
  }

  useEffect(() => {
    if (activeProject === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  return (
    <>
      <section id="projects" style={{ padding: '80px 5%', background: 'var(--gray-50)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {/* Section header */}
          <div style={{ marginBottom: 48, animation: 'fadeUp 0.6s ease both' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 4, height: 24, background: 'var(--red)', borderRadius: 2 }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Portfolio</span>
            </div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: 'var(--gray-900)' }}>
              Projects
            </h2>
            <p style={{ color: 'var(--gray-500)', marginTop: 8, maxWidth: 500, fontSize: 14.5 }}>
              A collection of web applications and systems I&apos;ve built across various domains.
            </p>
          </div>

          {/* Grid */}
          <div className="projects-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}>
            {projects.map((p, i) => (
              <div key={i} style={{
                background: 'white',
                borderRadius: 14,
                padding: '22px 20px',
                border: '1px solid var(--gray-200)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                transition: 'all 0.25s',
                cursor: 'pointer',
                animation: `fadeUp 0.6s ease ${i * 0.06}s both`,
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--red)'
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(229,50,45,0.1)'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--gray-200)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: 155,
                  borderRadius: 10,
                  overflow: 'hidden',
                  border: '1px solid var(--gray-100)',
                }}>
                  <NextImage
                    src={p.images[0]}
                    alt={`${p.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {p.tags.map(t => <TagBadge key={t} label={t} />)}
                </div>

                {/* Title */}
                <h3 style={{
                  fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15,
                  color: 'var(--gray-900)', lineHeight: 1.35,
                }}>{p.title}</h3>

                {/* Red accent line */}
                <div style={{ width: 32, height: 2.5, background: 'var(--red)', borderRadius: 2 }} />

                {/* Description */}
                <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.7, flex: 1 }}>{p.desc}</p>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
                  <a
                    href={p.github || '#'}
                    target={p.github ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    onClick={e => { if (!p.github) e.preventDefault() }}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 5,
                      padding: '6px 12px', borderRadius: 7,
                      border: '1.5px solid var(--gray-200)', background: 'white',
                      fontSize: 12, fontWeight: 600, color: p.github ? 'var(--gray-700)' : 'var(--gray-400)',
                      cursor: p.github ? 'pointer' : 'not-allowed',
                      transition: 'all 0.2s', textDecoration: 'none',
                      opacity: p.github ? 1 : 0.5,
                    }}
                    onMouseEnter={e => { if (p.github) { e.currentTarget.style.borderColor = 'var(--gray-900)'; e.currentTarget.style.color = 'var(--gray-900)' } }}
                    onMouseLeave={e => { if (p.github) { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-700)' } }}
                  ><GitBranch size={12} /> View Github</a>
                  <button style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    padding: '6px 12px', borderRadius: 7,
                    border: '1.5px solid var(--gray-200)', background: 'white',
                    fontSize: 12, fontWeight: 600, color: 'var(--gray-700)', cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                    onClick={() => openProjectGallery(i)}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = 'var(--red)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-700)' }}
                  ><ImageIcon size={12} /> View Image</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeProject !== null && (
        <div
          onClick={() => setActiveProject(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(17,24,39,0.78)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: 'min(920px, 100%)',
              background: 'white',
              borderRadius: 14,
              border: '1px solid var(--gray-200)',
              overflow: 'hidden',
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '12px 16px',
              borderBottom: '1px solid var(--gray-100)',
            }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, color: 'var(--gray-900)' }}>
                {projects[activeProject].title}
              </h3>
              <button
                onClick={() => setActiveProject(null)}
                style={{
                  border: '1px solid var(--gray-200)',
                  background: 'white',
                  borderRadius: 8,
                  padding: '6px 10px',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--gray-700)',
                }}
              >
                Close
              </button>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '10px 12px',
              borderBottom: '1px solid var(--gray-100)',
              background: 'var(--gray-50)',
            }}>
              <button
                type="button"
                onClick={() => {
                  if (activeProject === null) return
                  const len = projects[activeProject].images.length
                  setActiveImage(v => (v - 1 + len) % len)
                }}
                style={{
                  width: 30, height: 30, borderRadius: 8,
                  border: '1px solid var(--gray-200)', background: 'white', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-700)',
                }}
              ><ChevronLeft size={14} /></button>
              <div style={{ display: 'flex', gap: 6 }}>
                {projects[activeProject].images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    style={{
                      width: 34, height: 34, borderRadius: 8, padding: 0,
                      border: idx === activeImage ? '2px solid var(--red)' : '1px solid var(--gray-200)',
                      overflow: 'hidden', background: 'white', cursor: 'pointer',
                    }}
                  >
                    <span style={{ position: 'relative', display: 'block', width: '100%', height: '100%' }}>
                      <NextImage src={img} alt={`thumb-${idx}`} fill sizes="34px" style={{ objectFit: 'cover' }} />
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (activeProject === null) return
                  const len = projects[activeProject].images.length
                  setActiveImage(v => (v + 1) % len)
                }}
                style={{
                  width: 30, height: 30, borderRadius: 8,
                  border: '1px solid var(--gray-200)', background: 'white', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-700)',
                }}
              ><ChevronRight size={14} /></button>
            </div>
            <div style={{ position: 'relative', width: '100%', height: 'min(70vh, 560px)' }}>
              <NextImage
                src={projects[activeProject].images[activeImage]}
                alt={`${projects[activeProject].title} full preview`}
                fill
                priority
                sizes="100vw"
                style={{ objectFit: 'contain', background: '#f9fafb' }}
              />
            </div>
          </div>
        </div>
      )}

      <style>{`
      @media (max-width: 980px) {
        #projects .projects-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }
      }
      @media (max-width: 680px) {
        #projects {
          padding: 56px 5% !important;
        }
        #projects .projects-grid {
          grid-template-columns: 1fr !important;
          gap: 14px !important;
        }
      }
    `}</style>
    </>
  )
}