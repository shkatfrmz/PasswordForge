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

export const WORDS = [
  'able', 'above', 'absent', 'acorn', 'across', 'actor', 'acute', 'adapt', 'adobe', 'adult',
  'after', 'again', 'agent', 'agree', 'album', 'alibi', 'alley', 'alloy', 'alpha', 'alter',
  'amuse', 'angel', 'angle', 'apart', 'apple', 'apron', 'arbor', 'arena', 'arise', 'arrow',
  'aspen', 'atlas', 'attic', 'audio', 'award', 'awful', 'axiom', 'azure', 'badge', 'bagel',
  'baker', 'balmy', 'banjo', 'barge', 'basic', 'batch', 'beach', 'begin', 'bench', 'berry',
  'beverly', 'birth', 'bland', 'blank', 'bleak', 'bleed', 'blink', 'block', 'bloom', 'bluff',
  'blunt', 'board', 'boast', 'bogus', 'boost', 'bounce', 'bound', 'brand', 'brawl', 'bread',
  'brick', 'bride', 'bring', 'broil', 'brook', 'broom', 'brown', 'brush', 'buddy', 'build',
  'bulge', 'bunch', 'bunny', 'bureau', 'burlap', 'cabin', 'cable', 'cacao', 'cactus', 'caddy',
  'calico', 'call', 'camel', 'canal', 'candy', 'cargo', 'carol', 'carve', 'caste', 'catch',
  'cavern', 'cedar', 'celery', 'chain', 'chalk', 'chant', 'chart', 'chase', 'cheek', 'chick',
  'chill', 'chime', 'choir', 'chord', 'chunk', 'civic', 'civil', 'claim', 'clamp', 'clash',
  'clasp', 'clay', 'cleat', 'cliff', 'climb', 'clock', 'closet', 'cloud', 'clover', 'clown',
  'coast', 'cobra', 'cocoa', 'coffee', 'colon', 'comet', 'comic', 'coral', 'couch', 'cove',
  'coyote', 'crank', 'crate', 'crawl', 'cream', 'crest', 'crisp', 'croak', 'crumb', 'crust',
  'crypto', 'cubic', 'curly', 'cycle', 'cynic', 'daily', 'dairy', 'dance', 'dandy', 'dart',
  'dash', 'daunt', 'dawn', 'debut', 'decay', 'decoy', 'delta', 'deluxe', 'depth', 'derive',
  'dice', 'dingo', 'dirty', 'dive', 'dodge', 'doom', 'dough', 'dove', 'draft', 'dragon',
  'drain', 'dream', 'dress', 'drum', 'duck', 'duplex', 'dusk', 'dusty', 'duty', 'dwell',
  'eager', 'eagle', 'easel', 'east', 'echo', 'elbow', 'elder', 'ember', 'empty', 'enemy',
  'engine', 'enjoy', 'entry', 'epoch', 'equal', 'erase', 'escape', 'estate', 'even', 'exact',
  'extra', 'fable', 'faint', 'fairy', 'falcon', 'fancy', 'feast', 'fence', 'ferry', 'fever',
  'fiber', 'field', 'fierce', 'final', 'first', 'fiscal', 'fixed', 'flame', 'flank', 'flash',
  'flint', 'flock', 'flora', 'flour', 'flute', 'foam', 'focus', 'force', 'forge', 'forum',
  'fossil', 'fount', 'fraud', 'fresh', 'frost', 'frown', 'fruit', 'fudge', 'fuzzy', 'gauge',
  'gecko', 'genie', 'genus', 'ghost', 'giant', 'glade', 'glare', 'glass', 'globe', 'gloss',
  'glove', 'gnome', 'goose', 'gorge', 'grape', 'gravel', 'great', 'green', 'grill', 'groan',
  'grove', 'growl', 'guava', 'guess', 'guide', 'guitar', 'gully', 'habit', 'hamlet', 'harbor',
  'harsh', 'haste', 'haven', 'hawk', 'hazel', 'heath', 'heaven', 'hello', 'herd', 'hippo',
  'hockey', 'hollow', 'honey', 'hood', 'hoof', 'horizon', 'horn', 'hound', 'house', 'humble',
  'hunter', 'icebox', 'ideal', 'image', 'impala', 'index', 'inner', 'iron', 'island', 'ivory',
  'jade', 'jaunt', 'javelin', 'jazz', 'jelly', 'jerky', 'jewel', 'joint', 'joker', 'jolly',
  'judge', 'juice', 'jungle', 'junk', 'kayak', 'kebab', 'kelp', 'kernel', 'ketch', 'kilo',
  'kiosk', 'kitty', 'knack', 'knight', 'koala', 'kombu', 'lager', 'lamb', 'lament', 'laptop',
  'lark', 'laser', 'launch', 'lavish', 'league', 'ledge', 'lemon', 'lentil', 'level', 'light',
  'lilac', 'limbo', 'limer', 'linen', 'linger', 'lion', 'literal', 'livid', 'lobster', 'local',
  'logic', 'loll', 'lunar', 'lunch', 'lunge', 'luxury', 'lynx', 'macro', 'magma', 'maize',
  'mango', 'maple', 'marble', 'marina', 'mars', 'marsh', 'mason', 'math', 'mellow', 'melon',
  'mentor', 'mercy', 'merry', 'metal', 'micro', 'midge', 'mimic', 'minty', 'mirth', 'mobius',
  'moist', 'monkey', 'mosaic', 'motel', 'motor', 'motto', 'mound', 'mural', 'mussel', 'mystic',
  'nabla', 'nacho', 'nano', 'nape', 'narwhal', 'native', 'nectar', 'neon', 'nephew', 'niche',
  'nickle', 'nimble', 'noble', 'noise', 'noodle', 'north', 'notch', 'novel', 'nymph', 'oak',
  'oasis', 'ocean', 'octave', 'often', 'olive', 'omega', 'onion', 'orbit', 'organ', 'otter',
  'ounce', 'outer', 'oxide', 'oxygen', 'oyster', 'paddle', 'page', 'panda', 'panel', 'papaya',
  'parade', 'parka', 'pastel', 'patio', 'peach', 'pearl', 'pebble', 'pecan', 'pepper', 'phase',
  'phoenix', 'piano', 'pickle', 'pilot', 'pixel', 'placid', 'plant', 'plasma', 'plaza', 'plume',
  'pocket', 'poetry', 'polar', 'pollen', 'poncho', 'poppy', 'porch', 'primer', 'prism', 'prose',
  'puddle', 'puppy', 'puzzle', 'quail', 'quart', 'quench', 'quilt', 'quota', 'rabbit', 'radar',
  'rally', 'ranch', 'raven', 'razor', 'rebel', 'realm', 'recluse', 'recycle', 'reef', 'regal',
  'relish', 'rhino', 'rhythm', 'rick', 'ridge', 'rime', 'rival', 'robin', 'rock', 'rose',
  'ruby', 'rugged', 'sable', 'saddle', 'safari', 'sail', 'salmon', 'salsa', 'sandal', 'satchel',
  'savory', 'scale', 'scout', 'scythe', 'second', 'shale', 'shark', 'sheep', 'shield', 'shimmer',
  'shrub', 'sierra', 'signal', 'silver', 'siren', 'skill', 'slate', 'sleet', 'sloop', 'smile',
  'smooth', 'snail', 'snow', 'soap', 'solar', 'solid', 'song', 'sorbet', 'spark', 'sparrow',
  'sphere', 'spire', 'splash', 'spring', 'spruce', 'squash', 'stag', 'stamp', 'stark', 'steel',
  'sting', 'stork', 'stout', 'strand', 'stream', 'stripe', 'stroll', 'stump', 'sunny', 'swan',
  'swift', 'swoop', 'tahoe', 'tiger', 'timber', 'titan', 'toast', 'toboggan', 'torch', 'tornado',
  'towel', 'trail', 'treasure', 'truce', 'tulip', 'tundra', 'turtle', 'twilight', 'umbrella',
  'uncle', 'unity', 'upper', 'urban', 'usher', 'utopia', 'vanish', 'vault', 'vector', 'velvet',
  'venue', 'verge', 'vessel', 'vigor', 'viper', 'violet', 'vista', 'vivid', 'vocal', 'volcano',
  'vortex', 'waddle', 'walrus', 'walnut', 'wave', 'weaver', 'weep', 'whale', 'wharf', 'willow',
  'wisdom', 'wizard', 'wolf', 'wombat', 'wonder', 'worry', 'yacht', 'yeti', 'yield', 'yodel',
  'yolk', 'yonder', 'zany', 'zebra', 'zenith', 'zephyr', 'zesty', 'zinc', 'zipper', 'zodiac',
  'zone',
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
    words: 5,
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

export const entropyBits = (password) => {
  let pool = 1;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/\d/.test(password)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(password)) pool += 33;
  return Math.floor(password.length * Math.log2(pool));
};

export const strengthOf = (password) => {
  const bits = entropyBits(password);
  if (bits < 28) return { label: 'Weak', level: 0, bits };
  if (bits < 60) return { label: 'Fair', level: 1, bits };
  if (bits < 96) return { label: 'Good', level: 2, bits };
  return { label: 'Strong', level: 3, bits };
};

export const types = {
  random: generateRandom,
  pin: generatePin,
  passphrase: generatePassphrase,
  hex: generateHex,
  pronounceable: generatePronounceable,
  username: generateUsername,
};