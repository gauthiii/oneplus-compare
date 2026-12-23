export type Taste = 'Flash' | 'Arrow' | 'Dark Knight' | 'Other DC' | 'Spider-Man' | 'Captain America' | 'Iron Man' | 'Ant-Man' | 'Avengers'
  | 'Superhero comedy' | 'Crime and horror' | 'Fantasy and sci-fi' | 'Satire' | 'Everyday life'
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
  /** Goodreads average and number of ratings */
  rating?: { score: number; count: number }
  /** What makes it adult, or how mild it is */
  content?: string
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

export const marvel = rankByFit([
  {
    isbn: '9781302964863', title: 'Captain America: The Winter Soldier', creators: 'Ed Brubaker, Steve Epting', format: 'Compact, 312 pages', price: 14.99,
    fit: 98, taste: 'Captain America', verdict: 'Buy', like: 'Captain America: The Winter Soldier',
    why: 'The spy thriller behind the best Captain America film. Steve hunts a Soviet assassin with a face he knows. It has more room for the mystery than the film did.',
  },
  {
    isbn: '9781302957292', title: 'Ultimate Spider-Man Vol. 1: Married With Children', creators: 'Jonathan Hickman, Marco Checchetto', format: 'Paperback, 168 pages', price: 19.99,
    fit: 97, taste: 'Spider-Man', verdict: 'Buy', like: 'A Spider-Man film we never got',
    why: 'Someone altered history so Peter never became Spider-Man. Now he’s in his thirties with a wife and two kids, and he gets the choice back. A fresh start that needs no homework.',
    note: 'First volume of a longer series.',
  },
  {
    isbn: '9781302965549', title: 'Civil War', creators: 'Mark Millar, Steve McNiven', format: 'Compact, 264 pages', price: 14.99,
    fit: 94, taste: 'Avengers', verdict: 'Buy', like: 'Captain America: Civil War',
    why: 'Iron Man and Captain America split every hero in Marvel, with Spider-Man caught in the middle. Far bigger than the film, and the choices cost more.',
  },
  {
    isbn: '9781302917333', title: 'Spider-Man: Life Story', creators: 'Chip Zdarsky, Mark Bagley', format: 'Paperback, 208 pages', price: 24.99,
    fit: 93, taste: 'Spider-Man', verdict: 'Buy', like: 'Peter’s whole life in one film',
    why: 'Peter gets his powers in 1962 and ages in real time, decade by decade. Complete in one book, and very moving by the end.',
  },
  {
    isbn: '9781302918903', title: 'Iron Man: Extremis', creators: 'Warren Ellis, Adi Granov', format: 'Marvel Select edition, 160 pages', price: 24.99,
    fit: 91, taste: 'Iron Man', verdict: 'Buy', like: 'Iron Man and Iron Man 3',
    why: 'Tony faces a man rebuilt by a bio-weapon and has to upgrade his own body to survive. The films borrowed its origin, its armour and Extremis itself.',
    note: 'A new compact edition is due in spring 2027.',
  },
  {
    isbn: '9780785134503', title: 'Spider-Man: Kraven’s Last Hunt', creators: 'J.M. DeMatteis, Mike Zeck', format: 'Paperback, 168 pages', price: 14.99,
    fit: 90, taste: 'Spider-Man', verdict: 'Buy', like: 'Spider-Man with The Dark Knight’s tone',
    why: 'Kraven buries Spider-Man alive and takes his place. A psychological thriller, and the darkest book on this tab.',
    note: 'Includes suicide.',
  },
  {
    isbn: '9781302956646', title: 'Iron Man: World’s Most Wanted', creators: 'Matt Fraction, Salvador Larroca', format: 'Epic Collection, issues 1–19', price: 44.99,
    fit: 89, taste: 'Iron Man', verdict: 'Buy', like: 'Iron Man 3, with Tony on the run',
    why: 'Tony becomes a fugitive and starts erasing his own mind to keep its secrets from Norman Osborn. The closest a comic gets to Downey’s Tony.',
    note: 'Expensive, but it’s 19 issues in one book.',
  },
  {
    isbn: '9780785156598', title: 'Infinity Gauntlet', creators: 'Jim Starlin, George Pérez, Ron Lim', format: 'Paperback, 256 pages', price: 24.99,
    fit: 86, taste: 'Avengers', verdict: 'Buy', like: 'Avengers: Infinity War and Endgame',
    why: 'Thanos gets all six gems and snaps away half of all life. It’s the source for both films, but stranger and more cosmic, with 1991 dialogue.',
  },
  {
    isbn: '9781302911324', title: 'The Astonishing Ant-Man: The Complete Collection', creators: 'Nick Spencer, Ramon Rosanas', format: 'Paperback, 472 pages', price: 34.99,
    fit: 85, taste: 'Ant-Man', verdict: 'Buy', like: 'The Ant-Man films',
    why: 'Scott Lang opens a security company in Miami, hires ex-villains and tries to be a good dad. Funnier than the films, and the best Ant-Man comic to own.',
    note: 'A 2018 printing, so new copies may be hard to find.',
  },
  {
    isbn: '9781302962005', title: 'Spider-Man: Blue', creators: 'Jeph Loeb, Tim Sale', format: 'Paperback, 168 pages', price: 19.99,
    fit: 83, taste: 'Spider-Man', verdict: 'Buy', like: 'The Amazing Spider-Man’s Gwen story',
    why: 'Peter looks back on falling in love with Gwen Stacy. A short, sad romance from the team behind The Long Halloween.',
  },
  {
    isbn: '9781302961817', title: 'Iron Man: Demon in a Bottle', creators: 'David Michelinie, Bob Layton', format: 'Paperback, 176 pages', price: 24.99,
    fit: 77, taste: 'Iron Man', verdict: 'Maybe', like: 'Tony’s spiral in Iron Man 2',
    why: 'The classic story of Tony’s drinking. It matters a lot to who he is, but the 1979 writing is slow by modern standards.',
  },
  {
    isbn: '9781302962036', title: 'Captain America: White', creators: 'Jeph Loeb, Tim Sale', format: 'Paperback, 160 pages', price: 19.99,
    fit: 75, taste: 'Captain America', verdict: 'Maybe', like: 'Captain America: The First Avenger',
    why: 'Steve remembers his wartime missions with Bucky. Lovely art and a good heart, but a simpler story than The Winter Soldier.',
  },
  {
    isbn: '9781302950651', title: 'Ant-Man: The Saga of Scott Lang', creators: 'Mark Waid, Leah Williams, Zeb Wells and others', format: 'Paperback, about 336 pages', price: 39.99,
    fit: 62, taste: 'Ant-Man', verdict: 'Maybe', like: 'Ant-Man and the Wasp',
    why: 'Several short Scott Lang adventures, some with the Wasp. Light fun, but uneven. Get The Astonishing Ant-Man first.',
  },
])

