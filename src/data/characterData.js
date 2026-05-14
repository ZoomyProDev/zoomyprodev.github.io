// src/data/characterData.js
// Central data store for all character information.
// Add new characters or edit existing ones here.

export const characters = [
  {
    id: 'hedda',
    name: 'Hedda Gabler',
    title: 'The Protagonist',
    colorClass: 'char-hedda',
    accentColor: '#8b1a1a',
    accentLight: '#b52525',
    symbol: '🔫',
    tagline: '"I want to live — just once — to the full."',
    actor: 'General Gabler\'s Daughter',
    portrait: '⬡', // placeholder — swap for an <img> src
    motivations: [
      'Freedom from societal constraints placed on women',
      'Desire for power she can only exercise vicariously',
      'Terror of scandal and loss of social standing',
      'Craving for beauty and "vine leaves in his hair"',
    ],
    hiddenDesires: [
      { label: 'Control', desc: 'Unable to control her own fate, Hedda manipulates everyone around her.' },
      { label: 'Cowardice', desc: 'She fears the consequences of her own boldness — scandal paralyzes her.' },
      { label: 'Death Drive', desc: 'She is fascinated by the beautiful, courageous death she cannot bring herself to choose — until she does.' },
    ],
    keyQuotes: [
      { text: 'People don\'t do such things.', context: 'The play\'s devastating last line — Judge Brack, on Hedda\'s suicide.' },
      { text: 'I have such a desire to live! I want to live — just once — to the full.', context: 'Hedda confessing her suffocation to Judge Brack.' },
      { text: 'Oh, if you could only understand how poor I am. And fate has made you so rich!', context: 'To Thea, revealing her envy of Thea\'s passionate relationship with Lovborg.' },
    ],
    relationships: ['tesman', 'brack', 'lovborg'],
  },
  {
    id: 'tesman',
    name: 'George Tesman',
    title: 'The Husband',
    colorClass: 'char-tesman',
    accentColor: '#5c4a28',
    accentLight: '#8a6f3a',
    symbol: '📜',
    tagline: '"Eh? Is that so? Think of that!"',
    actor: 'Academic — Specialist in Medieval Domestic Crafts',
    portrait: '⬡',
    motivations: [
      'Academic ambition — securing the university professorship',
      'Genuine, if oblivious, love for Hedda',
      'Loyalty to his Aunt Julle and family duty',
      'Naive belief in a comfortable domestic future',
    ],
    hiddenDesires: [
      { label: 'Obliviousness', desc: 'Tesman\'s happiness depends on not seeing Hedda\'s misery. He chooses not to.' },
      { label: 'Validation', desc: 'His professorship means everything — he defines himself entirely by academic recognition.' },
      { label: 'The Manuscript', desc: 'He cannot bring himself to destroy Lovborg\'s work — yet he lets Hedda.' },
    ],
    keyQuotes: [
      { text: 'Think of that, Hedda!', context: 'Tesman\'s recurring, oblivious refrain when presented with news that should disturb him.' },
      { text: 'But this is magnificent! I never expected this of you, Hedda.', context: 'On Hedda\'s pregnancy — the one thing that briefly makes him see her.' },
      { text: 'The manuscript? Has he written it out again?', context: 'His first instinct on hearing of Lovborg — professional rivalry over human concern.' },
    ],
    relationships: ['hedda'],
  },
  {
    id: 'brack',
    name: 'Judge Brack',
    title: 'The Predator',
    colorClass: 'char-brack',
    accentColor: '#1a2a4a',
    accentLight: '#2a4a7a',
    symbol: '⚖',
    tagline: '"I shall be the cock of the walk."',
    actor: 'Man of Law — and Moral Corruption',
    portrait: '⬡',
    motivations: [
      'Sexual conquest of Hedda Gabler — on his terms',
      'Maintaining social power and a privileged "back door" position',
      'The thrill of having leverage over others',
      'A vision of a cozy domestic triangle with the Tesmans',
    ],
    hiddenDesires: [
      { label: 'Blackmail', desc: 'Brack\'s discovery of the pistol\'s origin gives him a weapon more powerful than any gun.' },
      { label: 'Control', desc: 'He constructs an elegant trap — comfortable, plausible, inescapable — and presents it as friendship.' },
      { label: 'Complacency', desc: 'Brack is genuinely shocked by Hedda\'s suicide. He never believed anyone would choose death over his terms.' },
    ],
    keyQuotes: [
      { text: 'I shall be the cock of the walk, the only one — to go in and out of here freely.', context: 'Brack\'s frank statement of his predatory ambition.' },
      { text: 'People don\'t do such things.', context: 'His final line — a profound moral failure disguised as decorum.' },
      { text: 'You are not so different from other women, Mrs. Tesman.', context: 'His ongoing project of diminishing Hedda\'s sense of uniqueness.' },
    ],
    relationships: ['hedda', 'tesman'],
  },
  {
    id: 'lovborg',
    name: 'Eilert Lovborg',
    title: 'The Ghost',
    colorClass: 'char-lovborg',
    accentColor: '#3d2000',
    accentLight: '#6b3a00',
    symbol: '🍷',
    tagline: '"Vine leaves in his hair..."',
    actor: 'Brilliant — Ruined — Redeemed',
    portrait: '⬡',
    motivations: [
      'Redemption through his great manuscript — a vision of the future',
      'Love for Thea Elvsted, who reconstructed him',
      'The ghost of his old, destructive bond with Hedda',
      'A Dionysian embrace of excess and beauty',
    ],
    hiddenDesires: [
      { label: 'Self-Destruction', desc: 'Lovborg\'s relapse at Brack\'s party suggests he never fully escaped his demons — or chose not to.' },
      { label: 'Hedda\'s Shadow', desc: 'Even in his new life, Hedda\'s romantic mythology of him — "vine leaves in his hair" — holds a terrible power.' },
      { label: 'The Manuscript', desc: 'The lost manuscript is his child — Hedda burns it as an act of murderous jealousy.' },
    ],
    keyQuotes: [
      { text: 'We were comrades. And we called each other by our first names. And you broke it off.', context: 'Lovborg confronting Hedda with the lost intimacy of their youth.' },
      { text: 'I want you to know that there are no vine leaves in my hair.', context: 'His bitter self-awareness — the romantic myth Hedda built has collapsed.' },
      { text: 'The manuscript is my child. Mine and Thea\'s child.', context: 'The moment that makes Hedda\'s burning of it an act of murder.' },
    ],
    relationships: ['hedda'],
  },
];

