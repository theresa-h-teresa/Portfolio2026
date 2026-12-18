import { createContext, useContext } from 'react'

/** The card before or after the open journalism card, and how to go to it. */
export interface JournalismNeighbor {
  label: string
  onGo: () => void
}

export interface JournalismNav {
  prev?: JournalismNeighbor
  next?: JournalismNeighbor
}

// Journalism.tsx provides this around the open card; JournalismModalShell reads it to draw
// previous/next links at the bottom. Project cards use the same shell without it.
export const JournalismNavContext = createContext<JournalismNav | null>(null)

export const useJournalismNav = () => useContext(JournalismNavContext)
