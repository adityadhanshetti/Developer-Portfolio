import { useEffect, useRef } from 'react'
import { refreshSections } from './analytics'
import { Dock, Progress, TopBar } from './components/chrome'
import AnalyticsPage from './components/AnalyticsPage'
import Footer from './components/Footer'
import ProjectsPage from './components/ProjectsPage'
import Quote from './components/Quote'
import ResumePage from './components/ResumePage'
import { Contact, Craft, Experience, Hero, Story, Work } from './components/sections'
import { useActiveChapter, useReveal, useScrollProgress } from './hooks'
import { usePath } from './router'

const TITLES = {
  '/': 'Aditya Dhanshetti | Backend and AI engineer',
  '/projects': 'Projects | Aditya Dhanshetti',
  '/analytics': 'Visitor analytics | Aditya Dhanshetti',
  '/resume': 'Resume | Aditya Dhanshetti',
}

// Pages other than the landing page, and which dock tab stays lit on them.
const PAGES = {
  '/projects': { Page: ProjectsPage, tab: 'work' },
  '/analytics': { Page: AnalyticsPage, tab: 'contact' },
  '/resume': { Page: ResumePage, tab: 'experience' },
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
  const other = PAGES[path]
  const active = useActiveChapter(path)
  const previous = useRef(null)
  useReveal(path)
  useScrollProgress()

  useEffect(() => {
    document.title = TITLES[path] ?? TITLES['/']
    if (!other) refreshSections()

    // A new page starts at the top, or at the section named in the link (like /#contact). Never animated.
    // On the very first load the browser's own scroll restoration is left alone.
    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else if (previous.current !== null && previous.current !== path) window.scrollTo({ top: 0, behavior: 'instant' })
    previous.current = path
  }, [path, other])

  return (
    <>
      <Progress />
      <TopBar />
      {other ? <other.Page /> : <Home />}
      <Quote key={path} />
      <Footer />
      <Dock active={other ? other.tab : active} />
    </>
  )
}
