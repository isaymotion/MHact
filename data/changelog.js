/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Add an entry for every release, then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '37.1.0',
    date: '2026-12-24',
    title: 'How to Use, with a guided tour',
    items: [
      { type: 'feature', text: 'New How to Use page in the menu: short guides to each part of the app. Tap Show me on a topic and the app points to the real buttons, one step at a time. New users are offered a short tour the first time they open the app.', href: '#/how-to-use' }
    ]
  },
  {
    version: '37.0.1',
    date: '2026-12-24',
    title: 'Small display fixes',
    items: [
      { type: 'correction', text: 'OSCE stations, the mock circuit, legal cases, Act pathways and SDoMH cases now open at the top of the page.', href: '#/osce' },
      { type: 'correction', text: 'Tables no longer split words in half on phones (Act reference map, Social screen).', href: '#/ref' },
      { type: 'correction', text: 'OSCE station 5: two suggested actions that repeated each other are now one.', href: '#/osce' },
      { type: 'correction', text: 'Faculty tools: the learner review now says where to find Export backup.', href: '#/faculty' }
    ]
  },
  {
    version: '37.0.0',
    date: '2026-12-24',
    title: 'Exam mode, confidence rating, OSCE scores that save',
    summary: 'You can now sit a timed paper, say how sure you are before you see an answer, and follow your OSCE scores over time.',
    items: [
      { type: 'feature', text: 'Exam mode: a timed paper of 10, 20 or 40 questions with no feedback until you finish. The results show your score by section, weakest first, with practice for the sections you missed. Your last 20 exams are kept.', href: '#/exam' },
      { type: 'feature', text: 'How sure are you? The Quiz, Five-minute mix, Wrong answers and Exam mode now ask before showing the answer. Questions you got wrong while sure go to the top of Wrong answers. A right answer that was a guess does not count as known yet. You can turn this off under Practice settings on Home.', href: '#/quiz' },
      { type: 'feature', text: 'OSCE stations: your score saves once every criterion is rated, and you can start a new attempt. Scores and trend shows each station over time and the criteria to work on. Ratings you saved before are kept as your first attempt, and fully rated circuit stations are included.', href: '#/osce' },
      { type: 'update', text: 'The OSCE station timer now stops when you reveal the feedback.' }
    ]
  },
  {
    version: '36.0.0',
    date: '2026-12-23',
    title: 'Five-minute mix, reasons for every option, Which section?',
    summary: 'Home now starts with a short daily mix, the Quiz explains every option, and look-alike sections of the Act have their own drill.',
    items: [
      { type: 'feature', text: 'Five-minute mix: ten items a day from the flashcards you are due for, the questions you missed, and questions you have not tried. Stop any time and continue later the same day.', href: '#/daily' },
      { type: 'feature', text: 'Quiz: after you answer, every option now shows why it is right or wrong, with the section to check. The same reasons appear in Wrong answers.', href: '#/quiz' },
      { type: 'feature', text: 'Which section? has 60 short situations in ten groups of look-alike provisions, such as legal representative and supporter, or Sec. 24 and Sec. 34. The Compare view puts each group side by side.', href: '#/which' },
      { type: 'update', text: 'Home: the mix is now the main card. The legal cases moved to a tile under Learn and apply.' }
    ]
  },
  {
    version: '35.2.0',
    date: '2026-12-23',
    title: 'Spaced review, practice by section, Mastery map',
    summary: 'Flashcards now come back on a schedule, every section of the Act links to its own practice, and a new map shows which sections you know.',
    items: [
      { type: 'feature', text: 'Flashcards: a card you mark Got it comes back after 1 day, then 3, 7 and 21 days. A missed card stays in today\u2019s review. A new Due today deck opens first when cards are due, and Home shows the count.', href: '#/cards' },
      { type: 'feature', text: 'The Act: each section now has Practice this section, with its flashcards, quiz questions, and the cases, pathways and OSCE stations that use it.', href: '#/law' },
      { type: 'feature', text: 'New Mastery map: each section with practice items is marked Strong, Shaky or Untouched from your own answers. Tap one to drill it, or drill all shaky sections at once.', href: '#/mastery' },
      { type: 'update', text: 'The Quiz and Flashcards can be opened on one section or a chosen set of sections.' },
      { type: 'content', text: 'Flashcards for Secs. 5(t), 6, 15, 23, 24, 25, 27, 31, 35, 36, 37 and 43 were rewritten from the text of the Act so each one tests a fact. Five repeated cards were merged. Cards you had marked known are kept and are due for a first check today.' }
    ]
  },
  {
    version: '35.1.0',
    date: '2026-12-23',
    title: 'Current national framework cited',
    items: [
      { type: 'content', text: 'Wherever the DOH National Mental Health Strategic Plan 2019–2023 is cited (OSCE stations, facilitator sheets, About), the app now names its successor: the Philippine Council for Mental Health Strategic Framework 2024–2028, launched 12 October 2023, with a link.' },
      { type: 'content', text: 'New glossary entry for the 2024–2028 Strategic Framework.', href: '#/glossary' },
      { type: 'content', text: 'The typhoon station, the housing station and printed facilitator sheets now name the 2024–2028 Framework too.', href: '#/osce' }
    ]
  },
  {
    version: '35.0.0',
    date: '2026-12-23',
    title: 'Same look as the other apps',
    summary: 'The app now uses the same design as the Stahl, Kaplan and DSM-5-TR apps. Your progress is kept.',
    items: [
      { type: 'feature', text: 'Same top bar on every screen size: menu, back and forward, search, and the Aa Display button.' },
      { type: 'feature', text: 'Aa now also offers colour themes, along with text size and Match device, Light or Dark.' },
      { type: 'feature', text: 'On tablets and computers, the sidebar button hides the menu, then goes to full screen. Press Esc to come back.' },
      { type: 'feature', text: 'Search shows the best matches as you type and has a full results page with filters.' },
      { type: 'feature', text: 'Back up your data moved to the bottom of every page, with Undo last import. Older backup files still work.' },
      { type: 'feature', text: 'New About page with sources, settings and a Tagalog option for the menus and buttons (draft translation).', href: '#/about' },
      { type: 'update', text: 'Back and forward remember where you were on the page. Alt+Left and Alt+Right also work.' },
      { type: 'update', text: 'Home shows your progress in the Act pathways and links straight to Forms.' }
    ]
  },
  {
    version: '34.0.0',
    date: '2026-12-15',
    title: 'Easier navigation',
    items: [
      { type: 'feature', text: 'A slimmer top bar on phones: menu, back, forward, search and the Aa display button.' },
      { type: 'feature', text: 'Tap the search icon for a full-screen search of the Act, IRR, cases and terms. Press / to search from a keyboard.' },
      { type: 'feature', text: 'A bottom tab bar (Home, Learn, Practice, Tools, More).' },
      { type: 'feature', text: 'A new Home with a Run a case card, your review counts and quick tiles for each part of the app.' }
    ]
  }
];
