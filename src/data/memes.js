export const ENTRANCE = {
  dropFromTop:    'dropFromTop',
  slideFromLeft:  'slideFromLeft',
  slideFromRight: 'slideFromRight',
  diagonal:       'diagonal',
  centerReveal:   'centerReveal',
  riseFromBelow:  'riseFromBelow',
}

// ─── Correct answer memes — 15 unique entries, one per question index ─────────
export const correctMemes = [
  // Q1 (index 0)
  {
    id: 'c-0',
    name: 'Orange Cat #1',
    url: 'https://media1.tenor.com/m/VzREihnVZywAAAAd/dancing-cat-cat-dancing.gif',
    alt: 'Orange cat dancing',
    fallbackEmoji: '😸',
    entrance: ENTRANCE.dropFromTop,
    victoryTitle:   "THAT'S THE END OF THIS QUESTION! 🎉",
    victorySubText: 'Big brain energy detected fr fr no cap!',
  },
  // Q2 (index 1)
  {
    id: 'c-1',
    name: 'Orange Cat #2',
    url: 'https://media1.tenor.com/m/od5yzavX5MQAAAAd/dancing-cat-dancing.gif',
    alt: 'Orange cat dancing with arms out',
    fallbackEmoji: '🐱',
    entrance: ENTRANCE.slideFromLeft,
    victoryTitle:   "LET'S GOOO! 🔥",
    victorySubText: 'W behavior! Sigma grindset activated!',
  },
  // Q3 (index 2)
  {
    id: 'c-2',
    name: 'Costume Cat',
    url: 'https://media1.tenor.com/m/sE9ann5XHuwAAAAd/cat-cat-dancing.gif',
    alt: 'Cat in orange costume dancing',
    fallbackEmoji: '🎊',
    entrance: ENTRANCE.slideFromRight,
    victoryTitle:   'FLAWLESS VICTORY! 👑',
    victorySubText: 'Einstein called — he wants his brain back.',
  },
  // Q4 (index 3)
  {
    id: 'c-3',
    name: 'Quick Orange Cat',
    url: 'https://media1.tenor.com/m/nVJC_RvZs2gAAAAd/orange-cat-dancing.gif',
    alt: 'Orange cat quick dance',
    fallbackEmoji: '😺',
    entrance: ENTRANCE.centerReveal,
    victoryTitle:   'BUSSIN! NO CAP! 💯',
    victorySubText: 'That answer was smoother than expected.',
  },
  // Q5 (index 4)
  {
    id: 'c-4',
    name: 'Capybara',
    url: 'https://media1.tenor.com/m/SyCURpdnbdUAAAAd/capybara-dancing-capybara.gif',
    alt: 'Capybara vibing and dancing',
    fallbackEmoji: '🦫',
    entrance: ENTRANCE.riseFromBelow,
    victoryTitle:   'CAPYBARA APPROVES! 🦫',
    victorySubText: 'The capybara vibes with your genius. Lowkey unreal.',
  },
  // Q6 (index 5)
  {
    id: 'c-5',
    name: 'Big Capybara',
    url: 'https://media1.tenor.com/m/oDB9EAV1ucoAAAAd/dancing-capybara.gif',
    alt: 'Capybara standing dancing',
    fallbackEmoji: '🤩',
    entrance: ENTRANCE.diagonal,
    victoryTitle:   'ABSOLUTE LEGEND! 🏆',
    victorySubText: 'Chat we cooked. We actually cooked.',
  },
  // Q7 (index 6)
  {
    id: 'c-6',
    name: 'Happy Dog',
    url: 'https://media1.tenor.com/m/U24k_Tv2tp0AAAAd/dancing-dance.gif',
    alt: 'Dog dancing happily',
    fallbackEmoji: '🐶',
    entrance: ENTRANCE.dropFromTop,
    victoryTitle:   'REAL! REAL! REAL! 🙌',
    victorySubText: 'The dog is celebrating your gigabrain moment.',
  },
  // Q8 (index 7)
  {
    id: 'c-7',
    name: 'Presentation End',
    url: 'https://media1.tenor.com/m/86-EPGXPEe0AAAAd/presentation-end.gif',
    alt: 'Thank you for watching presentation end animation',
    fallbackEmoji: '🎬',
    entrance: ENTRANCE.centerReveal,
    victoryTitle:   "THAT'S THE END OF THIS QUESTION! ✨",
    victorySubText: "And that's on periodt. Next question incoming!",
  },
  // Q9 (index 8)
  {
    id: 'c-8',
    name: 'Bubu Cat',
    url: 'https://media1.tenor.com/m/J1n2CSgvJL8AAAAd/bubu-dancing-dance.gif',
    alt: 'Bubu cartoon cat dancing',
    fallbackEmoji: '🐈',
    entrance: ENTRANCE.slideFromLeft,
    victoryTitle:   'GOATED NO CAP! 🐱',
    victorySubText: 'The main character arc is REAL today fr.',
  },
  // Q10 (index 9)
  {
    id: 'c-9',
    name: 'Nyan Cat',
    url: 'https://media1.tenor.com/m/KbOze-OWb5kAAAAd/nyan-cat-cat.gif',
    alt: 'Nyan Cat flying through space',
    fallbackEmoji: '🌈',
    entrance: ENTRANCE.slideFromRight,
    victoryTitle:   'SPEEDRUN CHAMPION! 🌈',
    victorySubText: 'Nyan Cat appeared because ur answer was S-tier.',
  },
  // Q11 (index 10)
  {
    id: 'c-10',
    name: 'Raccoon Vibing',
    url: 'https://media1.tenor.com/m/fbNG99l0p2YAAAAd/racoon-vibing.gif',
    alt: 'Raccoon vibing to music',
    fallbackEmoji: '🦝',
    entrance: ENTRANCE.riseFromBelow,
    victoryTitle:   'RACCOON IS PROUD OF U 🦝',
    victorySubText: 'Even the trash panda knows you ate that.',
  },
  // Q12 (index 11)
  {
    id: 'c-11',
    name: 'Birthday Cat',
    url: 'https://media1.tenor.com/m/OBl8NhKR1EsAAAAd/cat-dance.gif',
    alt: 'Cat dancing for birthday',
    fallbackEmoji: '🎂',
    entrance: ENTRANCE.diagonal,
    victoryTitle:   "IT'S YOUR MOMENT! 🎂",
    victorySubText: 'Pop off bestie. The cats are singing for you.',
  },
  // Q13 (index 12)
  {
    id: 'c-12',
    name: 'Birthday Cat #2',
    url: 'https://media1.tenor.com/m/t9x0QosVsf4AAAAd/happy-birthday-cat-dancing.gif',
    alt: 'Happy birthday dancing cat',
    fallbackEmoji: '🎉',
    entrance: ENTRANCE.dropFromTop,
    victoryTitle:   'CERTIFIED GENIUS! 🎉',
    victorySubText: 'Real ones know. And you are a real one.',
  },
  // Q14 (index 13)
  {
    id: 'c-13',
    name: 'Cat Celebrate',
    url: 'https://media.tenor.com/k2v7leuqezQAAAAM/cat-dancing-celebrate.gif',
    alt: 'Cat dancing and celebrating',
    fallbackEmoji: '🏆',
    entrance: ENTRANCE.centerReveal,
    victoryTitle:   'GOATED FR FR! 🔱',
    victorySubText: 'NPC could never. You are built different.',
  },
  // Q15 (index 14)
  {
    id: 'c-14',
    name: 'Fancy Cat',
    url: 'https://media.tenor.com/Z5fg2Pk6JiIAAAAM/fancy-cat-aristocats.gif',
    alt: 'Fancy aristocats cat dancing',
    fallbackEmoji: '🌟',
    entrance: ENTRANCE.slideFromLeft,
    victoryTitle:   'TOP 0.001% BEHAVIOR 🧠',
    victorySubText: 'The scholars feared this answer. Now they know.',
  },
]

