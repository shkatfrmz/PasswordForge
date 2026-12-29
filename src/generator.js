import { WORDS } from './words.js';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{}<>?/~';
const AMBIGUOUS = /[Il1O0o]/g;
const SIMILAR = /[iIl1LoO0o]/g;

export const ADJECTIVES = [
  'amber', 'bold', 'brave', 'bright', 'calm', 'civic', 'coral', 'cosmic', 'crisp', 'cryptic',
  'curious', 'daring', 'dizzy', 'eager', 'elegant', 'fancy', 'fierce', 'fleet', 'frosty', 'gentle',
  'golden', 'grand', 'gravel', 'happy', 'hazel', 'hollow', 'humble', 'ivory', 'jolly', 'jovial',
  'keen', 'lively', 'lunar', 'lush', 'massive', 'meadow', 'merry', 'misty', 'noble', 'nova',
  'pearl', 'placid', 'plush', 'polite', 'primal', 'proud', 'quiet', 'rapid', 'rustic', 'silver',
  'sleek', 'solar', 'spark', 'sunny', 'swift', 'tangy', 'tidy', 'vivid', 'witty', 'zen',
];

export const NOUNS = [
  'antler', 'anchor', 'badger', 'bamboo', 'beacon', 'bear', 'bison', 'blossom', 'boron', 'breeze',
  'cardinal', 'cedar', 'cheetah', 'clover', 'comet', 'coral', 'coyote', 'crane', 'cypress', 'dolphin',
  'eagle', 'ember', 'falcon', 'ferret', 'fossil', 'falcon', 'fountain', 'gazelle', 'glacier', 'gorilla',
  'guitar', 'harbor', 'heron', 'hummingbird', 'ibex', 'jaguar', 'jasmine', 'kangaroo', 'lagoon', 'lemur',
  'lotus', 'lynx', 'mango', 'marble', 'monsoon', 'mosaic', 'nebula', 'oasis', 'orchid', 'otter',
  'panda', 'panther', 'pebble', 'photon', 'pillar', 'pixel', 'plasma', 'plum', 'porpoise', 'quartz',
  'raven', 'reef', 'rhino', 'riverbed', 'saffron', 'salmon', 'sapphire', 'savanna', 'shark', 'sparrow',
  'statue', 'summit', 'talc', 'tangerine', 'taupe', 'thunder', 'toboggan', 'torch', 'tundra', 'turtle',
  'valley', 'walrus', 'whale', 'willow', 'wombat', 'yacht', 'zephyr', 'zinc', 'zircon', 'zodiac',
];

const SYLLABLE_STARTS = [
  'ba', 'be', 'bi', 'bo', 'bu', 'ca', 'ce', 'ci', 'co', 'cu',
  'da', 'de', 'di', 'do', 'du', 'fa', 'fe', 'fi', 'fo', 'fu',
  'ga', 'ge', 'gi', 'go', 'gu', 'ha', 'he', 'hi', 'ho', 'hu',
  'ja', 'je', 'ji', 'jo', 'ju', 'ka', 'ke', 'ki', 'ko', 'ku',
  'la', 'le', 'li', 'lo', 'lu', 'ma', 'me', 'mi', 'mo', 'mu',
  'na', 'ne', 'ni', 'no', 'nu', 'pa', 'pe', 'pi', 'po', 'pu',
  'ra', 're', 'ri', 'ro', 'ru', 'sa', 'se', 'si', 'so', 'su',
  'ta', 'te', 'ti', 'to', 'tu', 'va', 've', 'vi', 'vo', 'vu',
  'wa', 'we', 'wi', 'wo', 'wu', 'za', 'ze', 'zi', 'zo', 'zu',
];

const SYLLABLE_ENDS = [
  'ba', 'be', 'bo', 'da', 'de', 'do', 'fa', 'fe', 'fo', 'ga',
  'ge', 'go', 'ha', 'he', 'ho', 'ja', 'je', 'jo', 'ka', 'ke',
  'ko', 'la', 'le', 'lo', 'ma', 'me', 'mo', 'na', 'ne', 'no',
  'pa', 'pe', 'po', 'ra', 're', 'ro', 'sa', 'se', 'so', 'ta',
  'te', 'to', 'va', 've', 'vo', 'za', 'ze', 'zo', 'sh', 'th',
  'ck', 'nd', 'mp', 'rk', 'rth', 'rb', 'rch', 'lch', 'nch', 'lsh',
];

const randomUint = (max) => {
  const range = max;
  const limit = Math.floor(0xffffffff / range) * range;
  let value;
  do {
    value = crypto.getRandomValues(new Uint32Array(1))[0];
  } while (value >= limit);
  return value % range;
};

const pick = (pool) => pool[randomUint(pool.length)];

const shuffle = (list) => {
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = randomUint(i + 1);
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list;
};

export const passwordOptions = () => ({
  random: {
    length: 16,
    upper: true,
    lower: true,
    digits: true,
    symbols: true,
    excludeAmbiguous: false,
    excludeSimilar: false,
  },
  pin: {
    length: 6,
    allowZeroStart: true,
    repeated: false,
  },
  passphrase: {
    words: 6,
    separator: '-',
    capitalize: false,
    includeNumber: false,
  },
  hex: {
    bytes: 16,
    uppercase: false,
  },
  pronounceable: {
    syllables: 6,
    capitalize: false,
    includeNumber: false,
  },
  username: {
    style: 'adjective-noun-number',
  },
});

