'use client'

const techs = [
  // Frontend - Core
  { name: 'HTML', icon: '🌐', color: '#FFF7ED', border: '#FED7AA', text: '#9A3412' },
  { name: 'CSS', icon: '🎨', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  { name: 'JavaScript', icon: 'JS', color: '#FFFBEB', border: '#FDE68A', text: '#92400E', mono: true },
  { name: 'TypeScript', icon: 'TS', color: '#EFF6FF', border: '#93C5FD', text: '#1E3A8A', mono: true },
  
  // Frontend - Frameworks & Libraries
  { name: 'React', icon: '⚛️', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  { name: 'Next.js', icon: '▲', color: '#F3F4F6', border: '#D1D5DB', text: '#111827' },
  // { name: 'Vue.js', icon: '💚', color: '#F0FDF4', border: '#A7F3D0', text: '#065F46' },
  // { name: 'Nuxt.js', icon: '💚', color: '#ECFDF5', border: '#A7F3D0', text: '#064E3B' },
  // { name: 'Angular', icon: '🅰️', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Svelte', icon: '⚡', color: '#FFF7ED', border: '#FDBA74', text: '#9A3412' },
  // { name: 'jQuery', icon: '$', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF', mono: true },
  
  // Backend - JavaScript/TypeScript
  { name: 'Node.js', icon: '🟢', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  // { name: 'Express.js', icon: '⚡', color: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
  // { name: 'Nest.js', icon: '🪹', color: '#FEF2F2', border: '#FECACA', text: '#7F1D1D' },
  // { name: 'Fastify', icon: '⚡', color: '#FFFBEB', border: '#FDE68A', text: '#92400E' },
  
  // Backend - Python
  { name: 'Python', icon: '🐍', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  // { name: 'Django', icon: '🎸', color: '#ECFDF5', border: '#A7F3D0', text: '#065F46' },
  //{ name: 'Flask', icon: '🌶️', color: '#F3F4F6', border: '#D1D5DB', text: '#1F2937' },
  { name: 'FastAPI', icon: '🚀', color: '#EFF6FF', border: '#BFDBFE', text: '#1E3A8A' },
  
  // Backend - PHP
  { name: 'PHP', icon: '🐘', color: '#EFF6FF', border: '#93C5FD', text: '#1E3A8A', mono: true },
  { name: 'Laravel', icon: '⚡', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  
  // Backend - Java/Kotlin
  { name: 'Java', icon: '☕', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Spring Boot', icon: '🍃', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  // { name: 'Kotlin', icon: 'K', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6', mono: true },
  
  // Backend - Others
  { name: 'Go', icon: '🐹', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'Rust', icon: '🦀', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Ruby', icon: '💎', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Ruby on Rails', icon: '🛤️', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'C#', icon: '#', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6', mono: true },
  // { name: '.NET', icon: '.N', color: '#EDE9FE', border: '#DDD6FE', text: '#5B21B6', mono: true },
  { name: 'C', icon: 'C', color: '#F0FDF4', border: '#BBF7D0', text: '#166534', mono: true },
  // { name: 'C++', icon: '++', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF', mono: true },
  
  // Mobile Development
  { name: 'Flutter', icon: '📱', color: '#EFF6FF', border: '#C7D2FE', text: '#3730A3' },
  { name: 'Dart', icon: '🎯', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'React Native', icon: '⚛️', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  // { name: 'Swift', icon: '🕊️', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Kotlin Mobile', icon: '📱', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6' },
  // { name: 'Ionic', icon: '⚡', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  
  // Database
  { name: 'MySQL', icon: '🗄️', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  // { name: 'PostgreSQL', icon: '🐘', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  { name: 'MongoDB', icon: '🍃', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  { name: 'Firebase', icon: '🔥', color: '#FFF7ED', border: '#FED7AA', text: '#9A3412' },
  // { name: 'Redis', icon: '🔴', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  { name: 'SQLite', icon: '📦', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'MariaDB', icon: '🐬', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  { name: 'Supabase', icon: '⚡', color: '#ECFDF5', border: '#A7F3D0', text: '#065F46' },
  
  // // ORM & Database Tools
  // { name: 'Prisma', icon: '🔮', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'Sequelize', icon: '🔷', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'TypeORM', icon: '📊', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Mongoose', icon: '🐍', color: '#FFF7ED', border: '#FED7AA', text: '#9A3412' },
  
  // CSS & Styling
  { name: 'Tailwind CSS', icon: '💨', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  { name: 'Bootstrap', icon: '🅱️', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6' },
  // { name: 'Sass/SCSS', icon: '🎨', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Styled Components', icon: '💅', color: '#FFFBEB', border: '#FDE68A', text: '#92400E' },
  // { name: 'Material UI', icon: 'M', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF', mono: true },
  // { name: 'Chakra UI', icon: '⚛️', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  // { name: 'Ant Design', icon: '🐜', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  
  // DevOps & Deployment
  //{ name: 'Docker', icon: '🐳', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  //{ name: 'Kubernetes', icon: '☸️', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  { name: 'Git', icon: '📝', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  { name: 'GitHub', icon: '🐙', color: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
  // { name: 'GitLab', icon: '📦', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Bitbucket', icon: '🔵', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'Jenkins', icon: '👨‍🔧', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'GitHub Actions', icon: '⚡', color: '#F3F4F6', border: '#D1D5DB', text: '#111827' },
  
  // Cloud Platforms
  //{ name: 'AWS', icon: '☁️', color: '#FFF7ED', border: '#FED7AA', text: '#9A3412' },
  { name: 'Vercel', icon: '▲', color: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
  // { name: 'Netlify', icon: '🚀', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  // { name: 'Heroku', icon: '⚡', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6' },
  // { name: 'DigitalOcean', icon: '🔵', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  //{ name: 'Google Cloud', icon: '☁️', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'Azure', icon: '☁️', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  
  // API & Testing Tools
  { name: 'Postman', icon: '📮', color: '#FFF7ED', border: '#FED7AA', text: '#9A3412' },
  // { name: 'Insomnia', icon: '😴', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6' },
  // { name: 'Swagger', icon: '📄', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  // { name: 'Jest', icon: '⚡', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Vitest', icon: '⚡', color: '#FFFBEB', border: '#FDE68A', text: '#92400E' },
  // { name: 'Cypress', icon: '🔄', color: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
  // { name: 'Playwright', icon: '🎭', color: '#ECFDF5', border: '#A7F3D0', text: '#065F46' },
  
  // State Management
  // { name: 'Redux', icon: '🔴', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6' },
  // { name: 'Zustand', icon: '🐻', color: '#FFFBEB', border: '#FDE68A', text: '#92400E' },
  // { name: 'Context API', icon: '⚛️', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  // { name: 'MobX', icon: '⚡', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Recoil', icon: '⚛️', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  
  // Build Tools & Package Managers
  // { name: 'Webpack', icon: '📦', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'Vite', icon: '⚡', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6' },
  // { name: 'Parcel', icon: '📦', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  // { name: 'npm', icon: '📦', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'yarn', icon: '🧶', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'pnpm', icon: '📦', color: '#FFF7ED', border: '#FED7AA', text: '#9A3412' },
  // { name: 'Bun', icon: '🧋', color: '#FFFBEB', border: '#FDE68A', text: '#92400E' },
  
  // GraphQL
  // { name: 'GraphQL', icon: '📊', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Apollo', icon: '🌕', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'Hasura', icon: '⚡', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  
  // // Headless CMS
  // { name: 'Sanity', icon: '🧠', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  // { name: 'Strapi', icon: '🚀', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6' },
  // { name: 'Contentful', icon: '📝', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  
  // // Authentication
  // { name: 'Auth0', icon: '🔐', color: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
  // { name: 'NextAuth', icon: '🔑', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  // { name: 'Firebase Auth', icon: '🔥', color: '#FFF7ED', border: '#FED7AA', text: '#9A3412' },
  
  // // Web3 & Blockchain
  // { name: 'Solidity', icon: '⛓️', color: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
  // { name: 'Ethereum', icon: 'Ξ', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF', mono: true },
  // { name: 'Web3.js', icon: '🌐', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  
  // AI & Machine Learning
  //{ name: 'TensorFlow', icon: '🧠', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  //{ name: 'Scikit-learn', icon: '📈', color: '#FFFBEB', border: '#FDE68A', text: '#92400E' },
  //{ name: 'Pandas', icon: '🐼', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  //{ name: 'NumPy', icon: '🔢', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  //{ name: 'Keras', icon: 'K', color: '#FEF2F2', border: '#FECACA', text: '#991B1B', mono: true },
  //{ name: 'Seaborn', icon: '📊', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  //{ name: 'Matplotlib', icon: '📉', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  
  // Tools & Miscellaneous
  { name: 'Figma', icon: '🎨', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  { name: 'VS Code', icon: '💻', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  { name: 'Trello', icon: '📋', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  { name: 'Tableau', icon: '📊', color: '#E0F2FE', border: '#BAE6FD', text: '#0369A1' },
  //{ name: 'Overleaf', icon: '🍃', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  { name: 'REST API', icon: '🔗', color: '#FFF7ED', border: '#FED7AA', text: '#9A3412' },
  //{ name: 'JWT', icon: '🔐', color: '#F3F4F6', border: '#D1D5DB', text: '#374151' },
  { name: 'JavaFX', icon: '☕', color: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
  
  // // CMS & E-commerce
  // { name: 'WordPress', icon: '📝', color: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
  // { name: 'Shopify', icon: '🛍️', color: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
  // { name: 'WooCommerce', icon: '🛒', color: '#EDE9FE', border: '#C7D2FE', text: '#5B21B6' },
]

export default function Technologies() {
  return (
    <section id="tech" style={{ padding: '80px 5%', background: 'var(--gray-50)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: 'var(--gray-900)',
            marginBottom: 8,
          }}>
            Technologies I Use<span style={{ color: 'var(--red)' }}>.</span>
          </h2>
          <p style={{ color: 'var(--gray-400)', fontSize: 14.5 }}>
            {techs.length}+ tools and frameworks I work with daily.
          </p>
        </div>

        {/* Grid - Responsive dengan lebih banyak kolom */}
        <div className="tech-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', 
          gap: 12 
        }}>
          {techs.map((t, i) => (
            <div key={t.name} style={{
              background: 'white', border: `1.5px solid var(--gray-200)`,
              borderRadius: 12, padding: '12px 8px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              cursor: 'pointer', transition: 'all 0.25s',
              animation: `fadeUp 0.5s ease ${Math.min(i * 0.02, 2)}s both`,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = t.border
              e.currentTarget.style.background = t.color
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--gray-200)'
              e.currentTarget.style.background = 'white'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: t.color, border: `1px solid ${t.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: t.mono ? 14 : 20, fontWeight: 700, color: t.text,
                fontFamily: t.mono ? 'monospace' : 'inherit',
              }}>{t.icon}</div>
              <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--gray-700)', textAlign: 'center' }}>{t.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (max-width: 768px) {
          #tech .tech-grid {
            grid-template-columns: repeat(auto-fill, minmax(85px, 1fr)) !important;
            gap: 8px !important;
          }
          #tech .tech-grid > div {
            padding: 8px 4px !important;
          }
          #tech .tech-grid > div > div:first-child {
            width: 36px !important;
            height: 36px !important;
            font-size: 16px !important;
          }
          #tech .tech-grid > div span {
            font-size: 10px !important;
          }
        }
      `}</style>
    </section>
  )
}