// ─── Incorrect answer memes — 15 unique entries, one per question index ───────
export const incorrectMemes = [
  // Q1 (index 0)
  {
    id: 'w-0',
    name: 'Dramatic Hamster',
    url: 'https://media1.tenor.com/m/DrZ1jxGTBCAAAAAd/dramatic-hamster.gif',
    alt: 'Dramatic hamster slow turn',
    fallbackEmoji: '🐹',
    entrance: ENTRANCE.dropFromTop,
    defeatTitle:   'OHIO MOMENT! 💀',
    defeatSubText: 'Even the hamster saw this coming bro.',
  },
  // Q2 (index 1)
  {
    id: 'w-1',
    name: 'Shocked Cat',
    url: 'https://media1.tenor.com/m/XZtgEhzjPyAAAAAd/shocked-surprised-cat.gif',
    alt: 'Shocked surprised cat',
    fallbackEmoji: '🙀',
    entrance: ENTRANCE.slideFromRight,
    defeatTitle:   'BRO WHAT 💀',
    defeatSubText: 'The cat cannot process this answer. Neither can we.',
  },
  // Q3 (index 2)
  {
    id: 'w-2',
    name: 'Confused Cat',
    url: 'https://media1.tenor.com/m/6byEa09ws0wAAAAd/baffled-confused.gif',
    alt: 'Baffled confused cat in car',
    fallbackEmoji: '😿',
    entrance: ENTRANCE.slideFromLeft,
    defeatTitle:   'WHAT JUST HAPPENED?! 😭',
    defeatSubText: "Sir this is a Wendy's. And also the wrong answer.",
  },
  // Q4 (index 3)
  {
    id: 'w-3',
    name: 'Side-Eye Cat',
    url: 'https://media1.tenor.com/m/UXsodfws5ZUAAAAd/confused-cat.gif',
    alt: 'Confused cat side eye',
    fallbackEmoji: '😾',
    entrance: ENTRANCE.diagonal,
    defeatTitle:   'THE CAT IS JUDGING YOU 👀',
    defeatSubText: 'Side-eye activated. Full disappointment mode unlocked.',
  },
  // Q5 (index 4)
  {
    id: 'w-4',
    name: 'Dramatic Hamster 2',
    url: 'https://media.giphy.com/media/26ybwvTX4DTkwst6U/giphy.gif',
    videoUrl: 'https://media.giphy.com/media/26ybwvTX4DTkwst6U/giphy.mp4',
    alt: 'Dramatic hamster slow turn cinematic',
    fallbackEmoji: '😤',
    entrance: ENTRANCE.riseFromBelow,
    defeatTitle:   'BRAIN.EXE HAS CRASHED! 🛑',
    defeatSubText: 'Have you tried turning your brain off and on?',
  },
  // Q6 (index 5)
  {
    id: 'w-5',
    name: 'Confused Smudge',
    url: 'https://media.giphy.com/media/VbnUQpnihPSIgIXuZv/giphy.gif',
    videoUrl: 'https://media.giphy.com/media/VbnUQpnihPSIgIXuZv/giphy.mp4',
    alt: 'Confused Smudge cat meme',
    fallbackEmoji: '😵',
    entrance: ENTRANCE.centerReveal,
    defeatTitle:   'SMUDGE IS NOT PLEASED 😤',
    defeatSubText: 'Not a single brain cell was harmed making this answer.',
  },
  // Q7 (index 6)
  {
    id: 'w-6',
    name: 'Facepalm Dog',
    url: 'https://media.giphy.com/media/3o7TKSjRrfIPjeiVyM/giphy.gif',
    videoUrl: 'https://media.giphy.com/media/3o7TKSjRrfIPjeiVyM/giphy.mp4',
    alt: 'Dog facepalm reaction',
    fallbackEmoji: '🙈',
    entrance: ENTRANCE.dropFromTop,
    defeatTitle:   'MEWING COULD NOT HELP YOU 🤦',
    defeatSubText: 'Even the dog is doing damage control.',
  },
  // Q8 (index 7)
  {
    id: 'w-7',
    name: 'Shocked Hamster',
    url: 'https://media.giphy.com/media/d2lcHJTG5Tscg/giphy.gif',
    videoUrl: 'https://media.giphy.com/media/d2lcHJTG5Tscg/giphy.mp4',
    alt: 'Shocked surprised reaction',
    fallbackEmoji: '💀',
    entrance: ENTRANCE.slideFromLeft,
    defeatTitle:   'RATIO + L + NO CAP 💀',
    defeatSubText: 'The internet has voted. This answer did not pass.',
  },
  // Q9 (index 8)
  {
    id: 'w-8',
    name: 'Task Failed',
    url: 'https://media.tenor.com/sG1wya6cBGEAAAAM/task-failed-successfully.gif',
    alt: 'Task Failed Successfully meme',
    fallbackEmoji: '🤡',
    entrance: ENTRANCE.slideFromRight,
    defeatTitle:   'TASK FAILED SUCCESSFULLY 🛑',
    defeatSubText: 'Achievement unlocked: spectacular wrong answer.',
  },
  // Q10 (index 9)
  {
    id: 'w-9',
    name: 'Epic Fail',
    url: 'https://media.tenor.com/eFIgR246bR0AAAAM/epic-embed-fail-epic-fail.gif',
    alt: 'Epic embed fail meme',
    fallbackEmoji: '🫠',
    entrance: ENTRANCE.riseFromBelow,
    defeatTitle:   'EPIC FAIL UNLOCKED! ❌',
    defeatSubText: 'No rizz no knowledge combo activated.',
  },
  // Q11 (index 10)
  {
    id: 'w-10',
    name: 'Shocked Cat 2',
    url: 'https://media.tenor.com/qcMImeiWbrwAAAAM/shocked-shocked-cat.gif',
    alt: 'Shocked cat meme staring',
    fallbackEmoji: '😭',
    entrance: ENTRANCE.diagonal,
    defeatTitle:   'COOKED. ABSOLUTELY COOKED. 🫢',
    defeatSubText: 'The delusion was too powerful. Try again bestie.',
  },
  // Q12 (index 11)
  {
    id: 'w-11',
    name: 'The Rock Surprised',
    url: 'https://media.tenor.com/ZisvzS5S1HkAAAAM/the-rock-surprised.gif',
    alt: 'The Rock surprised reaction',
    fallbackEmoji: '😵‍💫',
    entrance: ENTRANCE.centerReveal,
    defeatTitle:   'OHIO CERTIFIED! 🪓',
    defeatSubText: 'Even The Rock is speechless. That answer was something.',
  },
  // Q13 (index 12)
  {
    id: 'w-12',
    name: 'Picard Double Facepalm',
    url: 'https://media.tenor.com/fi5CGUkQgzcAAAAM/star-trek-the-next-generation-captain-picard-facepalm-double-facepalm-picard-facepalm.gif',
    alt: 'Picard double facepalm',
    fallbackEmoji: '🤡',
    entrance: ENTRANCE.slideFromLeft,
    defeatTitle:   'DOUBLE FACEPALM ACTIVATED! 💔',
    defeatSubText: 'Even Picard needed TWO hands for this one.',
  },
  // Q14 (index 13)
  {
    id: 'w-13',
    name: 'Homer Facepalm',
    url: 'https://media.tenor.com/gDH3gN7zM1AAAAAM/facepalm-homer-simpson.gif',
    alt: 'Homer Simpson facepalm',
    fallbackEmoji: '👺',
    entrance: ENTRANCE.dropFromTop,
    defeatTitle:   'D\'OH! 🍩',
    defeatSubText: 'Homer Simpson felt this personally. D\'oh.',
  },
  // Q15 (index 14)
  {
    id: 'w-14',
    name: 'Failure Boo',
    url: 'https://media.tenor.com/7Blzpyg7858AAAAM/failure-boo.gif',
    alt: 'Failure boo sad reaction',
    fallbackEmoji: '☠️',
    entrance: ENTRANCE.riseFromBelow,
    defeatTitle:   'RIP BOZO 🪦',
    defeatSubText: 'The graveyard is calling and it is specifically for this answer.',
  },
]

