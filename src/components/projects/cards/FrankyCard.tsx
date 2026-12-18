import { useState, type ReactNode } from 'react'
import { JournalismModalShell } from '../../journalism/JournalismModalShell'
import {
  CaseLink,
  CaseStudySection,
  ImageLightbox,
  SkillGroup,
  type CaseImage,
  type CaseImageInput,
} from './CaseStudyParts'

// Screenshots are in public/Franky/: close-*.jpg and proto-*.jpg come from Prototype 1,
// p2-*.jpg are phone screens from Prototype 2's preview, paired side by side.
// To add the personas, drop the image into public/Franky/ and add it to problemImages.

const dir = '/Franky'

// Prototype 2 is the version families use. Prototype 1 is a claude.ai artifact; its grown-up
// view is the same link with #parent.
const liveHref = 'https://franky.teresafang.net'
const repoHref = 'https://github.com/theresa-h-teresa/Franky'
const kidAppHref = 'https://claude.ai/artifact/R5uH2N5JrB6DaduYy9nJ2z'
const grownUpAppHref = `${kidAppHref}#parent`

const methods = [
  'User Interviews',
  'Personas',
  'Competitive Analysis',
  'MVP Scoping',
  'Figma Prototyping',
  'Prototype Evaluation',
  'Remote Test Design',
]
const features = ['Quest Board', 'Focus Quest Mode', 'Rewards & World Building', 'Physical Quest Tokens', 'Grown-up View']

const problemImages: CaseImageInput[] = [
  { src: '/Thumbnail_Franky.png', caption: 'Early Franky concept.' },
]
const conceptImages: CaseImage[] = [
  {
    src: `${dir}/close-quest-board.jpg`,
    caption: 'Quest Board: each quest shows its time, deadline, reward, hint, and token number.',
  },
  {
    src: `${dir}/close-quest-ready.jpg`,
    caption: 'Dropping in a token opens Quest Ready: the objective, the timer, the reward, and a tip.',
  },
]
const kidImages: CaseImage[] = [
  {
    src: `${dir}/proto-focus.jpg`,
    caption: 'Focus Quest Mode: a countdown, a line of story, and Franky the owl narrator.',
  },
  {
    src: `${dir}/close-reward.jpg`,
    caption: 'Reward Unlocked, with a quick “Did you finish?” self-report before the reward is claimed.',
  },
  {
    src: `${dir}/close-world.jpg`,
    caption: 'My World: the Magic Lantern brings fireflies and villagers. Drag anything to rearrange it.',
  },
  {
    src: `${dir}/close-home.jpg`,
    caption: 'Home: goals with progress bars, and the latest reward.',
  },
]
const grownUpImages: CaseImage[] = [
  {
    src: `${dir}/close-add-quest.jpg`,
    caption: 'Adding a quest, with a preview of exactly what the child will see on their board.',
  },
  {
    src: `${dir}/close-grownup-dashboard.jpg`,
    caption: 'The grown-up dashboard: what the child is doing right now, their progress, and the quests on their board.',
  },
]
const prototype2Images: CaseImage[] = [
  {
    src: `${dir}/p2-setup.jpg`,
    caption: 'Prototype 2 setup: “Who’s here?”, then what Franky saves and a consent checkbox before a family code is made.',
  },
  {
    src: `${dir}/p2-first-quest.jpg`,
    caption: 'The grown-up adds a real task (and is asked to leave the child’s name out); it appears on the kid’s empty board.',
  },
  {
    src: `${dir}/p2-focus-ask.jpg`,
    caption: 'A real-time timer, and “Ask my grown-up”: I’m stuck, I have a question, I finished, or I need a break.',
  },
]

const body = 'font-display text-base leading-snug text-ink'

/** A design decision: what I chose (bold), then why. */
function Choice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li>
      <span className="font-medium">{title}</span> {children}
    </li>
  )
}

function ChoiceList({ children }: { children: ReactNode }) {
  return <ul className={`m-0 flex list-disc flex-col gap-2 pl-5 ${body}`}>{children}</ul>
}

function PrototypeLinks() {
  return (
    <div className="flex flex-col gap-1">
      <CaseLink href={liveHref}>Try Prototype 2 at franky.teresafang.net</CaseLink>
      <CaseLink href={repoHref}>View the code on GitHub</CaseLink>
      <CaseLink href={kidAppHref}>Play Prototype 1 (kid app)</CaseLink>
      <CaseLink href={grownUpAppHref}>Open Prototype 1’s grown-up view</CaseLink>
    </div>
  )
}

