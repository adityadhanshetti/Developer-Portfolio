import { track } from '../analytics'
import { person, resume } from '../content'
import { btn, cx, h2, lead, rise } from '../ui'
import { ArrowLeft, Download, FileText } from './Icons'
import Link from './Link'
import Row from './Row'

/* /resume — shows the resume PDF itself. Phone browsers cannot show a PDF inside a page, so there the
   embed is replaced by a button that opens it. The PDF lives in /public (resume.file in content.js). */
export default function ResumePage() {
  const open = () => track('resume_opened')
  return (
    <main>
      <Row id="resume" variant="tight">
        <div className={cx('flex flex-wrap items-center justify-between gap-3', rise)} style={{ '--i': 0 }}>
          <Link href="/" className={btn('secondary', 'sm')}>
            <ArrowLeft size={14} />
            Home
          </Link>
          <a className={btn('primary', 'sm')} href={resume.file} download onClick={() => track('resume_downloaded')}>
            <Download size={14} />
            Download PDF
          </a>
        </div>
        <h1 className={cx(h2('text-[clamp(36px,6vw,52px)]'), rise)} style={{ '--i': 1 }}>Resume</h1>
        <p className={cx(lead, rise)} style={{ '--i': 2 }}>{person.name} · {person.role}</p>

        <object
          data={`${resume.file}#toolbar=0&navpanes=0&view=FitH`}
          type="application/pdf"
          aria-label={`${person.name} resume`}
          className={cx('hidden aspect-[210/297] w-full rounded-xl border border-line-strong bg-card md:block', rise)}
          style={{ '--i': 3 }}
        >
          <p className="m-0 p-6 text-sm text-text-2">This browser cannot show the PDF here. Use the download button above.</p>
        </object>

        <div className={cx('grid gap-3 rounded-xl border border-line-strong bg-card p-5 md:hidden', rise)} style={{ '--i': 3 }}>
          <p className="m-0 text-sm leading-6 text-text-2">Phone browsers open PDFs in their own viewer, so the resume opens in a new tab.</p>
          <a className={cx(btn('secondary'), 'justify-self-start')} href={resume.file} target="_blank" rel="noreferrer" onClick={open}>
            <FileText size={16} />
            Open resume
          </a>
        </div>
      </Row>
    </main>
  )
}
