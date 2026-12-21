import { useEffect, useRef } from 'react'
import { refreshSections } from './analytics'
import { Dock, Progress, TopBar } from './components/chrome'
import Footer from './components/Footer'
import ProjectsPage from './components/ProjectsPage'
import { Contact, Craft, Experience, Hero, Story, Work } from './components/sections'
import { useActiveChapter, useReveal, useScrollProgress } from './hooks'
import { usePath } from './router'

const TITLES = {
  '/': 'Aditya Dhanshetti | Backend and AI engineer',
  '/projects': 'Projects | Aditya Dhanshetti',
}

function Home() {
  return (
    <main>
      <Hero />
      <Story />
      <Experience />
      <Work />
      <Craft />
      <Contact />
    </main>
  )
}

export default function App() {
  const path = usePath()
  const onProjects = path === '/projects'
  const active = useActiveChapter(path)
  const previous = useRef(null)
  useReveal(path)
  useScrollProgress()

  useEffect(() => {
    document.title = TITLES[path] ?? TITLES['/']
    if (!onProjects) refreshSections()

    // A new page starts at the top, or at the section named in the link (like /#contact). Never animated.
    // On the very first load the browser's own scroll restoration is left alone.
    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else if (previous.current !== null && previous.current !== path) window.scrollTo({ top: 0, behavior: 'instant' })
    previous.current = path
  }, [path, onProjects])

  return (
    <>
      <Progress />
      <TopBar />
      {onProjects ? <ProjectsPage /> : <Home />}
      <Footer />
      <Dock active={onProjects ? 'work' : active} />
    </>
  )
}
