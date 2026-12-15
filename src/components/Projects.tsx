import { useState, type ComponentType } from 'react'
import { projects, type ProjectItem } from '../data/content'
import { SkillPill } from './SkillPill'
import { PlaceholderImage } from './PlaceholderImage'
import { withBase } from '../lib/url'
import { track } from '../lib/analytics'
import { SoundCloudsCard } from './projects/cards/SoundCloudsCard'
import { JobMamaCard } from './projects/cards/JobMamaCard'
import { ChangiCard } from './projects/cards/ChangiCard'
import { CurioCard } from './projects/cards/CurioCard'
import { PortfolioCard } from './projects/cards/PortfolioCard'
import { FrankyCard } from './projects/cards/FrankyCard'
import { GeoBindCard } from './projects/cards/GeoBindCard'

function ProjectCard({ item, onOpenCard }: { item: ProjectItem; onOpenCard?: () => void }) {
  const Wrapper = onOpenCard ? 'button' : item.href ? 'a' : 'div'

  return (
    <Wrapper
      {...(onOpenCard
        ? { type: 'button', onClick: onOpenCard }
        : item.href
          ? { href: item.href, target: '_blank', rel: 'noreferrer' }
          : {})}
      className={`group flex w-full flex-col gap-4 rounded-[10px] border border-ink p-6 text-left no-underline transition-colors duration-200 hover:bg-highlight-bg md:flex-row ${onOpenCard || item.href ? 'cursor-pointer' : ''}`}
    >
      {item.thumbnail ? (
        <img
          src={withBase(item.thumbnail)}
          alt={item.title}
          className="h-[83px] w-[124px] shrink-0 rounded-lg object-cover"
        />
      ) : (
        <PlaceholderImage className="h-[83px] w-[124px] shrink-0" />
      )}
      <div>
        <h3
          className={`font-display text-base font-medium text-ink underline-offset-3 transition-colors duration-200 group-hover:text-accent ${onOpenCard || item.href ? 'group-hover:underline group-focus-visible:underline' : ''}`}
        >
          {item.title}
        </h3>
        <p className="mb-3 font-display text-sm font-normal text-ink transition-colors duration-200 group-hover:text-accent">
          {item.role}
        </p>
        <p className="mb-4 font-display text-sm font-light leading-relaxed text-ink">{item.description}</p>
        <div className="flex flex-wrap gap-2">
          {item.skills.map((s, i) => (
            <SkillPill key={`${s}-${i}`} label={s} />
          ))}
        </div>
      </div>
    </Wrapper>
  )
}

const detailCards: Record<string, ComponentType<{ onClose: () => void }>> = {
  'Sound Clouds / ARRAY': SoundCloudsCard,
  'Job Mama': JobMamaCard,
  'Singapore Changi Airport': ChangiCard,
  Curio: CurioCard,
  'teresafang.net': PortfolioCard,
  Franky: FrankyCard,
  'GeoBind Cement': GeoBindCard,
}

export function Projects() {
  const [openCard, setOpenCard] = useState<string | null>(null)
  const ActiveCardComponent = openCard ? detailCards[openCard] : null

  return (
    <section id="projects" className="scroll-mt-4 flex flex-col gap-6 pt-8 pb-10 lg:pt-10 lg:pb-16">
      <p className="font-mono text-sm text-ink/60">PRODUCT & DESIGN PROJECTS</p>
      {projects.map((item) => {
        const hasDetailCard = item.title in detailCards
        return (
          <ProjectCard
            key={item.title}
            item={item}
            onOpenCard={
              hasDetailCard
                ? () => {
                    setOpenCard(item.title)
                    track('open_case_study', { project: item.title })
                  }
                : undefined
            }
          />
        )
      })}

      {ActiveCardComponent && <ActiveCardComponent onClose={() => setOpenCard(null)} />}
    </section>
  )
}