export function FrankyCard({ onClose }: { onClose: () => void }) {
  const [lightboxImage, setLightboxImage] = useState<CaseImage | null>(null)

  return (
    <>
      <JournalismModalShell title="Franky" onClose={onClose}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="lg:max-w-sm">
            <p className={body}>
              Franky is a physical-digital focus companion for middle schoolers (ages 9–15) with ADHD. A student drops
              a quest token into a small dock, and it kicks off a short, game-like focus session for their homework,
              with real-time feedback and a reward at the end.
            </p>
            <p className={`mt-3 ${body}`}>
              I’m the founder and product lead. I took Franky from discovery to a defined MVP: interviewing 8 students,
              building 3 personas, and testing 2 concepts. Then I built two functional prototypes. Prototype 2 is now
              live for families at franky.teresafang.net, ready for a remote test this winter.
            </p>
            <div className="mt-3">
              <PrototypeLinks />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:max-w-md">
            <SkillGroup heading="METHODS" items={methods} />
            <SkillGroup heading="MVP FEATURES" items={features} />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-1 border-t border-ink/10 pt-4 font-display font-normal text-[#72b0c9] sm:flex-row sm:items-baseline">
          <p className="text-3xl">INDEPENDENT PRODUCT VENTURE</p>
          <p className="text-sm">DEC 2025-PRESENT</p>
        </div>

        <CaseStudySection
          id="franky-problem"
          heading="The Problem"
          divider={false}
          images={problemImages}
          imageColumn
          onImageClick={setLightboxImage}
        >
          <p className={body}>
            Students with ADHD often can start a task. The hard part is staying with it once something more
            stimulating is nearby. Most tools remind kids to begin; few help them through the first critical minutes,
            when tasks are most often abandoned.
          </p>
          <p className={body}>
            Existing products each cover one piece. Octopus Watch gives reminders that are easy to ignore. Routio
            structures routines but doesn’t sustain focus. Habitica gamifies tasks, but its rewards feel abstract.
          </p>
        </CaseStudySection>

        <CaseStudySection
          id="franky-concept"
          heading="Concept & MVP"
          images={conceptImages}
          imageColumn
          onImageClick={setLightboxImage}
        >
          <p className={body}>
            Franky turns homework and chores into quests. Finishing one unlocks items, places, and creatures that grow
            a personal fantasy world, so effort becomes something you can see and build on. It draws on Dungeons &amp;
            Dragons, Animal Crossing, and Pokémon Sleep.
          </p>
          <p className={body}>
            My hypothesis: a short, game-like quest session with a visible reward helps students start a task and
            stay with it longer than they would on their own. The MVP has four features (a Quest Board, a 5–10 minute
            Focus Mode, rewards placed on a world map, and quest tokens with a dock), measured by time in Focus Mode
            without quitting, how many students start a second quest, 1–5 ratings for fun and ease, and self-reported
            completion.
          </p>
          <p className={body}>
            My mentor pushed me to cut the MVP to its core loop and treat worldbuilding, multiplayer, and a parent app
            as later work. All three core pieces are in. I kept the world map, the owl narrator, and a grown-up view,
            because families testing at home need a grown-up side to add real tasks, and I’ll watch whether the
            extras get in the way.
          </p>
        </CaseStudySection>

        <CaseStudySection
          id="franky-kid-app"
          heading="Prototype 1: The Kid App"
          images={kidImages}
          imageColumn
          onImageClick={setLightboxImage}
        >
          <p className={body}>
            The kid app is the whole quest loop. Its job is to answer one question: once a student has started, does
            a short, story-driven session keep them going until the task is done? Each choice below serves that.
          </p>
          <ChoiceList>
            <Choice title="Starting is a physical act.">
              A quest only begins when its token goes into the dock. Picking up a token and dropping it in is a small
              ritual, and I want to see whether it makes students more committed than tapping a button.
            </Choice>
            <Choice title="Short, adjustable sessions.">
              Quests run 5 or 10 minutes, short enough to finish before attention runs out. The timer adjusts in
              5-minute steps, so testing can compare lengths.
            </Choice>
            <Choice title="A narrator instead of a scoreboard.">
              Franky’s lines change as the timer runs (“Keep going, the treasure is close!”), so encouragement arrives
              in the minutes when kids usually drift off. I left out XP and levels, since long-term leveling was
              outside the MVP.
            </Choice>
            <Choice title="Honesty before the reward.">
              Before claiming anything, the student answers “Did you finish?”. “Not yet” offers five more minutes or a
              return to the board, so the reward always stands for real work.
            </Choice>
            <Choice title="Rewards you can see.">
              Each reward is a piece of the student’s own world, and the world responds: a tavern brings houses and
              villagers, a lantern brings fireflies. Students can place pieces anywhere and drag them around later,
              so the world feels like theirs.
            </Choice>
            <Choice title="A beat before the next quest.">
              “Ready for another quest?” appears about a second after a piece is placed, so the student gets to watch
              their world change first. Starting another quest from there is one of the things testing measures.
            </Choice>
            <Choice title="Calm and easy to read.">
              Warm parchment and forest green, a book-style serif, and thin progress bars keep the screen quiet, so
              the timer and quest text read at a glance. Animations turn off for anyone who has reduced motion set
              on their device.
            </Choice>
          </ChoiceList>
        </CaseStudySection>

        <CaseStudySection
          id="franky-grownups"
          heading="Prototype 1: The Grown-up View"
          images={grownUpImages}
          imageColumn
          onImageClick={setLightboxImage}
        >
          <p className={body}>
            Franky only works if its quests match a student’s real homework, and a parent or teacher knows what that
            is. The grown-up view lets them set up quests without taking over the student’s screen, and check in on
            how it’s going.
          </p>
          <ChoiceList>
            <Choice title="The form mirrors the quest card.">
              The fields match what appears on the student’s board: what to do, focus time, deadline, reward, a hint,
              and which token starts it. A live preview shows exactly what the student will see, so mistakes are
              caught before they reach the board.
            </Choice>
            <Choice title="A voice from home.">
              A grown-up can add a custom tip. It shows on Quest Ready and during the timer as “Tip from your
              grown-up,” so a parent can encourage from the sidelines instead of interrupting.
            </Choice>
            <Choice title="A check-in, not a control panel.">
              The dashboard shows what the student is doing right now, their progress toward goals, and their world
              as they build it, with the latest piece marked “Just placed.” It’s built for a quick glance.
            </Choice>
          </ChoiceList>
        </CaseStudySection>

        <CaseStudySection
          id="franky-prototype-2"
          heading="Prototype 2: Ready for Families"
          images={prototype2Images}
          imageColumn
          onImageClick={setLightboxImage}
        >
          <p className={body}>
            Before sending Prototype 1 to anyone, I evaluated it against my MVP plan. Every feature was built (with
            keys standing in for the physical token), but eight gaps would have broken a test at home: only I could
            open it, data only synced inside Claude, demo speed was on by default, made-up friends joined every
            session, results stayed on the tester’s device, the kid and grown-up timers disagreed, example quests
            were pre-loaded, and there was no physical token yet.
          </p>
          <p className={body}>
            Prototype 2 keeps the same quest loop and fixes all of those except the token, which still needs a
            physical dock:
          </p>
          <ChoiceList>
            <Choice title="A real website.">
              It’s live at franky.teresafang.net, works on phones, tablets, and laptops, and can be added to the home
              screen like an app.
            </Choice>
            <Choice title="No accounts, just a family code.">
              Each family gets a random code like “mossy-otter-4821”. Franky never asks for names, emails, ages, or
              locations, a parent or guardian must consent before a code is made, and “Delete our family’s data”
              removes everything.
            </Choice>
            <Choice title="Two devices, in sync.">
              The grown-up can set up on their phone while the child uses a tablet or laptop. Data syncs through a
              locked-down Supabase database tied to the family code.
            </Choice>
            <Choice title="Only real tasks.">
              The board starts empty, the grown-up adds a first quest during setup, and finished quests move off the
              board.
            </Choice>
            <Choice title="A real-time timer.">
              Demo speed is gone, the timer keeps counting if the screen locks, and the placeholder friends are
              removed so testers don’t mistake them for real kids.
            </Choice>
            <Choice title="Help without leaving the quest.">
              “Ask my grown-up” lets a child say they’re stuck, have a question, finished, or need a break. The
              grown-up gets a banner and a chime, and can reply “I’m on my way.”
            </Choice>
            <Choice title="Grown-ups set the pace.">
              A daily quest-token limit (none, or 1 to 5) lets the Quest Board rest until tomorrow, and a quick sum
              keeps kids out of the grown-up view.
            </Choice>
            <Choice title="Results without copying.">
              Every focus attempt and its outcome is saved automatically under the family code, so the success
              metrics come straight from real use.
            </Choice>
          </ChoiceList>
        </CaseStudySection>

        <CaseStudySection
          id="franky-testing"
          heading="Testing Plan"
          images={[]}
          imageColumn
          onImageClick={setLightboxImage}
        >
          <p className={body}>
            I Can Fly isn’t meeting in person this winter, so the test is remote. I Can Fly will forward one email
            from me to families, with the Prototype 2 link and surveys for adults and kids. Each family (one adult and
            one child, about 30 to 45 minutes) fills in a short pre-test survey, sets up a family code with 1 to 3
            real tasks, plays through a quest on the real task, then fills in a post-test survey.
          </p>
          <p className={body}>
            My target is 3 to 5 families. Success means kids stay in Focus Mode until the timer ends, rate it 4 or
            higher for fun, and at least some start a second quest without being asked. The test should also settle
            open design questions: which session length grown-ups pick, whether “Ask my grown-up” helps or pulls kids
            out of focus, and whether the full world map is worth its complexity over a simple reward grid.
          </p>
          <p className={body}>
            Prototype 2 hasn’t been tested with families yet. Next come the surveys and the recruiting email, then the
            test itself, and one change based on what I learn. Later ideas include phone notifications for “Ask my
            grown-up,” a physical dock and tokens, real friends and shared quests, and an AI storyteller.
          </p>
          <div className="mt-1">
            <PrototypeLinks />
          </div>
        </CaseStudySection>
      </JournalismModalShell>

      {lightboxImage && <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />}
    </>
  )
}
