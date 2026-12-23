import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { ArrowUpRight, Star } from 'lucide-react'
import clsx from 'clsx'
import { amazonUrl, comedy, coverUrl, marvel, myList, PRICES_CHECKED, suggestions, type Comic, type Taste, type Verdict } from './data'

type Tab = 'list' | 'suggestions' | 'marvel' | 'comedy'
type Sort = 'fit' | 'rating' | 'price'
const TABS: { key: Tab; label: string; items: Comic[]; intro: string }[] = [
  { key: 'list', label: 'My list', items: myList, intro: 'Everything you picked.' },
  { key: 'suggestions', label: 'Suggestions', items: suggestions, intro: 'Not on your list yet, but they suit your taste.' },
  { key: 'marvel', label: 'Marvel', items: marvel, intro: 'The stories behind the MCU, and some that beat it.' },
  { key: 'comedy', label: 'Adult comedy', items: comedy, intro: 'Funny books for grown-ups, nearly all rated above 4 out of 5 on Goodreads.' },
]
const TASTES: (Taste | 'All')[] = ['All', 'Flash', 'Arrow', 'Dark Knight', 'Other DC', 'Spider-Man', 'Captain America', 'Iron Man', 'Ant-Man', 'Avengers', 'Superhero comedy', 'Crime and horror', 'Fantasy and sci-fi', 'Satire', 'Everyday life']

const TASTE_COLOR: Record<Taste, string> = {
  Flash: 'bg-flash', Arrow: 'bg-arrow', 'Dark Knight': 'bg-knight', 'Other DC': 'bg-ink',
  'Spider-Man': 'bg-flash', 'Captain America': 'bg-knight', 'Iron Man': 'bg-bolt', 'Ant-Man': 'bg-arrow', Avengers: 'bg-ink',
  'Superhero comedy': 'bg-flash', 'Crime and horror': 'bg-ink', 'Fantasy and sci-fi': 'bg-knight', Satire: 'bg-bolt', 'Everyday life': 'bg-arrow',
}
const VERDICT_STYLE: Record<Verdict, string> = { Buy: 'bg-bolt text-ink', Maybe: 'bg-white text-ink', Skip: 'bg-ink text-white' }

const usd = (n: number) => `$${n.toFixed(2)}`
const tabFromHash = (): Tab => TABS.find((t) => `#${t.key}` === window.location.hash)?.key ?? 'list'

export function ComicsPage() {
  const [tab, setTab] = useState<Tab>(tabFromHash)
  const [taste, setTaste] = useState<Taste | 'All'>('All')
  const [sort, setSort] = useState<Sort>('fit')

  useEffect(() => {
    const onHash = () => { setTab(tabFromHash()); setTaste('All'); setSort('fit') }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const { items, intro } = TABS.find((t) => t.key === tab)!
  const ranked = items.map((comic, i) => ({ comic, rank: i + 1 }))
  const shown = ranked
    .filter(({ comic }) => taste === 'All' || comic.taste === taste)
    .sort((a, b) => {
      if (sort === 'price') return a.comic.price - b.comic.price || a.rank - b.rank
      if (sort === 'rating') return (b.comic.rating?.score ?? 0) - (a.comic.rating?.score ?? 0) || a.rank - b.rank
      return a.rank - b.rank
    })
  const buys = items.filter((c) => c.verdict === 'Buy')

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen pb-20">
        <header className="relative overflow-hidden border-b-4 border-ink bg-bolt">
          <div className="halftone absolute inset-0" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr] md:py-14">
            <div>
              <h1 className="font-comic text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
                My comics, <span className="text-flash">ranked.</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg font-medium text-ink/80">
                Sorted for a fan of The Flash seasons 1–3, Arrow seasons 1–5, the Dark Knight trilogy and the MCU.
              </p>
            </div>
            <div className="flex justify-center pb-4 pt-2" aria-hidden>
              {items.slice(0, 3).map((c, i) => (
                <motion.img
                  key={c.isbn}
                  src={coverUrl(c.isbn)}
                  alt=""
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: i === 0 ? 0 : 14, rotate: [-6, 2, 9][i] }}
                  transition={{ type: 'spring', stiffness: 150, damping: 17, delay: i * 0.08 }}
                  style={{ zIndex: 3 - i }}
                  className="-mx-3 aspect-[2/3] w-28 border-[3px] border-ink bg-white object-cover shadow-[6px_6px_0_#0f0f10] sm:w-40"
                />
              ))}
            </div>
          </div>
        </header>

        <div className="sticky top-0 z-30 border-b-2 border-ink bg-paper">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <nav className="flex flex-wrap gap-2" aria-label="Comic lists">
              {TABS.map((t) => (
                <a
                  key={t.key}
                  href={`#${t.key}`}
                  aria-current={tab === t.key ? 'page' : undefined}
                  className={clsx('border-2 border-ink px-2.5 py-2 sm:px-4 text-sm font-bold transition-colors', tab === t.key ? 'bg-flash text-white' : 'bg-white hover:bg-bolt')}
                >
                  {t.label} ({t.items.length})
                </a>
              ))}
            </nav>
            <div className="flex gap-2">
              <Select label="Show" value={taste} onChange={(v) => setTaste(v as Taste | 'All')} options={TASTES.filter((t) => t === 'All' || items.some((c) => c.taste === t)).map((t) => [t, t])} />
              <Select label="Sort" value={sort} onChange={(v) => setSort(v as Sort)} options={[['fit', 'Best fit'], ...(items.some((c) => c.rating) ? [['rating', 'Highest rated']] : []), ['price', 'Lowest price']]} />
            </div>
          </div>
        </div>

        <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
          <p className="mb-5 text-ink/70">
            {intro} The {buys.length} marked Buy come to <b className="text-ink">{usd(buys.reduce((t, c) => t + c.price, 0))}</b> at list price.
          </p>
          <ol className="grid gap-5 lg:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map(({ comic, rank }) => (
                <ComicCard key={comic.isbn} comic={comic} rank={rank} />
              ))}
            </AnimatePresence>
          </ol>
          <footer className="mt-12 max-w-3xl border-t-2 border-ink pt-5 text-sm leading-relaxed text-ink/65">
            Prices are US list prices, checked {PRICES_CHECKED}. Amazon’s price changes often and may be lower. Fit scores are a personal-taste
            opinion, not customer ratings. Goodreads averages were checked the same day. Compact editions have smaller pages and smaller lettering. Covers are from Penguin Random House.
          </footer>
        </main>
      </div>
    </MotionConfig>
  )
}

