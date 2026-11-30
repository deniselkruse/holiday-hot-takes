// ─────────────────────────────────────────────────────────────
//  OUR CHRISTMAS MOVIE LOG — the data file
//  To add a movie: copy a line, paste it under the right season,
//  change the details, and commit. That's it!
//
//  t      = movie title
//  svc    = where you watched it (Netflix, Prime, Hulu, ...)
//  yr     = year the movie came out ("" if you don't know)
//  season = the Christmas you watched it
//  r      = ratings out of 5 Santas, by person (null = watched, no score yet)
//  note   = optional comment
//  img    = optional link to a poster picture (shows on the ticket)
// ─────────────────────────────────────────────────────────────

// Who's who. Rename here and it changes everywhere.
window.PEOPLE = {
  lisa:    "Lisa",
  denise:  "Denise",
  famlisa: "Family Lisa",   // when Lisa watches with her family
};

window.MOVIES = [
  // ── 2026 ──
  { t: "A Dog's Perfect Christmas", svc: "Netflix", yr: 2026, season: 2026, r: { denise: 4 } },
  { t: "Christmas on the Alpaca Farm", svc: "Netflix", yr: 2024, season: 2026, r: { famlisa: 3.5 } },
  { t: "All for Christmas", svc: "Netflix", yr: 2026, season: 2026, r: {} },
  { t: "The Trouble with Mistletoe", svc: "Netflix", yr: 2017, season: 2026, r: {} },

  // ── 2025 ──
  { t: "Something from Tiffany's", svc: "Prime", yr: 2022, season: 2025, r: { famlisa: 5 } },
  { t: "Just Like a Christmas Movie", svc: "Netflix", yr: 2024, season: 2025, r: { famlisa: 4.5 } },
  { t: "Champagne Problems", svc: "Netflix", yr: 2025, season: 2025, r: { famlisa: 4.6 } },
  { t: "A Merry Little Ex-Mas", svc: "Netflix", yr: 2025, season: 2025, r: { famlisa: 4, denise: 3 } },
  { t: "Hot Frosty", svc: "Netflix", yr: 2024, season: 2025, r: { famlisa: 4.9 } },
  { t: "Sprinkle of Christmas", svc: "Netflix", yr: 2025, season: 2025, r: { famlisa: 2.5, denise: 1 }, note: "Dialogue sounds like AI" },
  { t: "Last Christmas", svc: "Netflix", yr: 2019, season: 2025, r: { denise: 5 } },
  { t: "Jingle Bell Heist", svc: "Netflix", yr: 2025, season: 2025, r: { denise: 3 } },
  { t: "The Merchants of Joy", svc: "Prime", yr: 2025, season: 2025, r: {}, note: "Oh I think it's a documentary 💀💀💀💀💀" },
  { t: "Oh. What. Fun.", svc: "Prime", yr: 2025, season: 2025, r: { denise: 5 } },
  { t: "The Snow Sister", svc: "Netflix", yr: 2024, season: 2025, r: { denise: 3.5 }, note: "TW: Sad (but heartwarming?)" },
  { t: "My Secret Santa", svc: "Netflix", yr: 2025, season: 2025, r: { denise: null } },

  // ── 2024 ──
  { t: "Holiday Rush", svc: "Netflix", yr: 2019, season: 2024, r: {} },
  { t: "Nutcrackers", svc: "Hulu", yr: 2024, season: 2024, r: { denise: 2 } },
  { t: "Dr. Seuss' The Grinch", svc: "Peacock", yr: 2018, season: 2024, r: { famlisa: 10 } },
  { t: "The Knight Before Christmas", svc: "Netflix", yr: "", season: 2024, r: { lisa: 3 } },
  { t: "Our Little Secret", svc: "Netflix", yr: 2024, season: 2024, r: { denise: 3, famlisa: 5 } },
  { t: "My Dad's Christmas Date", svc: "Netflix", yr: 2020, season: 2024, r: { denise: 2 } },
  { t: "The Merry Gentleman", svc: "Netflix", yr: 2024, season: 2024, r: { denise: 3 } },
  { t: "The Holiday Calendar", svc: "Netflix", yr: 2018, season: 2024, r: {} },
  { t: "Hot Frosty", svc: "Netflix", yr: 2024, season: 2024, r: { lisa: 3, denise: 1 } },
  { t: "Christmas Island", svc: "Netflix", yr: 2023, season: 2024, r: { lisa: 0.5 } },
  { t: "Meet Me Next Christmas", svc: "Netflix", yr: 2024, season: 2024, r: { denise: 1, lisa: 1.5 } },
  { t: "Haul Out the Holly: Lit Up", svc: "Netflix", yr: 2023, season: 2024, r: { denise: 1, lisa: 0 }, note: "Lisa: worst movie ever" },
  { t: "A Paris Christmas Waltz", svc: "Netflix", yr: 2023, season: 2024, r: { denise: 1, lisa: 0 }, note: "Lisa: hated it" },
  { t: "A Merry Scottish Christmas", svc: "Netflix", yr: 2023, season: 2024, r: { denise: 2, lisa: 1 } },
  { t: "Christmas in Notting Hill", svc: "Netflix", yr: 2023, season: 2024, r: { denise: 2 } },

  // ── 2023 ──
  { t: "Haul Out the Holly", svc: "Hallmark Channel", yr: 2022, season: 2023, r: { denise: 1 } },
  { t: "Sister Swap: A Hometown Holiday", svc: "Hallmark Channel", yr: 2021, season: 2023, r: { denise: 2 } },
  { t: "Merry Ex-Mas", svc: "Prime", yr: 2022, season: 2023, r: {} },
  { t: "Holiday in the Vineyards", svc: "Netflix", yr: 2023, season: 2023, r: { lisa: 1.5 } },
  { t: "The Princess Switch", svc: "Netflix", yr: 2018, season: 2023, r: { lisa: 5 } },
  { t: "The Princess Switch: Switched Again", svc: "Netflix", yr: 2020, season: 2023, r: { lisa: 3 } },
  { t: "The Princess Switch 3: Romancing the Star", svc: "Netflix", yr: 2021, season: 2023, r: { lisa: 4 } },
  { t: "Sappy Holidays", svc: "Prime", yr: 2022, season: 2023, r: { lisa: 0.5 } },
  { t: "A Perfect Christmas Pairing", svc: "Prime", yr: 2023, season: 2023, r: { lisa: 0 }, note: "So boring. Didn't finish. No Santas ❌" },
  { t: "Best Christmas Ever", svc: "Netflix", yr: 2023, season: 2023, r: { lisa: 4 } },
  { t: "Christmas with You", svc: "Netflix", yr: 2022, season: 2023, r: { lisa: 5 } },
  { t: "I Believe in Santa", svc: "Netflix", yr: 2022, season: 2023, r: { lisa: 0 } },
  { t: "A Christmas Inheritance", svc: "Netflix", yr: 2017, season: 2023, r: { lisa: 5 } },

  // ── 2022 ──  (the notes had two "2022" lists; both are here)
  { t: "Falling for Christmas", svc: "Netflix", yr: "", season: 2022, r: { lisa: 2 } },
  { t: "A Christmas Movie Christmas", svc: "Hulu", yr: "", season: 2022, r: { lisa: 3 } },
  { t: "Christmas Crush", svc: "Hulu", yr: "", season: 2022, r: { lisa: 1 } },
  { t: "A Christmas Switch", svc: "Hulu", yr: "", season: 2022, r: { lisa: 2.5 } },
  { t: "Christmas on Repeat", svc: "Hulu", yr: "", season: 2022, r: { lisa: 2.5 } },
  { t: "Holly's Holiday", svc: "Hulu", yr: "", season: 2022, r: { lisa: 4 } },
  { t: "The Noel Diary", svc: "Netflix", yr: "", season: 2022, r: {} },
  { t: "My Favorite Christmas Melody", svc: "Hulu", yr: "", season: 2022, r: {} },
  { t: "Ghosts of Christmas Past", svc: "Hulu", yr: "", season: 2022, r: {} },
  { t: "The Holiday Fixup", svc: "Hulu", yr: "", season: 2022, r: {} },
  { t: "Naughty & Nice", svc: "Hulu", yr: "", season: 2022, r: {} },
  { t: "Christmas on the Farm", svc: "Hulu", yr: 2021, season: 2022, r: { denise: 3 } },
  { t: "Funny Thing About Love", svc: "Hulu", yr: 2021, season: 2022, r: { denise: 1 } },
  { t: "A Very Kitty Cocktail Party", svc: "Hulu", yr: 2019, season: 2022, r: { denise: 5 } },
  { t: "Christmas at the Golden Dragon", svc: "Hallmark/Peacock", yr: "", season: 2022, r: { denise: 2 } },
  { t: "Spirited", svc: "Apple TV", yr: 2022, season: 2022, r: { denise: 4 } },
  { t: "Hollywood Christmas", svc: "HBO", yr: 2022, season: 2022, r: { denise: 4 } },
  { t: "I Believe in Santa", svc: "Netflix", yr: 2022, season: 2022, r: { denise: 1 } },

  // ── 2021 ──
  { t: "Love Hard", svc: "Netflix", yr: 2021, season: 2021, r: { denise: 4 } },
  { t: "Father Christmas Is Back", svc: "Netflix", yr: "", season: 2021, r: { denise: 2 } },
  { t: "The Christmas Contract", svc: "Lifetime", yr: 2018, season: 2021, r: { denise: 3 } },
  { t: "12 Dates of Christmas", svc: "Netflix", yr: "", season: 2021, r: { denise: 3 } },
  { t: "Dear Christmas", svc: "Netflix", yr: 2020, season: 2021, r: { denise: 1 } },
  { t: "Rock N' Roll Christmas", svc: "Netflix", yr: 2019, season: 2021, r: { denise: 3 } },
  { t: "Christmas With a Prince", svc: "Netflix", yr: "", season: 2021, r: { denise: 3 } },
  { t: "A Boy Called Christmas", svc: "", yr: "", season: 2021, r: {} },
];
