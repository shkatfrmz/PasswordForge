import {
  passwordOptions,
  generateRandom,
  generatePin,
  generatePassphrase,
  generateHex,
  generatePronounceable,
  generateUsername,
  strengthOf,
} from './generator.js';

const TYPE_GENERATORS = {
  random: generateRandom,
  pin: generatePin,
  passphrase: generatePassphrase,
  hex: generateHex,
  pronounceable: generatePronounceable,
  username: generateUsername,
};

const $ = (selector) => document.querySelector(selector);

const state = {
  type: 'random',
  count: 5,
  masked: false,
  generated: [],
};

const strengthColors = ['var(--bad)', 'var(--warn)', 'var(--good)', 'var(--strong)'];

const bindRange = (inputId, outputId) => {
  const input = $(inputId);
  const output = $(outputId);
  output.value = input.value;
  input.addEventListener('input', () => {
    output.value = input.value;
  });
  return input;
};

const bindCheck = (id) => $(id);

bindRange('#randomLength', '#randomLengthOut');
bindRange('#pinLength', '#pinLengthOut');
bindRange('#passWords', '#passWordsOut');
bindRange('#hexBytes', '#hexBytesOut');
bindRange('#pronsSyllables', '#pronsSyllablesOut');
bindRange('#count', '#countOut');

$('#count').addEventListener('input', () => {
  state.count = Number($('#count').value);
  state.generated = [];
  renderResults();
});

$('#mask').addEventListener('change', () => {
  state.masked = $('#mask').checked;
  renderResults();
});

const collectOptions = (type) => {
  const base = passwordOptions()[type];
  if (type === 'random') {
    return {
      ...base,
      length: Number($('#randomLength').value),
      upper: $('#randomUpper').checked,
      lower: $('#randomLower').checked,
      digits: $('#randomDigits').checked,
      symbols: $('#randomSymbols').checked,
      excludeAmbiguous: $('#randomAmbiguous').checked,
      excludeSimilar: $('#randomSimilar').checked,
    };
  }
  if (type === 'pin') {
    return {
      ...base,
      length: Number($('#pinLength').value),
      allowZeroStart: $('#pinZeroStart').checked,
      repeated: $('#pinRepeated').checked,
    };
  }
  if (type === 'passphrase') {
    return {
      ...base,
      words: Number($('#passWords').value),
      separator: $('#passSeparator').value || '-',
      capitalize: $('#passCapitalize').checked,
      includeNumber: $('#passNumber').checked,
    };
  }
  if (type === 'hex') {
    return {
      ...base,
      bytes: Number($('#hexBytes').value),
      uppercase: $('#hexUpper').checked,
    };
  }
  if (type === 'pronounceable') {
    return {
      ...base,
      syllables: Number($('#pronsSyllables').value),
      capitalize: $('#pronsCapitalize').checked,
      includeNumber: $('#pronsNumber').checked,
    };
  }
  if (type === 'username') {
    return {
      ...base,
      style: $('#usernameStyle').value,
    };
  }
  return base;
};

const generate = () => {
  const type = state.type;
  const generator = TYPE_GENERATORS[type];
  const options = collectOptions(type);
  state.generated = [];
  for (let i = 0; i < state.count; i += 1) {
    state.generated.push(generator(options));
  }
  renderResults();
};

const TYPE_LABELS = {
  random: 'random',
  pin: 'PIN',
  passphrase: 'passphrase',
  hex: 'hex',
  pronounceable: 'pronounceable',
  username: 'username',
};

// Tells whether the text really reached the clipboard.
const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(el);
    return copied;
  }
};

const COPY_FAILED = "Couldn't copy. Select the password and copy it yourself.";

// Holds the card that was just copied, so a double click can't copy the
// replacement over the password the person wanted.
let justCopied = -1;

const copyAndReplace = async (index) => {
  const list = state.generated;
  const password = list[index];
  if (!(await copyText(password))) {
    showToast(COPY_FAILED);
    return;
  }
  // Leave things alone if the results changed while copying.
  if (state.generated !== list || list[index] !== password) return;
  list[index] = TYPE_GENERATORS[state.type](collectOptions(state.type));
  justCopied = index;
  renderResults();
  document.querySelectorAll('#results .copy-btn')[index]?.focus({ preventScroll: true });
  showToast('Copied. A new password has taken its place.');
  clearTimeout(copyAndReplace.timer);
  copyAndReplace.timer = setTimeout(() => {
    justCopied = -1;
    document.querySelectorAll('#results .copy-btn').forEach((button) => {
      button.textContent = 'Copy';
    });
  }, 1500);
};

const showToast = (message) => {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
};

