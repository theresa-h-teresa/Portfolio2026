import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { ArrowUpLeft } from 'lucide-react'
import { journalismTiles, type JournalismCardKey } from '../../data/journalism'

interface DragState {
  startX: number
  startY: number
  originX: number
  originY: number
  dragging: boolean
}

interface NotePlacement {
  x: number
  y: number
  width: number
  maxHeight: number // room left below it on screen; the list scrolls past this
}

const MAX_WIDTH = 440
const MIN_ROOM = 240 // need at least this much room below the icons to open there
const GAP = 16

/**
 * Where the note opens. On wide screens the sidebar (with the LinkedIn, GitHub and email
 * icons) stays on screen, so the note opens just below those icons. On narrow screens the
 * icons have scrolled away, so it opens below the link that was clicked, kept on screen.
 */
function placeNote(trigger: HTMLElement | null): NotePlacement {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const icons = document.getElementById('social-links')?.getBoundingClientRect()
  if (icons && vw >= 1024 && icons.bottom > 0 && icons.bottom + 20 + MIN_ROOM < vh) {
    const y = icons.bottom + 20
    return { x: icons.left, y, width: MAX_WIDTH, maxHeight: vh - y - GAP }
  }
  const width = Math.min(MAX_WIDTH, vw - GAP * 2)
  const rect = trigger?.getBoundingClientRect()
  const x = rect ? Math.min(Math.max(GAP, rect.right - width), vw - width - GAP) : GAP
  const y = rect ? Math.min(Math.max(GAP, rect.bottom + GAP), vh - MIN_ROOM - GAP) : GAP
  return { x, y: Math.max(GAP, y), width, maxHeight: vh - Math.max(GAP, y) - GAP }
}

export function PortfolioDropdown({ onSelect }: { onSelect: (cardKey: JournalismCardKey) => void }) {
  const [placement, setPlacement] = useState<NotePlacement | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dragState = useRef<DragState | null>(null)

  const openNote = () => setPlacement(placeNote(triggerRef.current))

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Don't start a drag from an interactive element — let its click fire normally.
    if ((e.target as HTMLElement).closest('button') || !placement) return
    dragState.current = { startX: e.clientX, startY: e.clientY, originX: placement.x, originY: placement.y, dragging: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragState.current
    if (!drag || !placement) return
    const dx = e.clientX - drag.startX
    const dy = e.clientY - drag.startY
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) drag.dragging = true
    if (drag.dragging) setPlacement({ ...placement, x: drag.originX + dx, y: drag.originY + dy })
  }

  const handlePointerUp = () => {
    dragState.current = null
  }

  return (
    <div className="relative flex h-full flex-col items-end justify-end text-right">
      <button
        ref={triggerRef}
        type="button"
        onClick={openNote}
        className="flex cursor-pointer items-start gap-2 font-mono text-xs text-ink-soft"
      >
        <span>
          Check out my award-winning journalism portfolio for 2025 Journalist of the Year of North Carolina.
        </span>
        <ArrowUpLeft className="mt-0.5 size-4 shrink-0" />
      </button>

      {/* The note stays open (and where it is) while a card is open on top of it, so closing
          the card brings the reader straight back to the list. z-40 keeps it under the card. */}
      {placement && (
        <div
          className="scrollbar-none fixed z-40 cursor-grab touch-none select-none overflow-y-auto rounded-[4px] bg-[#c1cad7] px-5 py-4 text-left shadow-xl active:cursor-grabbing"
          style={{
            left: placement.x,
            top: placement.y,
            width: placement.width,
            // Square like a sticky note when there's room; never taller than the space on screen.
            minHeight: Math.min(placement.width, placement.maxHeight),
            maxHeight: placement.maxHeight,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <button
            type="button"
            onClick={() => setPlacement(null)}
            aria-label="Close"
            className="absolute right-4 top-4 cursor-pointer font-mono text-sm text-ink transition-opacity hover:opacity-70"
          >
            [ x ]
          </button>

          <ul className="mt-5 flex flex-col gap-2 text-left">
            {journalismTiles.map((tile) => (
              <li key={tile.label}>
                <button
                  type="button"
                  onClick={() => onSelect(tile.cardKey)}
                  className="block cursor-pointer text-left font-mono text-xs text-ink underline underline-offset-2 hover:opacity-70"
                >
                  {tile.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
