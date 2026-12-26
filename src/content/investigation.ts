export type ClueId = 'popup' | 'history' | 'app';
export type TraceNode = 'tablet' | 'game' | 'advert' | 'popup';

export type InvestigationClue = {
  id: ClueId;
  label: string;
  title: string;
  objectLabel: string;
  observation: string;
  detail: string;
  meaning: string;
  hint: string;
};

export const investigation = {
  title: 'The Mystery Pop-up',
  shortGoal: 'Examine 3 clues, trace the pop-up and choose a safe response.',
  story: [
    'Sam was making art in the Star Sketch game. Suddenly, a noisy-looking pop-up covered the screen.',
    'The tablet is not broken, and Sam is not in trouble. Good investigators stay calm and gather clues.',
    'Your robot partner Bit has paused the screen so you can look safely.',
  ],
  demoTitle: 'Investigators ask: what changed?',
  demo: 'Look at what the screen says, what happened before it, and whether anything new appeared. Small clues help us tell the story.',
};

export const clues: InvestigationClue[] = [
  {
    id: 'popup',
    label: 'Clue 1',
    title: 'The pushy pop-up',
    objectLabel: 'Inspect the pop-up screen',
    observation: '“WARNING! FREE STAR COINS! Your tablet is in danger! Tap CLEAN NOW! Do not close this page!”',
    detail: 'The message appeared over Sam’s game. It flashes, uses urgent words and asks for a tap. The “CLEAN NOW” button is not from the tablet’s settings.',
    meaning: 'Scary words plus a surprise fix are warning signs. A pop-up is just a message on a screen; it cannot be trusted just because it looks official.',
    hint: 'Read the words slowly. Is the page giving you time to think?',
  },
  {
    id: 'history',
    label: 'Clue 2',
    title: 'The browser trail',
    objectLabel: 'Inspect the history notebook',
    observation: '4:01 — Star Sketch game opened\n4:03 — A “Free star coins” advert appeared\n4:04 — The prize page opened',
    detail: 'The strange page appeared right after the free-coins advert. Star Sketch had worked normally for two minutes before that.',
    meaning: 'The order of events is a clue. The advert may have led to the pop-up page. Investigators write down what happened first, next and last.',
    hint: 'Look at the times. What happened immediately before the prize page?',
  },
  {
    id: 'app',
    label: 'Clue 3',
    title: 'The uninvited app',
    objectLabel: 'Inspect the app blocks',
    observation: 'Known: Star Sketch, Reading Nest, Photo Palette\nNew today: “Prize Cleaner”\nRequested by Sam: No',
    detail: 'An app called Prize Cleaner appeared after the pop-up offered a “cleaner.” Sam did not choose to install it from the trusted app store.',
    meaning: 'A new, unrequested app is worth showing to an adult. Do not open it to test it. Investigators observe first, then get help.',
    hint: 'Which item is new? Did anyone in the family ask for it?',
  },
];

export const traceSteps = [
  {
    target: 'game' as TraceNode,
    prompt: 'Step 1: Where was Sam when this started?',
    success: 'Yes — Sam began in the normal Star Sketch game.',
    hint: 'Start with the activity Sam chose. Look at the 4:01 history entry.',
  },
  {
    target: 'advert' as TraceNode,
    prompt: 'Step 2: What appeared next and led toward the strange page?',
    success: 'That’s it — the free-star-coins advert came next.',
    hint: 'Look for the thing that promised free star coins at 4:03.',
  },
  {
    target: 'popup' as TraceNode,
    prompt: 'Step 3: Where did the trail lead?',
    success: 'Trace complete! The advert led to the pushy prize pop-up.',
    hint: 'Choose the final destination: the page with the urgent warning.',
  },
];

export const responseChoices = [
  {
    id: 'tap',
    text: 'Tap “CLEAN NOW” so the pop-up can fix the tablet.',
    correct: false,
    feedback: 'That button belongs to the suspicious page. Tapping it could make more changes. Pause instead.',
  },
  {
    id: 'adult',
    text: 'Do not tap the pop-up. Leave the screen as evidence and tell a trusted adult.',
    correct: true,
    feedback: 'Great response! Sam stays calm, does not tap and shows a trusted adult. Together, they close the page, remove the unrequested app and turn on the device’s pop-up protection.',
  },
  {
    id: 'ignore',
    text: 'Keep the pop-up open, keep playing and do not tell anyone.',
    correct: false,
    feedback: 'Ignoring a problem can let it continue. You never need to handle a strange pop-up alone. Tell a trusted adult.',
  },
];

export const investigationOutcome = [
  'The trusted adult closed the suspicious page without using its button.',
  'Together, they showed the unrequested Prize Cleaner app to the device’s protection tool and removed it.',
  'They turned on trusted pop-up protection and saved the clue notes.',
  'Sam learned that asking for help is smart defending — not getting into trouble.',
];
