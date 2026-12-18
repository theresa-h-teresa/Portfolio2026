import { useState, type ComponentType } from 'react'
import { ArrowRight } from 'lucide-react'
import { journalismTiles, type JournalismCardKey } from '../data/journalism'
import { JournalismNavContext, type JournalismNav } from './journalism/journalismNav'
import { track } from '../lib/analytics'
import { WorkSamples } from './journalism/WorkSamples'
import { PortfolioDropdown } from './journalism/PortfolioDropdown'
import { AboutMeCard } from './journalism/cards/AboutMeCard'
import { EditingLeadershipCard } from './journalism/cards/EditingLeadershipCard'
import { DesignCard } from './journalism/cards/DesignCard'
import { BroadcastCard } from './journalism/cards/BroadcastCard'
import { WebCard } from './journalism/cards/WebCard'
import { PhotojournalismCard } from './journalism/cards/PhotojournalismCard'
import { DiversityCard } from './journalism/cards/DiversityCard'
import { LawEthicsCard } from './journalism/cards/LawEthicsCard'
import { MarketingCard } from './journalism/cards/MarketingCard'

const cardComponents: Record<JournalismCardKey, ComponentType<{ onClose: () => void }>> = {
  'about-me': AboutMeCard,
  'editing-leadership': EditingLeadershipCard,
  design: DesignCard,
  broadcast: BroadcastCard,
  web: WebCard,
  photojournalism: PhotojournalismCard,
  diversity: DiversityCard,
  'law-ethics': LawEthicsCard,
  marketing: MarketingCard,
}

export function Journalism() {
  const [activeCard, setActiveCard] = useState<JournalismCardKey | null>(null)
  const ActiveCardComponent = activeCard ? cardComponents[activeCard] : null

  const openCard = (key: JournalismCardKey, via: 'list' | 'nav') => {
    setActiveCard(key)
    track('open_journalism_card', { card: key, via })
  }

  // Previous/next cards follow the order of the list on the sticky note.
  const index = activeCard ? journalismTiles.findIndex((t) => t.cardKey === activeCard) : -1
  const neighbor = (i: number) => {
    const tile = journalismTiles[i]
    return tile ? { label: tile.label, onGo: () => openCard(tile.cardKey, 'nav') } : undefined
  }
  const nav: JournalismNav | null = index >= 0 ? { prev: neighbor(index - 1), next: neighbor(index + 1) } : null

  return (
    <section id="journalism" className="scroll-mt-4 pt-8 pb-10 lg:pt-10 lg:pb-16">
      <p className="mb-6 font-mono text-sm text-ink/60">JOURNALISM</p>
      <div className="mb-4 flex items-start gap-8 font-mono text-xs leading-relaxed text-ink">
        <ArrowRight className="mt-0.5 size-4 shrink-0" />
        <p>I have been doing journalism since 2018. Here are some of my most meaningful works.</p>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <WorkSamples />
        <PortfolioDropdown onSelect={(key) => openCard(key, 'list')} />
      </div>

      {ActiveCardComponent && (
        <JournalismNavContext.Provider value={nav}>
          {/* Keyed by card so moving to the next one starts it fresh, scrolled to the top. */}
          <ActiveCardComponent key={activeCard} onClose={() => setActiveCard(null)} />
        </JournalismNavContext.Provider>
      )}
    </section>
  )
}