// ─── Results screen memes ─────────────────────────────────────────────────────
export const resultMemes = {
  legendary: {
    url: 'https://media1.tenor.com/m/od5yzavX5MQAAAAd/dancing-cat-dancing.gif',
    alt: 'Legendary celebration',
    fallbackEmoji: '🏆',
    entrance: ENTRANCE.dropFromTop,
    title: 'CHAMPION!',
    subtitle: 'You are the ultimate Assessment Master.',
    bgFrom: '#3b1f00', bgTo: '#78350f', accentColor: '#fbbf24',
  },
  excellent: {
    url: 'https://media1.tenor.com/m/VzREihnVZywAAAAd/dancing-cat-cat-dancing.gif',
    alt: 'Excellent performance',
    fallbackEmoji: '🔥',
    entrance: ENTRANCE.slideFromLeft,
    title: 'EXCELLENCE!',
    subtitle: 'Outstanding knowledge of assessment methods.',
    bgFrom: '#1e1b4b', bgTo: '#312e81', accentColor: '#a78bfa',
  },
  good: {
    url: 'https://media1.tenor.com/m/SyCURpdnbdUAAAAd/capybara-dancing-capybara.gif',
    alt: 'Good performance',
    fallbackEmoji: '👏',
    entrance: ENTRANCE.slideFromRight,
    title: 'SOLID WORK!',
    subtitle: "Good work! A bit more practice and you'll be unstoppable.",
    bgFrom: '#042f2e', bgTo: '#065f46', accentColor: '#34d399',
  },
  practice: {
    url: 'https://media1.tenor.com/m/6byEa09ws0wAAAAd/baffled-confused.gif',
    alt: 'Keep practicing',
    fallbackEmoji: '💪',
    entrance: ENTRANCE.riseFromBelow,
    title: 'KEEP TRAINING!',
    subtitle: 'Every mistake is one step closer to mastery.',
    bgFrom: '#0c1a2e', bgTo: '#1e3a5f', accentColor: '#60a5fa',
  },
  memeUniversity: {
    url: 'https://media1.tenor.com/m/DrZ1jxGTBCAAAAAd/dramatic-hamster.gif',
    alt: 'Meme university student',
    fallbackEmoji: '😂',
    entrance: ENTRANCE.centerReveal,
    title: 'MEME UNIVERSITY!',
    subtitle: "The confused cat has enrolled you. Try again — you've got this!",
    bgFrom: '#2d0a3a', bgTo: '#6b21a8', accentColor: '#f0abfc',
  },
}