// ── Timeline Data ────────────────────────────────────────────────────────────
// Each event maps to an Act. Add new acts by extending this array.

export const timelineEvents = [
  {
    id: 't1',
    act: 'Act I',
    label: 'The Morning After',
    time: 'Morning',
    intensity: 1,
    description: 'The Tesmans return from a six-month honeymoon to their new, debt-laden villa. Aunt Julle visits. The surface is pleasant. The cage is gilded.',
    trapLevel: 'The bars are invisible.',
    characterFocus: 'hedda',
  },
  {
    id: 't2',
    act: 'Act I',
    label: 'Thea Arrives',
    time: 'Late Morning',
    intensity: 2,
    description: 'Mrs. Thea Elvsted reveals Lovborg — reformed, brilliant — has followed her to town. Hedda disguises her alarm as delight.',
    trapLevel: 'The past reaches through the bars.',
    characterFocus: 'hedda',
  },
  {
    id: 't3',
    act: 'Act II',
    label: 'The Pistol Threat',
    time: 'Afternoon',
    intensity: 3,
    description: 'Hedda aims a pistol at Judge Brack. It is the most direct act of self-expression she is permitted. He laughs it off. The humiliation is total.',
    trapLevel: 'Even her weapons are theater.',
    characterFocus: 'brack',
  },
  {
    id: 't4',
    act: 'Act II',
    label: 'Lovborg Tempted',
    time: 'Evening',
    intensity: 4,
    description: 'Hedda uses Thea\'s confessed fear of Lovborg relapsing to taunt Lovborg into drinking. She hands him a pistol as a parting gift — a "beautiful death" waiting.',
    trapLevel: 'She extends the trap to ensnare another.',
    characterFocus: 'lovborg',
  },
  {
    id: 't5',
    act: 'Act III',
    label: 'The Manuscript Burns',
    time: 'Dawn',
    intensity: 5,
    description: 'Tesman discovers Lovborg\'s lost manuscript. Hedda takes it alone. "I am burning your child, Thea." The manuscript — the only thing she cannot possess — is destroyed.',
    trapLevel: 'She destroys what she cannot have.',
    characterFocus: 'hedda',
  },
  {
    id: 't6',
    act: 'Act III',
    label: 'Lovborg\'s Death',
    time: 'Morning',
    intensity: 6,
    description: 'Lovborg has shot himself — but not beautifully. "Through the stomach." Brack knows the pistol is Hedda\'s. The trap closes.',
    trapLevel: 'The trap becomes a vice.',
    characterFocus: 'brack',
  },
  {
    id: 't7',
    act: 'Act IV',
    label: 'Checkmate',
    time: 'Evening',
    intensity: 7,
    description: 'Brack offers a deal: silence for submission. Tesman and Thea begin reconstructing the lost manuscript from Thea\'s notes. Hedda is erased from the room.',
    trapLevel: 'The trap is now her entire world.',
    characterFocus: 'hedda',
  },
  {
    id: 't8',
    act: 'Act IV',
    label: 'The Shot',
    time: 'Evening',
    intensity: 8,
    description: 'Hedda retreats to the inner room. She plays the piano — wildly. Then: a shot. The only free act left to her. "People don\'t do such things."',
    trapLevel: 'She breaks the bars from the inside.',
    characterFocus: 'hedda',
  },
];

// ── Navigation Sections ──────────────────────────────────────────────────────
// Add new sections (Acts, Quizzes, etc.) here — NavBar and PistolNav read from this.

export const navSections = [
  { id: 'hero',       label: 'Prelude',    icon: 'BookOpen' },
  { id: 'characters', label: 'Characters', icon: 'Users' },
  { id: 'pistols',    label: 'The Pistols', icon: 'Target' },
  { id: 'timeline',  label: 'Timeline',   icon: 'Clock' },
  // { id: 'act1',   label: 'Act I',      icon: 'FileText' },   // ← future
  // { id: 'quiz',   label: 'Quiz',       icon: 'HelpCircle' }, // ← future
];
