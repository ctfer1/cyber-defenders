export type MessageVerdict = 'safe' | 'suspicious';

export type MailMessage = {
  id: string;
  sender: string;
  address: string;
  subject: string;
  body: string;
  time: string;
  expected: string;
  verdict: MessageVerdict;
  hint: string;
  explanation: string;
  clues: string[];
};

export const phishLesson = {
  title: 'Spot the Phish',
  shortGoal: 'Check 6 messages. Sort each one as safe or suspicious.',
  storyTitle: 'A wobbly delivery!',
  story: [
    'Beep! Six messages have landed in the zip-zap mail room.',
    'Some are everyday notes. Some are tricks called phishing.',
    'Phishing is when a message pretends to be friendly so you share private information or tap something unsafe.',
  ],
  demoTitle: 'Pause. Check. Then choose.',
  demo: [
    { title: 'Was it expected?', text: 'Do you know the sender? Were you waiting for this message?' },
    { title: 'Is it pushing you?', text: 'Watch for “Hurry!” or “Keep this secret!” Tricks do not want you to think.' },
    { title: 'Does it ask for private things?', text: 'Passwords and payment details are like house keys. Messages should not ask for them.' },
  ],
  recap: [
    'Pause before you tap.',
    'Check who sent it and what it asks you to do.',
    'Urgency, secret-keeping and requests for passwords are warning signs.',
    'Unsure? Leave the message alone and tell a trusted adult.',
  ],
};

export const mailMessages: MailMessage[] = [
  {
    id: 'starcloud',
    sender: 'StarCloud Team',
    address: 'help@starcloud-bonus.example',
    subject: 'Your account will be closed!',
    body: 'Hurry! You have 10 minutes to save your account. Reply with your password now. Do not tell anyone.',
    time: '9:02 AM',
    expected: 'You were not expecting a message from StarCloud.',
    verdict: 'suspicious',
    hint: 'Look for pressure. What does the sender want you to do, and does it want you to keep a secret?',
    explanation: 'This message uses panic, a countdown and secret-keeping. It also asks for your password. Real helpers will not need you to send a password in a message.',
    clues: ['Says “hurry” and gives a time limit', 'Asks for your password', 'Tells you not to tell anyone'],
  },
  {
    id: 'art-club',
    sender: 'Ms. Jordan · Art Club',
    address: 'artclub@sunnyschool.example',
    subject: 'Bring an old magazine tomorrow',
    body: 'Hi Sam! Please bring an old magazine for our collage at Art Club tomorrow. No need to reply. See you there!',
    time: '9:15 AM',
    expected: 'You go to Art Club with Ms. Jordan every Thursday.',
    verdict: 'safe',
    hint: 'Is this something you expected? Does it ask for private information or pressure you to tap?',
    explanation: 'This is an expected note from your club leader. It asks for an ordinary classroom item, not private information, and there is no rush or strange button.',
    clues: ['From a known club leader', 'Expected club reminder', 'No private details requested'],
  },
  {
    id: 'library',
    sender: 'Bloom Library',
    address: 'returns@bloomlibrary.example',
    subject: 'Your book is due on Friday',
    body: 'Hello Sam, “The Moon Garden” is due on Friday. Please return it to the library desk. Thank you!',
    time: '10:30 AM',
    expected: 'You borrowed “The Moon Garden” from Bloom Library.',
    verdict: 'safe',
    hint: 'Think about what the message asks for. Is a library book a secret or private detail?',
    explanation: 'You borrowed this book, so the reminder makes sense. It asks you to visit the real library desk. It does not ask for secrets, money or a rushed tap.',
    clues: ['Matches a book you borrowed', 'Everyday request', 'No urgent tap or secret request'],
  },
  {
    id: 'galaxy-prize',
    sender: 'Galaxy Games Prize Crew',
    address: 'winner@galaxy-games-free.example',
    subject: 'You won 1,000 gem tokens!',
    body: 'Amazing! You won a contest you never entered. Tap the CLAIM PRIZE button and send an adult’s payment card number to receive your gems.',
    time: '11:04 AM',
    expected: 'You did not enter a Galaxy Games contest.',
    verdict: 'suspicious',
    hint: 'A surprise prize can be bait. Which private item does this message want?',
    explanation: 'A prize for a contest you never entered is a warning sign. Asking for a payment card number is another big clue. Stop and show a trusted adult.',
    clues: ['Prize for a contest you never entered', 'Too good to be true', 'Asks for a payment card number'],
  },
  {
    id: 'cloud-locker',
    sender: 'Cloud Locker Alerts',
    address: 'security@cloudlocker-prize.example',
    subject: 'Quick! Fix your password',
    body: 'We found a problem. Use our special sign-in page right now to type your old password and make a new one. Your files will disappear if you wait.',
    time: '1:20 PM',
    expected: 'You were not trying to change your Cloud Locker password.',
    verdict: 'suspicious',
    hint: 'Check the feeling this message creates. Is fear making you want to rush?',
    explanation: 'The threat about losing files creates fear and pressure. Do not use a message’s sign-in button for a surprise password request. Pause and check with a trusted adult.',
    clues: ['Unexpected password request', 'Threatens to remove files', 'Pressures you to act right now'],
  },
  {
    id: 'science-team',
    sender: 'Milo Chen · Science Team',
    address: 'science-team@sunnyschool.example',
    subject: 'Three ideas for our poster',
    body: 'Hi Sam! I added our three planet facts to the science project list. Please bring your purple marker tomorrow. See you in class!',
    time: '2:45 PM',
    expected: 'You and Milo are making a planet poster together.',
    verdict: 'safe',
    hint: 'Does this match your school project? Is Milo rushing you or asking for a password?',
    explanation: 'This matches your class project and asks for an ordinary marker. It has no pressure, strange prize or private request. You can reply at school if you need to.',
    clues: ['Matches your class project', 'Friendly and not rushed', 'No passwords or payment details'],
  },
];