/** Ratings are Goodreads averages, checked on PRICES_CHECKED. */
export const comedy = rankByFit([
  {
    isbn: '9781401240455', title: 'Preacher Book One', creators: 'Garth Ennis, Steve Dillon', format: 'Paperback, 352 pages', price: 19.99,
    fit: 96, taste: 'Crime and horror', verdict: 'Buy', like: 'A brutal road movie with filthy jokes',
    why: 'A Texas preacher gains a voice nobody can disobey and sets out to find God, who has quit. He travels with his gun-toting ex and a hard-drinking Irish vampire. Very dark and very funny.',
    note: 'First of six books.',
    rating: { score: 4.37, count: 10962 }, content: 'Adults only: gore, sex, swearing and religious jokes.',
  },
  {
    isbn: '9781302932220', title: 'Hawkeye: The Saga of Barton and Bishop', creators: 'Matt Fraction, David Aja', format: 'Paperback, 552 pages', price: 44.99,
    fit: 95, taste: 'Superhero comedy', verdict: 'Buy', like: 'The Hawkeye series on Disney+',
    why: 'What Clint Barton does on his days off: feud with tracksuit gangsters, adopt a dog and get beaten up a lot, while Kate Bishop outshines him. An archer, a mystery and dry jokes.',
    note: 'The whole run in one book.',
    rating: { score: 4.48, count: 3676 }, content: 'Milder: some violence and bleeped swearing.',
  },
  {
    isbn: '9781302968939', title: 'The Superior Foes of Spider-Man', creators: 'Nick Spencer, Steve Lieber', format: 'Paperback, 376 pages', price: 24.99,
    fit: 94, taste: 'Superhero comedy', verdict: 'Buy', like: 'A heist film where everyone is useless',
    why: 'Boomerang leads a “Sinister Six” that has only five members, and he’s lying to all of them. Small-time villains bungle one big score. Spider-Man hardly appears, and you won’t miss him.',
    note: 'All 17 issues, reprinted in June 2026. The rating is for the earlier omnibus.',
    rating: { score: 4.33, count: 552 }, content: 'Milder: crime and crude jokes.',
  },
  {
    isbn: '9781607062936', title: 'Chew: The Omnivore Edition Vol. 1', creators: 'John Layman, Rob Guillory', format: 'Hardcover, 264 pages', price: 34.99,
    fit: 93, taste: 'Crime and horror', verdict: 'Buy', like: 'A Flash case of the week, but disgusting',
    why: 'Detective Tony Chu gets psychic visions from whatever he eats, including murder victims. Chicken is illegal and the food police run the country. A clever mystery with a sick sense of humour.',
    note: 'First of six hardcovers.',
    rating: { score: 4.23, count: 3622 }, content: 'Adults only: cannibalism, gore and swearing.',
  },
  {
    isbn: '9781524108595', title: 'The Boys Omnibus Vol. 1', creators: 'Garth Ennis, Darick Robertson', format: 'Paperback, about 350 pages', price: 29.99,
    fit: 92, taste: 'Superhero comedy', verdict: 'Buy', like: 'The Boys on Prime Video',
    why: 'Superheroes are spoiled, corrupt celebrities, and Billy Butcher’s crew keeps them in line. Nastier and cruder than the show, with a plot that goes its own way.',
    note: 'First of six books. It’s the only one here rated below 4, and some of its shock humour has aged badly.',
    rating: { score: 3.96, count: 9026 }, content: 'Adults only: extreme gore, sex and sexual violence.',
  },
  {
    isbn: '9781302964511', title: 'Deadpool: In Wade We Trust', creators: 'Brian Posehn, Gerry Duggan, Tony Moore', format: 'Paperback, 440 pages', price: 44.99,
    fit: 91, taste: 'Superhero comedy', verdict: 'Buy', like: 'The Deadpool films',
    why: 'Zombie US presidents rise from the grave and Deadpool is hired to put them down. It starts silly, then turns surprisingly sad when Wade’s past catches up with him.',
    note: 'The rating is for an earlier collection of the same run.',
    rating: { score: 4.09, count: 189 }, content: 'Adult humour, with heavy cartoon gore.',
  },
  {
    isbn: '9781534397729', title: 'I Hate Fairyland Compendium One', creators: 'Skottie Young', format: 'Paperback, 560 pages', price: 34.99,
    fit: 89, taste: 'Fantasy and sci-fi', verdict: 'Buy', like: 'Alice in Wonderland with an axe',
    why: 'Gertrude was pulled into a magical land at age six. Almost 30 years later she’s still stuck there, still looks six, and is murdering her way to the exit. Pure cartoon chaos.',
    note: 'Issues 1–20 in one book.',
    rating: { score: 4.19, count: 298 }, content: 'Adults only: constant cartoon gore, with silly made-up swearing.',
  },
  {
    isbn: '9781534370548', title: 'Saga Vol. 1 (New Edition)', creators: 'Brian K. Vaughan, Fiona Staples', format: '6×9 paperback, 160 pages', price: 9.99,
    fit: 88, taste: 'Fantasy and sci-fi', verdict: 'Buy', like: 'Guardians of the Galaxy for adults',
    why: 'Two soldiers from opposite sides of a galactic war fall in love, have a baby and run. More of an epic with great jokes than a straight comedy, and one of the most loved comics of this century.',
    note: 'A long series that is still unfinished. The rating is for the original edition.',
    rating: { score: 4.14, count: 374657 }, content: 'Adults only: nudity, sex, violence and swearing.',
  },
  {
    isbn: '9781506746876', title: 'The Goon: Bunch of Old Crap Vol. 1', creators: 'Eric Powell', format: 'Paperback, 496 pages', price: 34.99,
    fit: 86, taste: 'Crime and horror', verdict: 'Buy', like: 'A gangster film full of zombies',
    why: 'A huge mob enforcer and his foul-mouthed sidekick Franky protect their town from a zombie gang. Slapstick, monsters and lovely painted art, with real sadness underneath.',
    note: 'The rating is for the earlier printing.',
    rating: { score: 4.26, count: 299 }, content: 'Adult humour: violence, crude jokes and horror.',
  },
  {
    isbn: '9781779520401', title: 'Harley Quinn: The Eat. Bang! Kill. Tour', creators: 'Tee Franklin, Max Sarin', format: 'Paperback, 144 pages', price: 19.99,
    fit: 84, taste: 'Superhero comedy', verdict: 'Buy', like: 'The animated Harley Quinn series',
    why: 'Harley and Poison Ivy go on a wild road trip with Commissioner Gordon chasing them. It has the voice of the show and picks up right after season 2.',
    note: 'Watch the first two seasons first.',
    rating: { score: 4.2, count: 1375 }, content: 'Adult humour: swearing, innuendo and violence.',
  },
  {
    isbn: '9780785198390', title: 'Nextwave: Agents of H.A.T.E.', creators: 'Warren Ellis, Stuart Immonen', format: 'Paperback, about 300 pages', price: 34.99,
    fit: 82, taste: 'Superhero comedy', verdict: 'Maybe', like: 'The Avengers with no budget or manners',
    why: 'Five forgotten heroes find out that terrorists fund their own agency, so they steal its ship and blow things up. Fast, absurd and only 12 issues long.',
    note: 'A 2015 collection, so new copies may be hard to find.',
    rating: { score: 4.19, count: 1795 }, content: 'Milder: explosions and crude jokes.',
  },
  {
    isbn: '9781607069454', title: 'Rat Queens Vol. 1: Sass and Sorcery', creators: 'Kurtis J. Wiebe, Roc Upchurch', format: 'Paperback, 128 pages', price: 9.99,
    fit: 80, taste: 'Fantasy and sci-fi', verdict: 'Maybe', like: 'A rowdy Dungeons & Dragons night',
    why: 'Four hard-drinking women-for-hire kill monsters, start bar fights and find out that someone wants them dead. Cheap and a lot of fun.',
    note: 'The early volumes are the best ones.',
    rating: { score: 4.07, count: 46077 }, content: 'Adults only: gore, drugs, sex and swearing.',
  },
  {
    isbn: '9781620100004', title: 'Scott Pilgrim Vol. 1: Precious Little Life', creators: 'Bryan Lee O’Malley', format: 'Colour hardcover, 192 pages', price: 24.99,
    fit: 79, taste: 'Everyday life', verdict: 'Maybe', like: 'Scott Pilgrim vs. the World',
    why: 'A lazy bassist in Toronto must fight his new girlfriend’s seven evil exes, video-game style. Quick jokes, and it’s smarter about bad boyfriends than it first looks.',
    note: 'First of six books. The $14.99 black-and-white paperback is cheaper. The rating covers that edition.',
    rating: { score: 4.19, count: 223996 }, content: 'Milder: dating, drinking and cartoon fights.',
  },
  {
    isbn: '9781779514974', title: 'The Flintstones: The Deluxe Edition', creators: 'Mark Russell, Steve Pugh', format: 'Hardcover, 368 pages', price: 49.99,
    fit: 78, taste: 'Satire', verdict: 'Maybe', like: 'The Simpsons at its sharpest',
    why: 'Fred is a war veteran with doubts, and Bedrock is learning about consumerism, religion and marriage. It sounds like a joke, but it’s one of the smartest satires DC has published.',
    note: 'The complete series.',
    rating: { score: 4.28, count: 543 }, content: 'Milder: grown-up themes, with little gore.',
  },
  {
    isbn: '9781451666175', title: 'Hyperbole and a Half', creators: 'Allie Brosh', format: 'Paperback, 384 pages', price: 22.00,
    fit: 75, taste: 'Everyday life', verdict: 'Maybe', like: 'A very funny friend telling stories',
    why: 'True stories about bad dogs, childhood cake theft and avoiding adult life, in deliberately terrible drawings. The chapters on depression are famous for good reason.',
    note: 'Illustrated essays, not a regular comic.',
    rating: { score: 4.17, count: 219751 }, content: 'Swearing, and frank talk about depression.',
  },
  {
    isbn: '9781974709403', title: 'The Way of the Househusband Vol. 1', creators: 'Kousuke Oono', format: 'Manga, 160 pages', price: 12.99,
    fit: 74, taste: 'Everyday life', verdict: 'Maybe', like: 'John Wick doing the laundry',
    why: 'The most feared boss in the yakuza retires to cook, clean and hunt for supermarket deals. He treats every chore like a gang war. One joke, told brilliantly.',
    note: 'First of a long series, but each chapter stands alone.',
    rating: { score: 4.3, count: 32209 }, content: 'Milder: rated Teen Plus by its publisher.',
  },
  {
    isbn: '9781799501879', title: 'Who Killed Jimmy Olsen? The Deluxe Edition', creators: 'Matt Fraction, Steve Lieber', format: 'Hardcover, 376 pages', price: 49.99,
    fit: 70, taste: 'Superhero comedy', verdict: 'Maybe', like: 'DC at its silliest',
    why: 'Someone tries to kill Superman’s best friend, so Jimmy fakes his death and investigates. Told out of order in tiny, ridiculous chapters. Clever, but expensive.',
    note: 'The complete series. The rating is for the paperback.',
    rating: { score: 4.05, count: 1257 }, content: 'Milder: silly violence.',
  },
  {
    isbn: '9781684159598', title: 'Giant Days Library Edition Vol. 1', creators: 'John Allison, Lissa Treiman, Max Sarin', format: 'Hardcover, 256 pages', price: 29.99,
    fit: 66, taste: 'Everyday life', verdict: 'Maybe', like: 'A good university sitcom',
    why: 'Three very different friends survive their first year at Sheffield: flu, exams, bad romances and worse parties. Warm and very witty, but with no crime or capes.',
    note: 'First of seven books.',
    rating: { score: 4.28, count: 139 }, content: 'Milder: drinking, dating and some swearing.',
  },
])
