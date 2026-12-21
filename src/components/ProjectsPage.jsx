import { projects } from '../content'
import { btn, cx, h2, lead, rise } from '../ui'
import { ArrowLeft } from './Icons'
import Link from './Link'
import ProjectCard from './ProjectCard'
import Row from './Row'

/* /projects — every project, with its image. The landing page shows only the first three, without images. */
export default function ProjectsPage() {
  return (
    <main>
      <Row id="projects">
        <div className={rise} style={{ '--i': 0 }}>
          <Link href="/" className={btn('secondary', 'sm')}>
            <ArrowLeft size={14} />
            Home
          </Link>
        </div>
        <h1 className={cx(h2('text-[clamp(36px,6vw,52px)]'), rise)} style={{ '--i': 1 }}>Everything I have built</h1>
        <p className={cx(lead, rise)} style={{ '--i': 2 }}>
          {projects.length} {projects.length === 1 ? 'project' : 'projects'}, each with what it does and the stack behind it.
        </p>
        <div className="flex flex-col gap-4">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} image />)}
        </div>
      </Row>
    </main>
  )
}