const renderResults = () => {
  const container = $('#results');
  container.textContent = '';
  if (state.generated.length === 0) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = 'Press Generate to create passwords.';
    container.appendChild(p);
    return;
  }
  const fragment = document.createDocumentFragment();
  state.generated.forEach((password, index) => {
    const strength = strengthOf(password);
    const card = document.createElement('div');
    card.className = 'card';

    const indexEl = document.createElement('span');
    indexEl.className = 'card-index';
    indexEl.textContent = String(index + 1);

    const body = document.createElement('div');
    body.className = 'card-body';

    const passwordEl = document.createElement('div');
    passwordEl.className = 'card-password';
    passwordEl.dataset.masked = String(state.masked);
    passwordEl.textContent = password;

    const strengthRow = document.createElement('div');
    strengthRow.className = 'strength';

    const bar = document.createElement('div');
    bar.className = 'strength-bar';
    const fill = document.createElement('div');
    fill.className = 'strength-fill';
    fill.style.width = `${18 + strength.level * 27}%`;
    fill.style.background = strengthColors[strength.level];
    bar.appendChild(fill);

    const label = document.createElement('span');
    label.className = 'strength-label';
    label.textContent = strength.label;

    const bits = document.createElement('span');
    bits.className = 'bits';
    bits.textContent = `${strength.bits} bits`;

    strengthRow.append(bar, label, bits);
    body.append(passwordEl, strengthRow);

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const copyBtn = document.createElement('button');
    copyBtn.className = 'btn mini copy-btn';
    copyBtn.textContent = index === justCopied ? 'Copied' : 'Copy';
    copyBtn.addEventListener('click', () => {
      if (index !== justCopied) copyAndReplace(index);
    });

    const againBtn = document.createElement('button');
    againBtn.className = 'btn mini';
    againBtn.textContent = 'Again';
    againBtn.addEventListener('click', () => {
      const generator = TYPE_GENERATORS[state.type];
      const fresh = generator(collectOptions(state.type));
      state.generated[index] = fresh;
      renderResults();
    });

    actions.append(copyBtn, againBtn);
    card.append(indexEl, body, actions);
    fragment.appendChild(card);
  });
  container.appendChild(fragment);
};

const exportCsv = () => {
  const headers = ['type', 'password', 'bits'];
  const rows = state.generated.map((password) => [
    TYPE_LABELS[state.type],
    password,
    strengthOf(password).bits,
  ]);
  const lines = [headers, ...rows].map((row) => row.map(escapeCsv).join(','));
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = $('#exportBtn');
  link.href = url;
  link.download = `passwords-${new Date().toISOString().slice(0, 10)}.csv`;
};

const escapeCsv = (value) => `"${String(value).replace(/"/g, '""')}"`;

const switchType = (type) => {
  state.type = type;
  state.generated = [];
  document.querySelectorAll('.type-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.type === type);
  });
  document.querySelectorAll('.feature-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.type === type);
  });
  document.querySelectorAll('.nav-link[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === type);
  });
  document.querySelectorAll('.options').forEach((section) => {
    section.hidden = section.id !== `${type}Options`;
  });
  const tabs = document.querySelector('.type-tabs');
  const active = tabs.querySelector('.active');
  tabs.scrollTo({ left: active.offsetLeft - (tabs.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
  renderResults();
};

const goToType = (type) => {
  switchType(type);
  document.querySelector('#generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const scrollTo = (selector) => {
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const isPhone = window.matchMedia('(max-width: 760px)');

const generateAndScroll = () => {
  generate();
  // On a phone the options sit above the results, so go straight to the results.
  scrollTo(isPhone.matches ? '#benchMain' : '#generator');
};

const setupMenu = () => {
  const header = document.querySelector('.navbar');
  const toggle = $('#menuToggle');
  const setOpen = (open) => {
    header.classList.toggle('menu-is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (event) => {
    if (!toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
};

// Keeps the Generate button within thumb reach while the forge is on screen.
const setupStickyGenerate = () => {
  new IntersectionObserver(
    ([entry]) => document.body.classList.toggle('forge-in-view', entry.isIntersecting),
    { rootMargin: '-35% 0px -35% 0px' },
  ).observe($('#generator'));
};

const init = () => {
  setupMenu();
  setupStickyGenerate();

  document.querySelectorAll('.type-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchType(tab.dataset.type));
  });

  $('#generateBtn').addEventListener('click', generateAndScroll);
  $('#heroGenerate').addEventListener('click', generateAndScroll);

  $('#brandHome').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('.feature-card').forEach((card) => {
    card.addEventListener('click', () => goToType(card.dataset.type));
  });

  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', () => {
      if (link.dataset.nav === 'about') {
        scrollTo('#about');
        return;
      }
      goToType(link.dataset.nav);
    });
  });

  const copyAllBtn = $('#copyAllBtn');
  copyAllBtn.addEventListener('click', async () => {
    if (state.generated.length === 0) {
      showToast('Nothing to copy yet');
      return;
    }
    const list = state.generated;
    if (!(await copyText(list.join('\n')))) {
      showToast(COPY_FAILED);
      return;
    }
    if (state.generated !== list) return;
    generate();
    copyAllBtn.disabled = true;
    setTimeout(() => {
      copyAllBtn.disabled = false;
    }, 1500);
    showToast('Copied. New passwords have taken their place.');
  });

  $('#exportBtn').addEventListener('click', exportCsv);

  $('#passSeparator').addEventListener('change', () => {
    $('#passSeparator').value = $('#passSeparator').value.slice(0, 2);
  });

  generate();
};

init();