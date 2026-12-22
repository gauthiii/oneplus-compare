export type Taste = 'Flash' | 'Arrow' | 'Dark Knight' | 'Other DC'
export type Verdict = 'Buy' | 'Maybe' | 'Skip'

export interface Comic {
  isbn: string
  title: string
  creators: string
  format: string
  /** US list price in dollars */
  price: number
  /** How well it fits the owner's taste, out of 100 (an opinion, not a review average) */
  fit: number
  taste: Taste
  verdict: Verdict
  like: string
  why: string
  note?: string
}

export const PRICES_CHECKED = '22 December 2026'

/** Amazon product pages for books use the ISBN-10. */
export function amazonUrl(isbn13: string) {
  const core = isbn13.slice(3, 12)
  const sum = [...core].reduce((t, d, i) => t + Number(d) * (10 - i), 0)
  const check = (11 - (sum % 11)) % 11
  return `https://www.amazon.com/dp/${core}${check === 10 ? 'X' : check}`
}

export const coverUrl = (isbn13: string) => `https://images.penguinrandomhouse.com/cover/${isbn13}`

const rankByFit = (comics: Comic[]) => comics.sort((a, b) => b.fit - a.fit)

export const myList = rankByFit([
  {
    isbn: '9781799507697', title: 'The Flash: Rebirth', creators: 'Geoff Johns, Ethan Van Sciver, Francis Manapul', format: 'Compact, 352 pages', price: 9.99,
    fit: 96, taste: 'Flash', verdict: 'Buy', like: 'The Flash, seasons 1–3',
    why: 'Barry Allen returns and Reverse-Flash is waiting. The show took its story about the murder of Barry’s mother from here. A second story adds time-travelling cops.',
  },
  {
    isbn: '9781779527271', title: 'Batman: The Court of Owls Saga', creators: 'Scott Snyder, Greg Capullo', format: 'Compact, about 300 pages', price: 9.99,
    fit: 94, taste: 'Dark Knight', verdict: 'Buy', like: 'The Dark Knight trilogy',
    why: 'A secret society has run Gotham for generations, and Batman never knew. A tense detective thriller, and the easiest book here to start with.',
  },
  {
    isbn: '9781779527264', title: 'Batman: Hush', creators: 'Jeph Loeb, Jim Lee', format: 'Compact, 312 pages', price: 9.99,
    fit: 90, taste: 'Dark Knight', verdict: 'Buy', like: 'Arrow’s masked-villain mysteries',
    why: 'Someone who knows Bruce’s secrets is turning his enemies and allies against him. A season-long “who is behind the mask?” story with superb art.',
  },
  {
    isbn: '9781779516343', title: 'Batman: Earth One Complete Collection', creators: 'Geoff Johns, Gary Frank', format: 'Paperback, about 450 pages', price: 39.99,
    fit: 86, taste: 'Dark Knight', verdict: 'Buy', like: 'Batman Begins',
    why: 'A grounded Bruce who makes real mistakes while he learns the job. All three volumes in one book.',
    note: 'The most expensive on the list, so wait for a discount.',
  },
  {
    isbn: '9781799505259', title: 'Absolute Batman Vol. 1: The Zoo', creators: 'Scott Snyder, Nick Dragotta', format: 'Paperback, issues 1–6', price: 17.99,
    fit: 82, taste: 'Dark Knight', verdict: 'Buy', like: 'Arrow season 1’s anger, turned up',
    why: 'Bruce without the fortune: working class, enormous and furious. Gripping, but far wilder than Nolan’s Gotham.',
    note: 'First volume of a longer series.',
  },
  {
    isbn: '9781799502135', title: 'Superman/Batman', creators: 'Jeph Loeb, Ed McGuinness, Michael Turner', format: 'Compact, 304 pages', price: 9.99,
    fit: 72, taste: 'Other DC', verdict: 'Maybe', like: 'The big CW crossover episodes',
    why: 'President Lex Luthor turns the country on both heroes, then Supergirl arrives. Loud, fast fun, with little of the mystery or grit you like.',
  },
  {
    isbn: '9781401242992', title: 'Arrow Vol. 1', creators: 'Marc Guggenheim, Andrew Kreisberg, Mike Grell', format: 'Paperback, about 160 pages', price: 16.99,
    fit: 52, taste: 'Arrow', verdict: 'Skip', like: 'Extra scenes from Arrow season 1',
    why: 'Short stories that fill gaps between season 1 episodes. Fine as a collectible, but you won’t get the long arcs that made the show great.',
  },
  {
    isbn: '9781779527332', title: 'Wonder Woman: Earth One', creators: 'Grant Morrison, Yanick Paquette', format: 'Compact, 376 pages', price: 9.99,
    fit: 45, taste: 'Other DC', verdict: 'Skip', like: 'Nothing on your list',
    why: 'A beautiful book about Amazon society and ideas of power and submission. There’s no crime story, time travel or mystery to hook you.',
  },
])

