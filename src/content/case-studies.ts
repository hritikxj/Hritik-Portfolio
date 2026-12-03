type Artwork = {
  file: string;
  alt: string;
  width: number;
  height: number;
};

type Feature = {
  title: string;
  copy: string;
  artwork: Artwork;
};

type CaseStudy = {
  slug: string;
  title: string;
  category: 'Branding' | 'UI/UX' | 'Illustrations';
  discipline: string;
  summary: string;
  stack?: readonly string[];
  /** Replaces the standard build note when a project was made another way. */
  build?: { lead: string; text: string; tools?: readonly string[] };
  /** The public address, for projects people can open and use. */
  live?: { href: string; label: string };
  theme: 'pine' | 'gold' | 'indigo' | 'print' | 'lab' | 'peach' | 'desktop' | 'mobile';
  cover?: string;
  hero: Artwork;
  companion?: Artwork;
  features: readonly Feature[];
  note?: string;
  /** Stem of a looping product video in /public/videos, shown in place of the hero images. */
  video?: { name: string; label: string };
};

const artwork = (file: string, alt: string, width: number, height: number): Artwork => ({ file, alt, width, height });

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'tree-of-design',
    video: { name: 'tree-of-design', label: 'Tree of Design growing, opening terms, searching and tracing a route between two of them' },
    title: 'Tree of Design',
    category: 'UI/UX',
    discipline: 'Interactive tool · Web',
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas 2D', 'Node.js', 'Cloudflare Pages', 'Cloudflare Web Analytics'],
    build: {
      lead: 'Live web tool.',
      text: 'The idea, direction and product decisions are mine. I designed and directed it, and built it with AI: Claude Code wrote the code and the learning cards.',
      tools: ['Claude Code'],
    },
    live: { href: 'https://treeofdesign.pages.dev', label: 'treeofdesign.pages.dev' },
    summary: 'An interactive 3D tree of 590 design terms. Open any one to learn it and see what it connects to.',
    theme: 'desktop',
    hero: artwork('overview.webp', 'Tree of Design in full, with foundations in the roots and topics in the branches', 1600, 1000),
    features: [
      {
        title: 'From a web to a tree',
        copy: 'The first version was a web in fifteen colours, and every dot competed for attention. I changed it to a tree: foundations in the roots, disciplines on the trunk, topics in the branches. Connections stay hidden until you ask for them.',
        artwork: artwork('first-version.webp', 'The first version, a web of design terms in many colours', 1600, 1000),
      },
      {
        title: 'One term, its neighbours',
        copy: 'Opening a term dims the tree and lights up its connections. The card explains what it is, why it matters and how it is used, then gives a reason for each link.',
        artwork: artwork('kerning.webp', 'Kerning selected, with blue threads to related terms and its learning card', 1600, 1000),
      },
      {
        title: 'See it, then read it',
        copy: 'Some ideas are quicker to see than to read, so 47 terms have a small demo. On Contrast, a slider changes the text and shows its WCAG ratio.',
        artwork: artwork('contrast.webp', 'The Contrast card with its slider showing a live contrast ratio', 1600, 1000),
      },
      {
        title: 'How are these related?',
        copy: 'Pick two terms and the tool traces a route between them. Kerning reaches Bauhaus through Wordmark, Logo, Paul Rand and Modernism.',
        artwork: artwork('path.webp', 'A route from Kerning to Bauhaus traced across the tree and listed in the card', 1600, 1000),
      },
      {
        title: 'Names you can tap',
        copy: 'On a phone, tapping a name opened the nearest topic. Names are now targets themselves, and Back returns to the same zoom and angle. In emulated touch tests, a tap on a name went from 0 of 24 correct to 22 of 22.',
        artwork: artwork('phone.webp', 'Three phone screens: the whole tree, the Kerning card and the Browse list', 1600, 1000),
      },
    ],
    note: 'Which terms count as foundations is an editorial choice. The cards were fact-checked with AI, not by an outside expert.',
  },
  {
    slug: 'farebird',
    video: { name: 'farebird', label: 'Farebird running on Android: refreshing fares, opening a route and its departures' },
    title: 'Farebird',
    category: 'UI/UX',
    discipline: 'Product design · Android',
    stack: ['Java', 'Android SDK', 'JobScheduler'],
    summary: 'I designed Farebird to watch a saved intercity bus trip and alert me when the fare fits my budget.',
    theme: 'pine',
    hero: artwork('fare-details.webp', 'Farebird route details showing a Delhi–Jaipur fare and a compact price history chart', 520, 1127),
    companion: artwork('add-route.webp', 'Farebird form for saving a route, date and price alert', 520, 1127),
    features: [
      {
        title: 'Set the trip once',
        copy: 'The route form keeps quick date choices and the full calendar in one place. Set a spending limit and leave the app to check for changes.',
        artwork: artwork('calendar.webp', 'An expanded calendar inside the Farebird route form', 520, 1098),
      },
      {
        title: 'See the fare in context',
        copy: 'A compact trend sits below the current fare, so a traveller can see what changed without opening a separate screen.',
        artwork: artwork('fare-details.webp', 'Current fare with its recent history on the same card', 520, 1127),
      },
      {
        title: 'Open the matching departure',
        copy: 'The alert leads to the departure that triggered it, saving the traveller from searching for the bus again.',
        artwork: artwork('matching-departure.webp', 'Matching departure in the controlled Farebird demonstration', 520, 1127),
      },
    ],
    note: 'I tested the flow on Android. The matching-departure capture uses a controlled fare feed.',
  },
  {
    slug: 'seekh-saathi',
    video: { name: 'seekh-saathi', label: 'Seekh Saathi moving from the class list to reading, recording and the practice plan' },
    title: 'Seekh Saathi',
    category: 'UI/UX',
    discipline: 'Web prototype · Product UI',
    summary: 'A web prototype that helps teachers run short reading and maths checks on a shared device and decide what pupils should practise next.',
    theme: 'gold',
    hero: artwork('class-list.webp', 'Seekh Saathi web app showing the class roster, subject switch and next reading check', 1360, 900),
    features: [
      {
        title: 'Give the pupil one task',
        copy: 'The reading screen shows a short passage and keeps teacher tools out of the way. A line guide is available when useful.',
        artwork: artwork('reading.webp', 'Pupil view with a reading prompt and a line-guide control', 1360, 900),
      },
      {
        title: 'Record the result',
        copy: 'The teacher records how much help the pupil needed and saves the result from a separate screen.',
        artwork: artwork('record.webp', 'Teacher view for recording the result of a reading check', 1360, 900),
      },
      {
        title: 'Plan the next session',
        copy: 'Saved checks suggest practice groups. The teacher can review and adjust the plan before using it.',
        artwork: artwork('practice-plan.webp', 'Practice plan populated with suggested groups using the fictional sample roster', 1360, 900),
      },
      {
        title: 'Teach in the class’s language',
        copy: 'One menu switches the interface and the tasks together. The same practice plan reads in Hindi here, and in Bengali or Tamil, all offline.',
        artwork: artwork('practice-plan-hindi.webp', 'The practice plan in Hindi, with the same suggested groups and activities', 1360, 900),
      },
    ],
  },
  {
    slug: 'ajji-kairuchi',
    title: 'Ajji KaiRuchi',
    category: 'Illustrations',
    discipline: 'Character illustration',
    summary: 'Ajji and her granddaughter, drawn as the characters for a South Indian snack brand. The pair lead the front of every pack in the range.',
    theme: 'indigo',
    hero: artwork('illustration-desk.webp', 'The Ajji and granddaughter illustration on an iPad, on a wooden desk beside chakli and filter coffee', 1448, 1086),
    features: [
      {
        title: 'Two poses, one character',
        copy: 'Ajji hugs her granddaughter over a plate on a banana leaf, then stands at a wooden pestle and mortar. Round glasses, a silver bun and a teal sari keep her recognisable in both.',
        artwork: artwork('characters.webp', 'Ajji hugging her granddaughter, and Ajji standing at a wooden pestle and mortar', 2810, 2345),
      },
      {
        title: 'On the front of the pack',
        copy: 'On the final pouch, the hug is the first thing you see, above the product name.',
        artwork: artwork('village.webp', 'A hand holding the red Classic Chakli pouch in a village lane at golden hour', 1448, 1086),
      },
      {
        title: 'Across the range',
        copy: 'Every flavour carries the same illustration. Only the pack colour changes: red for Classic Chakli, green for Spicy Nippattu, blue for Crunchy Kodbale.',
        artwork: artwork('range.webp', 'Red, green and blue Ajji KaiRuchi pouches on a banana leaf with chakli, nippattu and kodbale', 1448, 1086),
      },
    ],
  },
  {
    slug: 'byraam-realty',
    title: 'Byraam Realty',
    category: 'Illustrations',
    discipline: 'Illustration · Bengaluru',
    summary: 'An illustrated panorama of Bengaluru for Byraam Realty, bringing landmarks, street stalls, and everyday encounters into one scene.',
    theme: 'print',
    hero: artwork('panorama.webp', 'Bengaluru panorama with a glasshouse, temple, roadside café, and flower stall', 1600, 800),
    features: [
      {
        title: 'From linework to colour',
        copy: 'The line drawing establishes the skyline and street scenes before the final palette brings the foreground forward.',
        artwork: artwork('sketch.webp', 'Black-and-white line drawing of the Bengaluru panorama', 1600, 800),
      },
      {
        title: 'The street-level details',
        copy: 'A café table, a flower vendor, and a father lifting his daughter give the scene a sense of daily life.',
        artwork: artwork('detail.webp', 'Close-up of the café, father and child, and flower vendor', 900, 580),
      },
    ],
  },
  {
    slug: 'clarity-labs',
    title: 'Clarity Labs',
    category: 'Branding',
    discipline: 'Brand guidelines · Packaging',
    summary: 'I designed the Clarity Labs brand guidelines and the bottle label and carton for SWITCH.',
    theme: 'lab',
    hero: artwork('bottle.webp', 'SWITCH bottle mockup with a cyan label detail in a dark laboratory setting', 1600, 900),
    features: [],
  },
  {
    slug: 'og-kombucha',
    title: 'OG Kombucha',
    category: 'Branding',
    discipline: 'Packaging · Beverage',
    summary: 'I designed a label system for three OG Kombucha flavours. Peach led the exploration, from the bottle silhouette to the butterfly and coral palette.',
    theme: 'peach',
    cover: 'peach-cover.webp',
    hero: artwork('still-life.webp', 'Packaging mockup of two Peach OG Kombucha bottles with peaches and stone blocks', 1536, 1024),
    features: [
      {
        title: 'The Peach label',
        copy: 'The butterfly sits on the bottle’s shoulder, with a cream field giving the wordmark room on the front.',
        artwork: artwork('front-label.webp', 'Front-panel Peach Kombucha label from the Illustrator working file', 977, 1500),
      },
      {
        title: 'The sunburst variation',
        copy: 'A radial pattern behind the wordmark adds movement to the cream panel.',
        artwork: artwork('sunburst-label.webp', 'Peach label variation with fine red rays around the central wordmark', 750, 1153),
      },
      {
        title: 'A red studio concept',
        copy: 'The studio mockup shows how a solid red label changes the bottle’s presence.',
        artwork: artwork('studio-variation.webp', 'Studio mockup of the red Peach Kombucha bottle label variation', 900, 1600),
      },
    ],
  },
  {
    slug: 'fino',
    title: 'Fino',
    category: 'UI/UX',
    discipline: 'Product UI · macOS',
    stack: ['Swift', 'SwiftUI', 'AppKit', 'WebKit'],
    summary: 'A visual reference browser for artists, designers, and photographers who remember an image before they remember its filename.',
    theme: 'desktop',
    hero: artwork('gallery.webp', 'Fino’s gallery open to a folder of Vincent van Gogh paintings and drawings', 1600, 1025),
    features: [
      {
        title: 'Find a reference by what you remember',
        copy: 'Scan the adjustable grid for a shape or composition. When a colour is what you remember, use a colour filter to narrow down the gallery alongside search and file type.',
        artwork: artwork('artwork-detail.webp', 'Detail of the Van Gogh gallery showing paintings and sketches in the same grid', 1246, 616),
      },
      {
        title: 'Keep useful references close',
        copy: 'Favourite a reference as you browse, preview it at a larger size, or drag the original into another design app. A photographer can compare images in the grid, then check the size and colour profile of a promising file.',
        artwork: artwork('reference-grid.webp', 'Detail of the Van Gogh reference folder with figure studies, flowers, and landscapes', 1250, 597),
      },
    ],
    note: 'The gallery shows a Vincent van Gogh reference collection.',
  },
  {
    slug: 'fileshuttle',
    video: { name: 'fileshuttle', label: 'File Shuttle’s transfer screen and its connection help' },
    title: 'File Shuttle',
    category: 'UI/UX',
    discipline: 'Product UI · Android',
    stack: ['Java', 'Android SDK', 'USB Host API', 'ADB', 'Gradle'],
    summary: 'An Android utility for copying or moving files directly between two phones over USB.',
    theme: 'mobile',
    hero: artwork('setup.webp', 'File Shuttle screen with connection, file selection and copy or move controls', 520, 1127),
    features: [
      {
        title: 'Make the connection visible',
        copy: 'The status indicator distinguishes a disconnected phone from a connected receiver. Connection help is available beside the main action.',
        artwork: artwork('help.webp', 'File Shuttle connection help displayed over the transfer screen', 520, 1127),
      },
      {
        title: 'Separate copy from move',
        copy: 'Copy keeps the originals. Move removes a source file only after verifying the received copy.',
        artwork: artwork('setup.webp', 'Copy and Move options with an explanation of what happens to the original files', 520, 1127),
      },
    ],
  },
  {
    slug: 'typehaus',
    video: { name: 'typehaus', label: 'Typehaus comparing a font library and opening a specimen' },
    title: 'Typehaus',
    category: 'UI/UX',
    discipline: 'Product UI · macOS',
    stack: ['Swift', 'SwiftUI', 'AppKit', 'Core Text'],
    summary: 'A font browser for comparing typefaces with your own words, then looking closely at the one that fits.',
    theme: 'desktop',
    hero: artwork('library.webp', 'Typehaus 2.0 showing a sample font library alongside its details panel', 1600, 910),
    features: [
      {
        title: 'Compare in context',
        copy: 'A shared sample makes typefaces easier to compare. Search and format filters help narrow larger libraries.',
        artwork: artwork('library.webp', 'Typehaus specimen list displaying the same sample text in different typefaces', 1600, 910),
      },
      {
        title: 'Inspect a specimen',
        copy: 'The details panel keeps the glyphs and font actions close to the specimen, with variable controls when the font supports them.',
        artwork: artwork('specimen.webp', 'Close-up of the Typehaus specimen and glyph controls', 748, 1370),
      },
    ],
  },
  {
    slug: 'digital-buddy',
    video: { name: 'digital-buddy', label: 'Digital Buddy onboarding through to its first chat' },
    title: 'Digital Buddy',
    category: 'UI/UX',
    discipline: 'Product UI · Android',
    stack: ['Kotlin', 'Jetpack Compose', 'Android NDK', 'llama.cpp'],
    summary: 'An Android AI companion with on-device chat and controls for what it remembers and when it checks in.',
    theme: 'mobile',
    hero: artwork('welcome.webp', 'Digital Buddy welcome screen introducing the local-first experience', 520, 1127),
    companion: artwork('preferences.webp', 'Digital Buddy onboarding with memory and follow-up controls', 520, 1127),
    features: [
      {
        title: 'Set the companion’s identity',
        copy: 'Name, pronouns, and personality can be set independently when creating the companion.',
        artwork: artwork('companion.webp', 'Companion setup with name, gender, pronouns and personality fields', 520, 1127),
      },
      {
        title: 'Choose how it runs',
        copy: 'The offline option uses a model imported onto the phone. Online mode can be configured separately in Settings.',
        artwork: artwork('local.webp', 'Model setup screen with an option to import a local model', 520, 1127),
      },
      {
        title: 'Start with an empty space',
        copy: 'The chat opens with access to memories, activity, and settings. The welcome state explains how to enable a model before the first conversation.',
        artwork: artwork('chat.webp', 'Fresh Digital Buddy chat screen with navigation for memories, activity and settings', 520, 1127),
      },
      {
        title: 'Keep check-ins on your terms',
        copy: 'The Activity screen explains when the companion may reach out, with one tap to snooze it for a day or pause everything.',
        artwork: artwork('activity.webp', 'Digital Buddy Activity screen with Snooze 24h, Pause all and Prepare fresh messages controls', 520, 1127),
      },
    ],
  },
];