function ComicCard({ comic: c, rank }: { comic: Comic; rank: number }) {
  const top = rank === 1
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className={clsx('flex gap-4 border-[3px] border-ink bg-white p-4 shadow-[5px_5px_0_#0f0f10] sm:gap-5 sm:p-5', top && 'lg:col-span-2')}
    >
      <div className={clsx('shrink-0', top ? 'w-28 sm:w-52' : 'w-24 sm:w-36')}>
        <img src={coverUrl(c.isbn)} alt={`Cover of ${c.title}`} loading="lazy" className="aspect-[2/3] w-full border-2 border-ink bg-paper object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <span className={clsx('font-comic leading-none text-flash', top ? 'text-5xl sm:text-7xl' : 'text-4xl')} aria-label={`Rank ${rank}`}>{rank}</span>
          <span className={clsx('border-2 border-ink px-2.5 py-0.5 text-sm font-bold', VERDICT_STYLE[c.verdict])}>{c.verdict}</span>
        </div>
        <h2 className={clsx('mt-2 font-extrabold leading-tight tracking-tight', top ? 'text-2xl sm:text-4xl' : 'text-xl')}>{c.title}</h2>
        <p className="mt-1 text-sm text-ink/60">{c.creators}. {c.format}.</p>
        {c.rating && (
          <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm">
            <Star className="size-4 fill-bolt" aria-hidden />
            <b>{c.rating.score.toFixed(2)} out of 5</b>
            <span className="text-ink/60">from {c.rating.count.toLocaleString('en-US')} Goodreads ratings</span>
          </p>
        )}
        <p className={clsx('mt-3 max-w-prose leading-snug', top && 'sm:text-lg')}>{c.why}</p>
        {c.note && <p className="mt-2 text-sm font-semibold text-flash">{c.note}</p>}
        {c.content && <p className="mt-2 text-sm"><span className="text-ink/60">Content:</span> {c.content}</p>}
        <p className="mt-3 text-sm"><span className="text-ink/60">Closest to:</span> <b>{c.like}</b></p>
        <div className="mt-3 flex items-center gap-3 text-sm font-bold">
          <div className="h-3 flex-1 border-2 border-ink bg-paper"><div className={clsx('h-full', TASTE_COLOR[c.taste])} style={{ width: `${c.fit}%` }} /></div>
          {c.fit}% fit
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <span className="text-2xl font-extrabold tabular-nums">{usd(c.price)}</span>
          <a href={amazonUrl(c.isbn)} target="_blank" rel="noreferrer" aria-label={`${c.title} on Amazon`} className="flex items-center gap-1 border-2 border-ink bg-bolt px-3.5 py-2 text-sm font-bold transition-colors hover:bg-ink hover:text-white">
            View on Amazon <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </motion.li>
  )
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[][] }) {
  return (
    <label className="flex items-center gap-1.5 border-2 border-ink bg-white px-2.5 py-2 text-sm">
      <span className="text-ink/60">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="bg-transparent font-bold outline-none">
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  )
}