export const generateRandom = (options) => {
  const selected = {
    upper: options.upper ? UPPER : '',
    lower: options.lower ? LOWER : '',
    digits: options.digits ? DIGITS : '',
    symbols: options.symbols ? SYMBOLS : '',
  };
  let pool = selected.upper + selected.lower + selected.digits + selected.symbols;
  if (options.excludeAmbiguous) pool = pool.replace(AMBIGUOUS, '');
  if (options.excludeSimilar) pool = pool.replace(SIMILAR, '');
  if (pool.length === 0) {
    pool = LOWER + DIGITS;
  }
  const sets = Object.values(selected).filter((s) => s.length > 0);
  let chars = [];
  for (const set of sets) {
    let setPool = set;
    if (options.excludeAmbiguous) setPool = setPool.replace(AMBIGUOUS, '');
    if (options.excludeSimilar) setPool = setPool.replace(SIMILAR, '');
    chars.push(setPool[randomUint(setPool.length)]);
  }
  while (chars.length < options.length) {
    chars.push(pick(pool));
  }
  if (chars.length > options.length) {
    chars = chars.slice(0, options.length);
  }
  return shuffle(chars).join('');
};

export const generatePin = (options) => {
  let pin = '';
  let last = null;
  while (pin.length < options.length) {
    const digit = String(randomUint(10));
    if (!options.repeated && digit === last) continue;
    pin += digit;
    last = digit;
  }
  if (!options.allowZeroStart && pin.startsWith('0')) {
    return generatePin(options);
  }
  return pin;
};

export const generateHex = (options) => {
  const bytes = crypto.getRandomValues(new Uint8Array(options.bytes));
  let hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  if (options.uppercase) hex = hex.toUpperCase();
  return hex;
};

export const generatePassphrase = (options) => {
  const words = [];
  for (let i = 0; i < options.words; i += 1) {
    let word = pick(WORDS);
    if (options.capitalize) {
      word = word.charAt(0).toUpperCase() + word.slice(1);
    }
    words.push(word);
  }
  if (options.includeNumber) {
    words.push(String(randomUint(10)));
  }
  return words.join(options.separator);
};

export const generatePronounceable = (options) => {
  let result = '';
  for (let i = 0; i < options.syllables; i += 1) {
    result += pick(SYLLABLE_STARTS) + pick(SYLLABLE_ENDS);
  }
  if (options.capitalize) {
    result = result.charAt(0).toUpperCase() + result.slice(1);
  }
  if (options.includeNumber) {
    const pos = randomUint(result.length + 1);
    result = result.slice(0, pos) + randomUint(10) + result.slice(pos);
  }
  return result;
};

export const generateUsername = (options) => {
  const style = options.style;
  if (style === 'adjective-noun') {
    return `${pick(ADJECTIVES)}${pick(NOUNS)}`;
  }
  if (style === 'adjective-noun-number') {
    return `${pick(ADJECTIVES)}${pick(NOUNS)}${randomUint(1000)}`;
  }
  if (style === 'noun-number') {
    return `${pick(NOUNS)}${randomUint(100)}`;
  }
  return `${pick(ADJECTIVES)}${pick(NOUNS)}${randomUint(1000)}`;
};

// How many strings of this length use at least one character from every set,
// because the generator always includes one of each.
const countRandom = (options) => {
  const clean = (set) => {
    let kept = set;
    if (options.excludeAmbiguous) kept = kept.replace(AMBIGUOUS, '');
    if (options.excludeSimilar) kept = kept.replace(SIMILAR, '');
    return kept.length;
  };
  const sizes = [
    options.upper && clean(UPPER),
    options.lower && clean(LOWER),
    options.digits && clean(DIGITS),
    options.symbols && clean(SYMBOLS),
  ].filter(Boolean);
  if (sizes.length === 0) return clean(LOWER + DIGITS) ** options.length;
  const pool = sizes.reduce((sum, size) => sum + size, 0);
  let total = 0;
  for (let skipped = 0; skipped < 2 ** sizes.length; skipped += 1) {
    const left = sizes.filter((_, i) => skipped & (2 ** i));
    const without = left.reduce((sum, size) => sum + size, 0);
    total += (left.length % 2 ? -1 : 1) * (pool - without) ** options.length;
  }
  return total;
};

// Strength comes from how a password was made, not from how it looks. Someone
// guessing a passphrase tries whole words, so its letters don't count.
export const bitsFor = (type, options) => {
  if (type === 'random') return Math.log2(countRandom(options));
  if (type === 'pin') {
    const first = options.allowZeroStart ? 10 : 9;
    return Math.log2(first) + (options.length - 1) * Math.log2(options.repeated ? 10 : 9);
  }
  if (type === 'passphrase') {
    return options.words * Math.log2(WORDS.length) + (options.includeNumber ? Math.log2(10) : 0);
  }
  if (type === 'hex') return options.bytes * 8;
  if (type === 'pronounceable') {
    const perSyllable = Math.log2(new Set(SYLLABLE_STARTS).size) + Math.log2(new Set(SYLLABLE_ENDS).size);
    return options.syllables * perSyllable + (options.includeNumber ? Math.log2(10) : 0);
  }
  // Usernames are public, so strength doesn't apply.
  return null;
};

export const rate = (bits) => {
  const whole = Math.floor(bits);
  if (whole < 28) return { label: 'Weak', level: 0, bits: whole };
  if (whole < 60) return { label: 'Fair', level: 1, bits: whole };
  if (whole < 96) return { label: 'Good', level: 2, bits: whole };
  return { label: 'Strong', level: 3, bits: whole };
};

export const types = {
  random: generateRandom,
  pin: generatePin,
  passphrase: generatePassphrase,
  hex: generateHex,
  pronounceable: generatePronounceable,
  username: generateUsername,
};