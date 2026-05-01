import Hero from './components/Hero'
import Projects from './components/Projects'
import Education from './components/Education'
import Technologies from './components/Technologies'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ThemeSwitcher from './components/ThemeSwitcher'

export default function Home() {
  return (
    <>
      <ThemeSwitcher />
      <main>
        <Hero />
        <Projects />
        <Education />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
