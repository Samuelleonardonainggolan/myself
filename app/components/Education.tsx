'use client'
import { GraduationCap, Briefcase, Award, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

const certs = [
  {
    name: 'Finalis Data Science Competition FORTEX 6.0 2025',
    provider: 'Universitas Al Azhar Indonesia',
    icon: '🏆',
    image: '/images/SAMUEL LEONARDO NAINGGOLAN - DSC FORTEX 6.0_page-0001.jpg',
  },
  {
    name: 'Participant Data Science Competition Gelar Rasa 2025',
    provider: 'UPN Veteran Yogyakarta',
    icon: '🏅',
    image: '/images/sertifikat_gelarrasa_Samuel Leonardo Nainggolan.png',
  },
  {
    name: 'Samsung Innovation Campus Batch 6',
    provider: 'Hacktiv8 Indonesia',
    icon: '💻',
    image: '/images/Sertifikat SIC6.jpg',
  },
  // {
  //   name: 'Dicoding Certifications (Web, Java, C, AI, Cloud, PM)',
  //   provider: 'Dicoding',
  //   icon: '📜',
  //   image: '/images/profile.jpg',
  // },
  {
    name: 'Workshop Pembuatan Platform Digital Dengan Domain .id',
    provider: 'PANDI | Pengelola Nama Domain Internet Indonesia',
    icon: '📡',
    image: '/images/PANDI.jpg',
  },
  // {
  //   name: 'HCIA Courses (Datacom, Security, AI)',
  //   provider: 'HUAWEI ICT ACADEMY',
  //   icon: '📡',
  //   image: '/images/profile.jpg',
  // },
  // {
  //   name: 'Google Cloud Arcade Champion Tier',
  //   provider: 'Google Cloud',
  //   icon: '☁️',
  //   image: '/images/profile.jpg',
  // },
]

const experiences = [
    {
    role: 'IT Core Development Intern – Full-Stack Developer',
    company: 'FIFGROUP (Member of Astra)',
    location: 'Onsite (South Jakarta)',
    period: 'Agus 2026 – Present',
    points: [
      'Contributed to the development and maintenance of internal web-based applications as part of the IT Core Development team.',
      'Developed backend services using Spring Boot and Java to implement business logic, RESTful APIs, and database integration.',
      'Built and maintained frontend components using Vue.js to support interactive and responsive internal application interfaces.',
      'Worked with Oracle Database for data management, including querying, managing relational data, and integrating database operations with backend services.',
      'Used DBeaver for database development, SQL queries, data inspection, and troubleshooting during application development.',
      'Implemented and tested RESTful API endpoints using Swagger for API documentation and verification.',
    ],
  },
  {
    role: 'AI Engineer',
    company: 'Coding Camp Powered by DBS Foundation',
    location: 'Remote',
    period: 'Feb 2026 – Present',
    points: [
      'Developed and applied machine learning models for data analysis and prediction tasks.',
      'Performed data preprocessing, feature engineering, and model evaluation.',
      'Collaborated in project-based learning activities to solve real-world problems using AI approaches.',
      'Utilized Python and machine learning libraries for model development and experimentation.',
    ],
  },
  {
    role: 'Deputy Head of Public Relations',
    company: 'HIMPUNAN',
    location: 'Del Institute of Technology',
    period: 'Sep 2025 – Okt 2026',
    points: [
      'Managed organizational branding and public communication activities.',
      'Coordinated collaboration between internal divisions and external stakeholders.',
      'Supported publication and promotion of organizational events and programs.',
    ],
  },
  {
    role: 'Member of Events Division',
    company: 'HIMPUNAN',
    location: 'Del Institute of Technology',
    period: 'Sep 2024 – Sep 2025',
    points: [
      'Assisted in planning and organizing academic and non-academic events.',
      'Coordinated event execution and participant engagement activities.',
      'Contributed to successful implementation of student association programs.',
    ],
  },
  // {
  //   role: 'Web Full-Stack Developer',
  //   company: 'Sistem Informasi SD Swasta Filadelfia Tarutung Berbasis Website',
  //   location: 'Tarutung, North Tapanuli',
  //   period: 'Feb 2024 – Jun 2024',
  //   points: [
  //     'Developed a web-based school information system to improve information dissemination and accessibility for students, parents, and the public.',
  //     'Designed and implemented core features including Beranda, Berita, Fasilitas, and Data Sekolah & Alumni pages to present structured academic and institutional information.',
  //     'Built CRUD functionalities for admin to manage content such as news, facilities, alumni data, and school information efficiently.',
  //     'Developed responsive user interfaces using HTML, CSS, Bootstrap, and JavaScript, ensuring compatibility across multiple devices and browsers.',
  //     'Integrated backend using PHP and MySQL for database management, including data storage, retrieval, and content management operations.',
  //     'Collaborated in system design using UML diagrams (Use Case, Sequence Diagram, ERD) and contributed to full technical documentation of the project.',
  //   ],
  // },
  // {
  //   role: 'Mobile Full-Stack Developer',
  //   company: 'Sistem Informasi Harga Pasar Toba',
  //   location: 'Balige, Toba',
  //   period: 'Feb 2025 – Jun 2025',
  //   points: [
  //     'Developed a mobile-based market price information system to help users access real-time commodity prices across different markets.',
  //     'Built a cross-platform mobile application using Flutter with a focus on responsive and user-friendly interface design.',
  //     'Designed and implemented RESTful APIs using Golang to handle data communication between frontend and backend systems.',
  //     'Implemented key features such as product search, filtering by category and market, and detailed product information display.',
  //     'Integrated location-based services using Maps API to display market locations across Kabupaten Toba and calculate distance between user and selected markets.',
  //     'Enabled geolocation features to improve user experience by helping users find the nearest markets efficiently.',
  //     'Managed and structured data using MySQL database, ensuring efficient storage and retrieval of market price data.',
  //     'Handled authentication and session management to support secure user access within the application.',
  //   ],
  // },
  {
    role: 'Cloud Computing Member',
    company: 'Google Cloud Skills Boost & Google Cloud Arcade',
    location: 'Balige, Toba',
    period: 'Jul 2025 – Sep 2025',
    points: [
      'Actively participated in hands-on cloud learning through Google Cloud Skills Boost, completing interactive labs and skill badges focused on cloud fundamentals and infrastructure management.',
      'Engaged as a member of Google Cloud Arcade, solving cloud-based challenges and earning points through gamified learning activities.',
      'Practiced deploying and managing cloud resources such as virtual machines, storage services, and identity access management (IAM) in real lab environments.',
      'Demonstrated continuous learning by consistently completing labs and improving practical understanding of cloud computing and basic DevOps concepts.',
    ],
  },
]

export default function Education() {
  const [certIdx, setCertIdx] = useState(0)
  const [showCertImage, setShowCertImage] = useState(false)

  return (
    <section id="education" style={{ padding: '80px 5%', background: 'white' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <div className="education-grid" style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 48, alignItems: 'start' }}>

          {/* LEFT — Education & Certificates */}
          <div>
            {/* Education */}
            <div style={{ marginBottom: 40 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--red-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <GraduationCap size={17} color="var(--red)" />
                </div>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: 'var(--gray-900)' }}>Education</h2>
              </div>

              <div style={{
                position: 'relative',
                marginLeft: 16,
                paddingLeft: 24,
                paddingBottom: 8,
              }}
              >
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: 12,
                  bottom: 0,
                  width: 1,
                  background: 'var(--gray-200)',
                }} />
                <div style={{
                  position: 'absolute',
                  left: -4,
                  top: 12,
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: 'white',
                  border: '2px solid var(--gray-200)',
                }} />
                <div style={{
                  display: 'flex', gap: 12, alignItems: 'center'
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: 'white',
                    border: '1px solid var(--gray-200)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, overflow: 'hidden',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  }}>
                    <Image src="/images/profile.jpg" alt="Institut Teknologi Del" width={44} height={44} style={{ objectFit: 'cover' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--gray-400)', letterSpacing: '0.06em', marginBottom: 4 }}>2023 - 2027 (Expected)</div>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, color: 'var(--gray-900)', marginBottom: 3 }}>Del Institute of Technology</h3>
                    <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>Bachelor of Applied Software Engineering Technology</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Certificates */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--red-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Award size={17} color="var(--red)" />
                </div>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: 'var(--gray-900)' }}>Certificates</h2>
              </div>

              {/* Carousel */}
              <div style={{ border: '1px solid var(--gray-200)', borderRadius: 14, overflow: 'hidden', background: '#f5f5f7', minHeight: 252 }}>
                <div style={{ position: 'relative', padding: '28px 22px 16px', minHeight: 216, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <button
                    aria-label="Previous certificate"
                    onClick={() => setCertIdx(i => (i - 1 + certs.length) % certs.length)}
                    style={{
                      position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
                      border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--gray-700)', padding: 0,
                    }}
                  ><ChevronLeft size={18} /></button>

                  <button
                    aria-label="Next certificate"
                    onClick={() => setCertIdx(i => (i + 1) % certs.length)}
                    style={{
                      position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
                      border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--gray-700)', padding: 0,
                    }}
                  ><ChevronRight size={18} /></button>

                  <div style={{
                    position: 'absolute',
                    top: 20,
                    right: 24,
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'white',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  }}>
                    <Image
                      src={certs[certIdx].image}
                      alt={`${certs[certIdx].name} certificate`}
                      width={18}
                      height={18}
                      style={{ objectFit: 'cover', borderRadius: '50%' }}
                    />
                  </div>
                  <div style={{ flex: 1, textAlign: 'center', maxWidth: 380 }}>
                    <div style={{ fontSize: 18, marginBottom: 12 }}>{certs[certIdx].icon}</div>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, color: 'var(--gray-900)', marginBottom: 6, lineHeight: 1.4 }}>
                      {certs[certIdx].name}
                    </h3>
                    <p style={{ fontSize: 12.5, color: 'var(--gray-400)', lineHeight: 1.55 }}>{certs[certIdx].provider}</p>
                    <button
                      onClick={() => setShowCertImage(true)}
                      style={{
                        marginTop: 14,
                        border: '1px solid var(--gray-200)',
                        background: 'white',
                        borderRadius: 999,
                        padding: '8px 14px',
                        cursor: 'pointer',
                        fontSize: 12,
                        fontWeight: 600,
                        color: 'var(--gray-700)',
                      }}
                    >
                      Lihat sertifikat
                    </button>
                  </div>
                </div>
                {/* Carousel controls */}
                <div style={{
                  borderTop: '1px solid var(--gray-100)', padding: '10px 16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  background: 'var(--gray-50)',
                }}>
                  <div style={{ display: 'flex', gap: 5 }}>
                    {certs.map((_, i) => (
                      <button key={i} onClick={() => setCertIdx(i)} style={{
                        width: i === certIdx ? 18 : 6, height: 6, borderRadius: 3,
                        background: i === certIdx ? 'var(--red)' : 'var(--gray-200)',
                        border: 'none', cursor: 'pointer', transition: 'all 0.3s',
                        padding: 0,
                      }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Experience */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--red-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Briefcase size={17} color="var(--red)" />
              </div>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: 'var(--gray-900)' }}>Experience</h2>
            </div>

            <div className="experience-scroll" style={{
              height: 560,
              overflowY: 'auto',
              overflowX: 'hidden',
              paddingRight: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 26,
              scrollbarWidth: 'thin',
              scrollbarColor: 'var(--red) var(--gray-100)',
              overscrollBehavior: 'contain',
            }}>
              {experiences.map((exp, i) => (
                <div key={i} style={{ position: 'relative', paddingLeft: 28 }}>
                  <div style={{
                    position: 'absolute', left: 9, top: 3, bottom: -18,
                    width: 1, background: 'var(--gray-200)',
                  }} />
                  <div style={{
                    position: 'absolute', left: 4, top: 8,
                    width: 10, height: 10, borderRadius: '50%',
                    border: '2px solid var(--gray-200)', background: 'white',
                  }} />

                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray-400)', letterSpacing: '0.04em', marginBottom: 8 }}>
                    {exp.period.toUpperCase()}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 7, background: '#eefaf0',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 14, flexShrink: 0,
                    }}>🏢</div>
                    <div>
                      <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15.5, color: 'var(--gray-900)', lineHeight: 1.35 }}>
                        {exp.company} - {exp.location}
                      </h3>
                      <p style={{ fontSize: 12.5, color: 'var(--gray-500)' }}>{exp.role}</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {exp.points.map((pt, j) => (
                      <div key={j} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                        <CheckCircle size={13} color="var(--red)" style={{ flexShrink: 0, marginTop: 3 }} />
                        <p style={{ fontSize: 13, color: 'var(--gray-600)', lineHeight: 1.5 }}>{pt}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {showCertImage && (
        <div
          onClick={() => setShowCertImage(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(17,24,39,0.8)',
            zIndex: 210,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: 'min(860px, 100%)',
              background: 'white',
              borderRadius: 14,
              border: '1px solid var(--gray-200)',
              overflow: 'hidden',
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 16px',
              borderBottom: '1px solid var(--gray-100)',
            }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, color: 'var(--gray-900)' }}>
                {certs[certIdx].name}
              </h3>
              <button
                onClick={() => setShowCertImage(false)}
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
            <div style={{ position: 'relative', width: '100%', height: 'min(70vh, 560px)' }}>
              <Image
                src={certs[certIdx].image}
                alt={`${certs[certIdx].name} full certificate`}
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
        #education .experience-scroll::-webkit-scrollbar {
          width: 6px;
        }
        #education .experience-scroll::-webkit-scrollbar-track {
          background: var(--gray-100);
          border-radius: 999px;
        }
        #education .experience-scroll::-webkit-scrollbar-thumb {
          background: var(--red);
          border-radius: 999px;
        }
        @media (max-width: 980px) {
          #education .education-grid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
        }
        @media (max-width: 680px) {
          #education {
            padding: 56px 5% !important;
          }
          #education .experience-scroll {
            height: 430px !important;
            padding-right: 8px !important;
          }
        }
      `}</style>
    </section>
  )
}
