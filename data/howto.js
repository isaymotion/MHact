/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'mhTrainer:',   // the app's settings prefix; progress itself is in the separate key mhTrainer, which no tour changes
  quick: ['around', 'daily', 'law', 'cases', 'tools', 'display', 'backup'],
  topics: [
    {
      id: 'daily', title: 'Study a little every day', summary: 'Five-minute mix, flashcards, wrong answers',
      body: [
        'Tap **Start the mix** on Home. You get ten items: cards that are due, questions you missed, and new ones. You can stop and come back the same day.',
        '**Flashcards**: tap **Reveal answer**, then **Got it** or **Missed answer**. Cards you mark Got it come back after 1 day, then 3, 7 and 21 days.',
        '**Wrong answers** collects the questions you missed.'
      ],
      tour: [
        { quick: true, home: true, target: 'main .cont__go', title: 'Five minutes a day', text: 'Ten items chosen for you: cards that are due, questions you missed, and a few new ones.' },
        { at: '#/cards', target: '#fc', title: 'Flashcards', text: 'Read the card and answer in your head first.' },
        { at: '#/cards', target: '#flip', title: 'Check your answer', text: 'The answer opens on the card.', act: 'Tap Reveal answer.', try: true },
        { at: '#/cards', target: ['#known', '#fc'], title: 'Got it, or missed it?', text: 'Got it brings the card back later. Missed answer keeps it in today’s review.' }
      ]
    },
    {
      id: 'law', title: 'Look up the Act', summary: 'Full text, IRR and look-alike sections',
      body: [
        'Tap **Learn** for the full text of RA 11036. Search by word or section number, then tap a section to open it.',
        '**IRR (Rules)** and **Glossary** are in the menu under Learn. Underlined section numbers anywhere in the app take you to the text.',
        '**Which section?** helps with parts of the Act that are easy to mix up. Use **Drill** to practice or **Compare** to see them side by side.',
        { note: 'This is a study reference, not legal advice. The signed Act is the controlling source.' }
      ],
      tour: [
        { quick: true, at: '#/law', target: '#act-search', title: 'Search the Act', text: 'Type a word or a section number. The full text of RA 11036 is on this page.' },
        { at: '#/law', target: '#act-section-1 summary', title: 'Open a section', text: 'Tap a section to read it. A link inside takes you to the matching rule in the IRR.' },
        { at: '#/which', target: '#wh-mix', title: 'Which section?', text: 'Read a situation and pick the section that fits. Good for provisions that look alike.' }
      ]
    },
    {
      id: 'cases', title: 'Practice with cases and OSCEs', summary: 'Decide first, then see the legal basis',
      body: [
        { list: ['**Cases**: made-up patients in the ER, the health center and the community.', '**Mental Health Act Pathways**: choose what you would do next, then read the feedback and the section behind it.', '**OSCE stations**: 12 on the Mental Health Act and 7 on social determinants, with a timer.', '**SDoMH Case Library**: eight teaching cases on the social causes of illness.'] },
        'You can go back and try a case again.'
      ],
      tour: [
        { quick: true, at: '#/mhaPathways', target: 'main .btn', title: 'Decide what to do next', text: 'Start a pathway, make each decision, and see the section of the Act behind it.' },
        { at: '#/osce', target: '#circuit-open', title: 'Practice for OSCEs', text: 'Set up a circuit of stations here, or scroll down to open one station at a time.' }
      ]
    },
    {
      id: 'exam', title: 'Test yourself', summary: 'Quiz, timed exam, mastery map',
      body: [
        '**Quiz** lets you pick a topic. **Exam mode** is timed and shows no answers until the end, then gives a breakdown by section.',
        '**Mastery map** shows which sections of the Act are strong, shaky or untouched. Tap a section to practice it.'
      ],
      tour: [
        { at: '#/exam', target: '#ex-n', title: 'Set up a timed exam', text: 'Choose what to include, how many questions and the time for each, then start below.' },
        { at: '#/mastery', target: 'main .mm', title: 'See what needs work', text: 'Each box is a section of the Act, marked from your own answers. Tap one to practice it.' }
      ]
    },
    {
      id: 'tools', title: 'Use the quick tools', summary: 'IRB dates, checklists, pocket cards',
      body: [
        { list: ['**15-day IRB**: enter the date of the order to see when each review is due.', '**Capacity** and **Sec. 13**: checklists based on the Act.', '**Social screen**: questions about housing, work, safety and support.', '**Pocket cards**: one-page summaries to print and cut.', '**Educator tools**: printable case sheets and OSCE handouts.'] },
        { note: 'These are study aids. Follow your hospital’s protocols and your consultant for real decisions, and do not type patient names.' }
      ],
      tour: [
        { quick: true, at: '#/review', target: '#od', title: 'Work out review dates', text: 'Enter the date of the order and see when each 15-day review is due.' },
        { quick: true, home: true, target: ['.tabbar a[href="#/pocket"]', { sel: '#sidenav a[href="#/pocket"]', text: 'One-page summaries. Choose the ones you want, then print them for the ward or the OSCE room.' }], title: 'Pocket cards', text: 'Tap Tools for one-page summaries you can print for the ward or the OSCE room.' }   // points from Home: opening the page itself stores its default layout
      ]
    }
  ]
};
