import Layout from './components/Layout'
import Hero from './components/Hero'
import Experience from './components/Experience'
import About from './components/About'
import Hobbies from './components/Hobbies'
import Skills from './components/Skills'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import { useSyncExternalStore } from 'react'
import WallpaperProject from './components/WallpaperProject'
import ChinaMobileProject from './components/ChinaMobileProject'
import VivixProject from './components/VivixProject'

const subscribe = (callback) => {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}
const getHash = () => window.location.hash

function App() {
  const hash = useSyncExternalStore(subscribe, getHash, () => '')
  if (hash === '#/projects/vivix') return <VivixProject />
  if (hash === '#/projects/china-mobile') return <ChinaMobileProject />
  if (hash === '#/projects/wallpaper') return <WallpaperProject />
  if (hash === '#/projects/dictionary') return <WallpaperProject dictionary />
  return (
    <Layout>
      <Hero />
      <Experience />
      <About />
      <Hobbies />
      <Skills />
      <Portfolio />
      <Contact />
    </Layout>
  )
}

export default App
