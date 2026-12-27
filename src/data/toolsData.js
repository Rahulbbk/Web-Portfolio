export const challengeMeta = {
  totalDays: 100,
  currentDay: 2,
  targetMilestone: 'Day 30: 30 Tools • 60 Videos • First Paying Customer'
}

/**
 * Daily tools registry for RigelSpur — 100 Days, 100 Tools.
 * Update this list each day as a tool moves:
 *   Planned -> In Progress -> Deployed -> Completed
 */
export const dailyTools = [
  {
    day: 1,
    slug: 'day-01-cleanpaste',
    name: 'CleanPaste — Text Cleaner',
    status: 'Completed',
    category: 'Writing & SEO',
    problem:
      'Strips ChatGPT Markdown, broken PDF line wraps, HTML tags, smart quotes, and invisible zero-width Unicode (U+200B, U+00A0, BOM) in one click.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS'],
    liveUrl: 'https://rahulbbk.github.io/100-days-100-tools/tools/day-01-cleanpaste/',
    sourceUrl: 'https://github.com/Rahulbbk/100-days-100-tools/tree/main/tools/day-01-cleanpaste',
    highlight: 'Hidden Unicode Inspector + 5 Smart Presets'
  },
  {
    day: 2,
    slug: 'day-02-wordpulse',
    name: 'WordPulse — Word & Script Counter',
    status: 'Deployed',
    category: 'Writing & SEO',
    problem:
      'Counts words, Google SERP title pixel width (~600px), Instagram/YouTube/LinkedIn/X cutoffs, readability, and 150 WPM Shorts script pacing.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS'],
    liveUrl: 'https://rahulbbk.github.io/100-days-100-tools/tools/day-02-wordpulse/',
    sourceUrl: 'https://github.com/Rahulbbk/100-days-100-tools/tree/main/tools/day-02-wordpulse',
    highlight: 'Google Pixel Width + 150 WPM Shorts Timer'
  },
  {
    day: 3,
    slug: 'day-03-case-converter',
    name: 'Case Converter',
    status: 'Planned',
    category: 'Developer & Text',
    problem:
      'Instant switching between camelCase, snake_case, Title Case, kebab-case, and Sentence case.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS'],
    liveUrl: '',
    sourceUrl: '',
    highlight: 'Planned'
  },
  {
    day: 4,
    slug: 'day-04-qr-generator',
    name: 'QR Code Generator',
    status: 'Planned',
    category: 'Marketing & Utility',
    problem:
      'Privacy-first SVG/PNG QR codes for URLs, Wi-Fi, and contacts with no expiring redirects.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS'],
    liveUrl: '',
    sourceUrl: '',
    highlight: 'Planned'
  },
  {
    day: 5,
    slug: 'day-05-json-formatter',
    name: 'JSON Formatter & Validator',
    status: 'Planned',
    category: 'Developer & Text',
    problem:
      'Beautify, minify, validate syntax errors, and inspect JSON trees 100% client-side.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS'],
    liveUrl: '',
    sourceUrl: '',
    highlight: 'Planned'
  }
]
