/**
 * Everything about you that appears on the site lives in this file.
 * Leave an optional link as '' and it stays hidden everywhere.
 */
export const profile = {
  name: 'Mohammad Esmaeili',
  role: 'PhD researcher in Computer Science',
  affiliation: 'University of Innsbruck, Austria',

  /** Top of the Home page. */
  welcome:
    'I’m a PhD researcher at the University of Innsbruck. I study how buildings can use less energy while keeping people comfortable. This is where I keep my papers and write about whatever I’m learning.',

  /** Top of the About page. */
  introduction:
    'I study how buildings can use less energy while keeping people comfortable. I work on reinforcement learning for heating, cooling, lighting, and automated blinds. Two questions guide my research. How can a controller learn from past operating data? And how can it respect comfort and safety limits when it takes action?',

  /** Used by search engines and link previews. */
  description:
    'Mohammad Esmaeili is a PhD researcher at the University of Innsbruck. He works on safe reinforcement learning for heating, cooling, lighting, and blinds in buildings.',

  email: 'mohammad.esmaeili@uibk.ac.at',

  links: {
    'Google Scholar': 'https://scholar.google.com/citations?user=TujUIbwAAAAJ&hl=en',
    LinkedIn: 'https://www.linkedin.com/in/mesmaeli/',
    // Optional. Hidden until you add a full https:// address.
    GitHub: '',
    ORCID: '',
  },

  /** Newest first. `note` is optional. */
  education: [
    {
      years: '2025–present',
      degree: 'PhD in Computer Science',
      institution: 'University of Innsbruck',
    },
    {
      years: '2020–2024',
      degree: 'MSc in Electrical Engineering, Control Systems',
      institution: 'Shiraz University',
      note: 'Thesis: Safe Reinforcement Learning for Mobile Robots',
    },
    {
      years: '2015–2020',
      degree: 'BSc in Electrical Engineering, Control Systems',
      institution: 'Shiraz University',
    },
  ] as { years: string; degree: string; institution: string; note?: string }[],

  /** One line under the title of the Notes page. */
  notesIntro: 'Things I am learning, reading, or thinking about.',

};

/** The links that have been filled in, in the order above. */
export const activeLinks = Object.entries(profile.links).filter(([, url]) => url !== '');
