import zxcvbn from 'zxcvbn';
import { WORDS } from './words.js';

// Longer input is cut here because the pattern search slows down sharply.
const MAX_LENGTH = 100;

const poolSize = (password) => {
  let pool = 0;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/\d/.test(password)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(password)) pool += 33;
  return pool;
};

const REASONS = {
  common: 'It contains a password that many people use.',
  name: 'It contains a common name.',
  word: 'It contains ordinary words, which are quick to guess.',
  spatial: 'It follows a pattern on the keyboard.',
  repeat: 'It repeats the same characters.',
  sequence: 'It has a simple run, such as abc or 123.',
  date: 'It contains a date or a year.',
  short: 'It’s short. Use at least 14 characters.',
};

const wordSet = new Set(WORDS);

// The strength of a passphrase made of listed words, or null if it isn't one.
// Each word is one pick from the list, and a repeated separator counts once.
const passphraseBits = (password) => {
  const parts = password.match(/[A-Z]?[a-z]+|[^a-zA-Z]+/g) || [];
  if (parts.join('') !== password) return null;
  const words = parts.filter((part) => /[a-z]/.test(part));
  if (words.length < 3 || !words.every((word) => wordSet.has(word.toLowerCase()))) return null;
  const marks = new Set(parts.filter((part) => !/[a-z]/.test(part)));
  const markBits = [...marks].join('').length * Math.log2(43);
  return new Set(words).size * Math.log2(WORDS.length) + markBits;
};

const reasonFor = (match) => {
  if (match.pattern === 'dictionary') {
    if (match.token.length < 4) return null;
    if (match.dictionary_name === 'passwords') return 'common';
    return match.dictionary_name.includes('name') ? 'name' : 'word';
  }
  if (match.pattern === 'regex' || /^(19|20)\d\d$/.test(match.token)) return 'date';
  return REASONS[match.pattern] ? match.pattern : null;
};

// Finds words and patterns first, then counts whatever is left as random.
export const checkPassword = (raw) => {
  const password = raw.slice(0, MAX_LENGTH);
  const perCharacter = Math.log2(poolSize(password));
  const found = new Set();
  let bits = 0;
  for (const match of zxcvbn(password).sequence) {
    const random = match.token.length * perCharacter;
    if (match.pattern === 'bruteforce') {
      bits += random;
      continue;
    }
    bits += Math.min(random, Math.log2(Math.max(match.guesses, 1)));
    found.add(reasonFor(match));
  }
  bits = Math.min(bits, passphraseBits(password) ?? bits);
  if (password.length < 14) found.add('short');
  found.delete(null);
  return { bits, reasons: [...found].map((key) => REASONS[key]) };
};
