export type QuizChoice = {
  id: string;
  text: string;
  feedback: string;
};

export type QuizQuestion = {
  id: string;
  topic: string;
  question: string;
  scenario: string;
  choices: QuizChoice[];
  correctId: string;
  hint: string;
  explanation: string;
  takeaway: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'password-message',
    topic: 'Private information',
    question: 'What is the safest next step?',
    scenario: 'A new message says: “This is the SkyNet Crew. Reply with your password so we can check your account.”',
    choices: [
      { id: 'reply', text: 'Reply with only half of the password.', feedback: 'Even part of a password is private. A surprise message should not collect it.' },
      { id: 'adult', text: 'Do not reply. Show the message to a trusted adult.', feedback: 'Exactly! Pausing protects your password, and an adult can help check the message.' },
      { id: 'new', text: 'Make a new password and send that instead.', feedback: 'Passwords should stay private, whether they are old or new. Do not send one in a reply.' },
    ],
    correctId: 'adult',
    hint: 'A password is like the key to your online house. Who should you ask before doing anything with a surprise request?',
    explanation: 'Unexpected requests for passwords are warning signs. Keep the password private and ask a trusted adult to check.',
    takeaway: 'Never send passwords in a message.',
  },
  {
    id: 'urgent-secret',
    topic: 'Phishing clues',
    question: 'Which words are the biggest warning clue?',
    scenario: 'A game message says: “HURRY! Claim your gift in 2 minutes. Keep this a secret from your family!”',
    choices: [
      { id: 'gift', text: '“gift”', feedback: 'A gift is not always a trick. The pressure and secret-keeping are stronger clues here.' },
      { id: 'game', text: '“game message”', feedback: 'Messages in games can be ordinary. Look at what the words pressure you to do.' },
      { id: 'hurry', text: '“HURRY” and “Keep this a secret”', feedback: 'Yes! Rushing you and separating you from helpers are common tricks.' },
    ],
    correctId: 'hurry',
    hint: 'Which words try to stop you from thinking or asking for help?',
    explanation: 'Urgency and secret-keeping are red flags. A safe message gives you time and does not ask you to hide it from adults.',
    takeaway: 'Slow down when a message says hurry or keep a secret.',
  },
  {
    id: 'firewall',
    topic: 'How defenders protect',
    question: 'A firewall is like a door guard. What does it do?',
    scenario: 'Your device is like a clubhouse. Information travels in and out through its doors.',
    choices: [
      { id: 'guard', text: 'Checks network traffic and blocks connections that break safety rules.', feedback: 'Correct! Like a door guard with a guest list, a firewall checks connections against rules.' },
      { id: 'clean', text: 'Polishes the screen so you can see messages clearly.', feedback: 'A clean screen helps your eyes, but it does not check network traffic. Think about the door guard.' },
      { id: 'password', text: 'Guesses your passwords when you forget them.', feedback: 'A firewall does not find forgotten passwords. It checks connections using safety rules.' },
    ],
    correctId: 'guard',
    hint: 'A door guard checks who comes in and out. What would a digital door guard check?',
    explanation: 'A firewall is a safety gate for network traffic. It allows connections that follow its rules and blocks ones that do not.',
    takeaway: 'A firewall checks network connections like a door guard.',
  },
  {
    id: 'updates',
    topic: 'Device protection',
    question: 'Why install updates from your device’s trusted settings?',
    scenario: 'Bit the robot sees a normal update notice in the tablet’s settings. An adult is nearby to help.',
    choices: [
      { id: 'games', text: 'Updates always give you more game coins.', feedback: 'Updates are for fixing and improving the device, not adding game prizes.' },
      { id: 'patch', text: 'Updates can fix weak spots and help protect the device.', feedback: 'That’s right! Updates are like repairing a loose lock before someone can rattle it.' },
      { id: 'hide', text: 'Updates make every future message safe.', feedback: 'Updates help, but no tool makes every message safe. You still need to pause and check.' },
    ],
    correctId: 'patch',
    hint: 'Think of an update as repairing a weak lock on the clubhouse door.',
    explanation: 'Trusted updates can repair security weak spots. They are one layer of protection; careful message checking is still important.',
    takeaway: 'Trusted updates repair weak spots.',
  },
  {
    id: 'popup-help',
    topic: 'Incident response',
    question: 'What should Sam do first?',
    scenario: 'A surprise pop-up says the tablet is in danger and shows a big “FIX IT” button Sam was not expecting.',
    choices: [
      { id: 'button', text: 'Tap “FIX IT” before anything else happens.', feedback: 'The suspicious page made that button. Do not let it rush you into tapping.' },
      { id: 'secret', text: 'Keep it secret and try lots of buttons until it disappears.', feedback: 'Trying buttons can make unexpected changes. You do not have to solve this alone.' },
      { id: 'pause', text: 'Do not tap. Pause and show a trusted adult.', feedback: 'You’ve got it! Not tapping avoids more changes, and an adult can investigate safely.' },
    ],
    correctId: 'pause',
    hint: 'The safest defenders do not let a strange button make their decision for them.',
    explanation: 'Pause, avoid the pop-up’s buttons and ask a trusted adult. Telling someone early is part of a good incident response.',
    takeaway: 'For a strange pop-up: pause, don’t tap, tell an adult.',
  },
];