export const suggestions = rankByFit([
  {
    isbn: '9781401233389', title: 'Flashpoint', creators: 'Geoff Johns, Andy Kubert', format: 'Paperback, 176 pages', price: 16.99,
    fit: 98, taste: 'Flash', verdict: 'Buy', like: 'The Flash season 3 opening',
    why: 'Barry wakes up in a broken timeline with no powers, and Reverse-Flash is at the centre of it. The closest match to everything you described.',
    note: 'Read it right after The Flash: Rebirth.',
  },
  {
    isbn: '9781799508007', title: 'Green Arrow by Lemire & Sorrentino', creators: 'Jeff Lemire, Andrea Sorrentino', format: 'Deluxe hardcover, 480 pages', price: 49.99,
    fit: 95, taste: 'Arrow', verdict: 'Buy', like: 'Arrow at its season 2 peak',
    why: 'Oliver loses everything, then learns the island was no accident. Dark conspiracy, rival archers and striking page layouts.',
  },
  {
    isbn: '9781799508083', title: 'Green Arrow: Year One', creators: 'Andy Diggle, Jock', format: 'Compact, 152 pages', price: 9.99,
    fit: 93, taste: 'Arrow', verdict: 'Buy', like: 'Arrow’s island flashbacks',
    why: 'The spoiled playboy, the island and the first bow, told as a lean survival thriller. The show named John Diggle after its writer.',
  },
  {
    isbn: '9781799502883', title: 'Batman: The Long Halloween', creators: 'Jeph Loeb, Tim Sale', format: 'Compact, 376 pages', price: 9.99,
    fit: 92, taste: 'Dark Knight', verdict: 'Buy', like: 'The Dark Knight',
    why: 'A killer strikes on every holiday while Batman, Gordon and Harvey Dent take on the mob. A direct influence on Nolan’s films.',
  },
  {
    isbn: '9781401207526', title: 'Batman: Year One', creators: 'Frank Miller, David Mazzucchelli', format: 'Paperback, 144 pages', price: 14.99,
    fit: 89, taste: 'Dark Knight', verdict: 'Buy', like: 'Batman Begins',
    why: 'Bruce’s first year in the cape and Gordon’s first year in a corrupt police force. Short, grounded and still the best origin story.',
  },
  {
    isbn: '9781401231453', title: 'Batman: Under the Red Hood', creators: 'Judd Winick, Doug Mahnke', format: 'Paperback, 384 pages', price: 29.99,
    fit: 87, taste: 'Dark Knight', verdict: 'Buy', like: 'Oliver against Slade in Arrow season 2',
    why: 'A ruthless new vigilante knows exactly how Batman fights. The feud is personal, and so is the question of why Batman won’t kill.',
  },
  {
    isbn: '9781401276447', title: 'Batman/The Flash: The Button', creators: 'Tom King, Joshua Williamson', format: 'Deluxe hardcover, about 104 pages', price: 19.99,
    fit: 84, taste: 'Flash', verdict: 'Maybe', like: 'A Flash and Batman crossover episode',
    why: 'Two detectives chase Reverse-Flash through time. Great follow-up to Flashpoint, but it’s short and leads into other books.',
    note: 'Read Flashpoint first.',
  },
  {
    isbn: '9781401263119', title: 'The Dark Knight Returns', creators: 'Frank Miller', format: 'Paperback, 224 pages', price: 19.99,
    fit: 81, taste: 'Dark Knight', verdict: 'Maybe', like: 'The Dark Knight Rises',
    why: 'An older, retired Bruce puts the suit back on. Hugely influential, though the dense 1986 style takes some patience.',
  },
])
