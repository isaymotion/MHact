/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Add an entry for every release, then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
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
