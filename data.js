// Source of truth: PankajVerma/Projects/LatinPhrases/Content/Phrases.md
const phrases = [
  {
    phrase: "Ad astra per aspera",
    translation: "To the stars through hardships",
    usage: "Perseverance through difficulty leads to greatness. Kansas state motto.",
    category: "Philosophy"
  },
  {
    phrase: "Carpe diem",
    translation: "Seize the day",
    usage: "Make the most of the present moment. From Horace's Odes.",
    category: "Philosophy"
  },
  {
    phrase: "Veni, vidi, vici",
    translation: "I came, I saw, I conquered",
    usage: "Said by Julius Caesar after a quick military victory in 47 BC.",
    category: "Military"
  },
  {
    phrase: "In vino veritas",
    translation: "In wine, there is truth",
    usage: "People speak more honestly when drunk. From Pliny the Elder.",
    category: "Culture"
  },
  {
    phrase: "Memento mori",
    translation: "Remember that you will die",
    usage: "A reminder of mortality to keep one humble and present.",
    category: "Philosophy"
  },
  {
    phrase: "Amor vincit omnia",
    translation: "Love conquers all",
    usage: "From Virgil's Eclogues. Used widely in art and literature.",
    category: "Literature"
  },
  {
    phrase: "Cogito, ergo sum",
    translation: "I think, therefore I am",
    usage: "Descartes' foundational proof of his own existence.",
    category: "Philosophy"
  },
  {
    phrase: "Alea iacta est",
    translation: "The die is cast",
    usage: "Caesar's words crossing the Rubicon — a point of no return.",
    category: "Military"
  },
  {
    phrase: "Et tu, Brute?",
    translation: "And you, Brutus?",
    usage: "Caesar's last words in Shakespeare — ultimate betrayal.",
    category: "Literature"
  },
  {
    phrase: "Sic semper tyrannis",
    translation: "Thus always to tyrants",
    usage: "Virginia state motto. Shouted by John Wilkes Booth after shooting Lincoln.",
    category: "Government"
  },
  {
    phrase: "E pluribus unum",
    translation: "Out of many, one",
    usage: "US motto — unity of the many states and peoples.",
    category: "Government"
  },
  {
    phrase: "Tempus fugit",
    translation: "Time flies",
    usage: "From Virgil's Georgics. A reminder that time passes quickly.",
    category: "Philosophy"
  },
  {
    phrase: "Mea culpa",
    translation: "My fault",
    usage: "An acknowledgment of one's own mistake or wrongdoing.",
    category: "Culture"
  },
  {
    phrase: "Quid pro quo",
    translation: "Something for something",
    usage: "An exchange of equal value. Common in legal and business contexts.",
    category: "Legal"
  },
  {
    phrase: "Sine qua non",
    translation: "Without which, nothing",
    usage: "An indispensable condition or element.",
    category: "Legal"
  },
  {
    phrase: "Terra incognita",
    translation: "Unknown territory",
    usage: "Used on old maps for unexplored regions. Now means anything unfamiliar.",
    category: "Exploration"
  },
  {
    phrase: "Persona non grata",
    translation: "Unwelcome person",
    usage: "Diplomatic term for someone banned from a country.",
    category: "Diplomacy"
  },
  {
    phrase: "Deus ex machina",
    translation: "God from the machine",
    usage: "A contrived plot device that resolves a situation implausibly.",
    category: "Literature"
  },
  {
    phrase: "Ab initio",
    translation: "From the beginning",
    usage: "Legal term meaning from the start, as if something never existed.",
    category: "Legal"
  },
  {
    phrase: "Ad hominem",
    translation: "To the person",
    usage: "Attacking the person making an argument rather than the argument itself.",
    category: "Rhetoric"
  },
  {
    phrase: "Bona fide",
    translation: "In good faith",
    usage: "Genuine, authentic, without deception.",
    category: "Legal"
  },
  {
    phrase: "De facto",
    translation: "In fact / in reality",
    usage: "Something that exists in practice even if not officially recognized.",
    category: "Legal"
  },
  {
    phrase: "Per se",
    translation: "By itself / in itself",
    usage: "Something considered on its own, without reference to anything else.",
    category: "Legal"
  },
  {
    phrase: "Vice versa",
    translation: "With position turned",
    usage: "The other way around. The reverse is also true.",
    category: "Culture"
  },
  {
    phrase: "Status quo",
    translation: "The existing state of affairs",
    usage: "The current situation or condition that is accepted as normal.",
    category: "Government"
  },
  {
    phrase: "Pro bono",
    translation: "For the good",
    usage: "Professional work done voluntarily and without payment.",
    category: "Legal"
  },
  {
    phrase: "Habeas corpus",
    translation: "You shall have the body",
    usage: "Legal right requiring a person to be brought before a court.",
    category: "Legal"
  },
  {
    phrase: "Modus operandi",
    translation: "Method of operating",
    usage: "A particular way of doing something, especially a criminal's pattern.",
    category: "Legal"
  },
  {
    phrase: "Alma mater",
    translation: "Nourishing mother",
    usage: "The school, college, or university one attended.",
    category: "Education"
  },
  {
    phrase: "Per capita",
    translation: "By head",
    usage: "Per person. Used in statistics and economics.",
    category: "Economics"
  },
  {
    phrase: "In loco parentis",
    translation: "In the place of a parent",
    usage: "Legal responsibility of an organization to act as a parent would.",
    category: "Legal"
  },
  {
    phrase: "Caveat emptor",
    translation: "Let the buyer beware",
    usage: "The buyer is responsible for checking quality before purchase.",
    category: "Legal"
  },
  {
    phrase: "Carpe noctem",
    translation: "Seize the night",
    usage: "A nocturnal twist on carpe diem — make the most of the night.",
    category: "Philosophy"
  },
  {
    phrase: "Dum spiro, spero",
    translation: "While I breathe, I hope",
    usage: "South Carolina state motto. Hope endures as long as life does.",
    category: "Philosophy"
  },
  {
    phrase: "Fortuna favet fortibus",
    translation: "Fortune favors the brave",
    usage: "Courage attracts good luck. Encourages bold action.",
    category: "Military"
  },
  {
    phrase: "Ars longa, vita brevis",
    translation: "Art is long, life is short",
    usage: "From Hippocrates — mastery takes longer than a lifetime.",
    category: "Philosophy"
  },
  {
    phrase: "Vox populi",
    translation: "Voice of the people",
    usage: "Public opinion. The will of the common people.",
    category: "Government"
  },
  {
    phrase: "Veritas",
    translation: "Truth",
    usage: "Harvard's motto. The pursuit of truth above all.",
    category: "Education"
  },
  {
    phrase: "Lux et veritas",
    translation: "Light and truth",
    usage: "Yale's motto. Enlightenment through knowledge.",
    category: "Education"
  },
  {
    phrase: "Semper fidelis",
    translation: "Always faithful",
    usage: "US Marine Corps motto. Absolute loyalty and commitment.",
    category: "Military"
  },
  {
    phrase: "Mens sana in corpore sano",
    translation: "A healthy mind in a healthy body",
    usage: "From Juvenal — physical and mental health are intertwined.",
    category: "Philosophy"
  },
  {
    phrase: "Nil desperandum",
    translation: "Never despair",
    usage: "From Horace — never lose hope, no matter the circumstances.",
    category: "Philosophy"
  },
  {
    phrase: "Audentes fortuna iuvat",
    translation: "Fortune favors the bold",
    usage: "From Virgil's Aeneid. Bold action is rewarded.",
    category: "Military"
  },
  {
    phrase: "Nunc aut numquam",
    translation: "Now or never",
    usage: "A call to immediate action — the moment won't come again.",
    category: "Philosophy"
  },
  {
    phrase: "Aut viam inveniam aut faciam",
    translation: "I will either find a way or make one",
    usage: "Attributed to Hannibal crossing the Alps. Relentless determination.",
    category: "Military"
  },
  {
    phrase: "Felix culpa",
    translation: "Happy fault / fortunate fall",
    usage: "A mistake that leads to a greater good. From Augustine's theology.",
    category: "Theology"
  },
  {
    phrase: "Gloria in excelsis",
    translation: "Glory in the highest",
    usage: "Christian hymn of praise. Also the title of Bach's famous mass.",
    category: "Theology"
  },
  {
    phrase: "Fiat lux",
    translation: "Let there be light",
    usage: "From Genesis. Used by many universities as a motto of knowledge.",
    category: "Theology"
  },
  {
    phrase: "Pax Romana",
    translation: "Roman peace",
    usage: "The long period of relative peace within the Roman Empire (27 BC – 180 AD).",
    category: "History"
  },
  {
    phrase: "Ora et labora",
    translation: "Pray and work",
    usage: "Benedictine monastic motto — balance of spiritual and physical labor.",
    category: "Theology"
  },
  {
    phrase: "In absentia",
    translation: "In absence",
    usage: "Legal term — proceedings conducted without the person present.",
    category: "Legal"
  }
];
