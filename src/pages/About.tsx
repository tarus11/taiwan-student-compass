import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ExternalLink } from '../components/common/ExternalLink'
import { PageHeader } from '../components/common/PageHeader'
import { IMAGE_CREDITS } from '../data/imageCredits'
import { LAST_LINK_CHECK } from '../data/sources'

export default function About() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About this project"
        subtitle="An independent, student-centred learning companion for international students in Taiwan."
        crumbs={[{ label: 'Home', path: '/' }, { label: 'About' }]}
      />
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[2fr_1fr]">
        <article className="prose-tsc max-w-2xl space-y-10">
          <section aria-labelledby="purpose">
            <h2 id="purpose" className="text-3xl">Purpose</h2>
            <p className="mt-3">
              Taiwan Student Compass was created by <strong>t4ru5</strong> as a final project for the Master’s programme in Digital Learning and Education at the National Taiwan University of Science and
              Technology (NTUST, Taiwan Tech). It applies microlearning, scenario-based learning, immediate feedback and information literacy to the practical experience of arriving and
              living in Taiwan.
            </p>
            <p>
              It is <strong>not</strong> an official NTUST, Ministry of Education or Taiwanese government website. Requirements such as visas, residence permits and insurance can change and
              can differ between people — always confirm them with the official sources linked throughout the site.
            </p>
          </section>

          <section aria-labelledby="sources">
            <h2 id="sources" className="text-3xl">How information is checked</h2>
            <p className="mt-3">
              Official links were last checked on <strong>{LAST_LINK_CHECK}</strong>. Each link shows whether it was confirmed to work. Guidance is labelled as an official rule, a common
              practice or something that depends on context. Prices, timetables and opening hours are deliberately not listed because they change; follow the official links for current
              information.
            </p>
          </section>

          <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-24">
            <h2 id="privacy-title" className="text-3xl">Privacy</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>There is no account, login, analytics, advertising or third-party cookie.</li>
              <li>
                Your checklist progress, saved items and quiz score are stored only in this browser’s <em>localStorage</em> on this device. They never leave your device unless you export a
                file yourself.
              </li>
              <li>Your light or dark mode choice is also remembered in this browser. It is not part of exported progress and is not affected by a progress reset.</li>
              <li>The site never asks for your name, passport, visa, student ID, financial details, email address or location.</li>
              <li>Clearing your browser data, or using “Reset all progress” in My Compass, deletes everything.</li>
              <li>Pronunciation uses your browser’s built-in speech feature. Depending on your device, the browser or operating system may process the text.</li>
              <li>External links open official websites, which have their own privacy policies.</li>
            </ul>
          </section>

          <section id="credits" aria-labelledby="credits-title" className="scroll-mt-24">
            <h2 id="credits-title" className="text-3xl">Image credits</h2>
            <p className="mt-3 text-sm text-muted">
              Photographs come from Wikimedia Commons and are used under the licences shown. They were resized and converted to WebP. Illustrations, icons and the compass logo are original
              or from Lucide (ISC licence). Stroke-order animations use Hanzi Writer (MIT licence) with stroke data from Make Me a Hanzi (Arphic Public License). The character dictionary is adapted from CC-CEDICT by MDBG (CC BY-SA 4.0).
            </p>
            <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-paper text-sm">
              {IMAGE_CREDITS.map((c) => (
                <li key={c.file} className="px-4 py-3">
                  <span className="font-medium text-charcoal">{c.subject.replace(/-/g, ' ')}</span>
                  <span className="text-muted"> — “{c.title}” by {c.author}, </span>
                  <ExternalLink href={c.licenseUrl}>{c.license}</ExternalLink>
                  <span className="text-muted"> · </span>
                  <ExternalLink href={c.source}>Source</ExternalLink>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="space-y-4 lg:pt-14">
          <div className="panel p-5">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-muted">Built with</h2>
            <p className="mt-2 text-sm">React, TypeScript, Vite, Tailwind CSS and Lucide icons — hosted free on GitHub Pages with no backend, database or paid API.</p>
          </div>
          <div className="panel p-5">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-muted">Emergency numbers</h2>
            <p className="mt-2 text-sm">
              Police <strong>110</strong> · Fire &amp; ambulance <strong>119</strong>
            </p>
            <p className="mt-2 text-sm">
              Foreigners in Taiwan hotline: <strong>1990</strong> (National Immigration Agency)
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}
