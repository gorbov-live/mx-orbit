'use strict';

const english = document.documentElement.lang === 'en';
const tr = (ru, en) => english ? en : ru;
const languageSwitch = document.querySelector('.lang-switch');
const otherPage = new URL(languageSwitch.href);
function syncLanguageLink() {
  const section = location.hash;
  otherPage.hash = section === '#english' ? '#dictation' : section;
  languageSwitch.href = otherPage.href;
}
function showLanguageHelp() {
  if (!english || location.hash !== '#english') return;
  const help = document.getElementById('english');
  help.open = true;
  help.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange', syncLanguageLink);
window.addEventListener('hashchange', showLanguageHelp);
document.querySelector('.language-note')?.addEventListener('click', () => {
  if (location.hash === '#english') showLanguageHelp();
});
syncLanguageLink();
showLanguageHelp();

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

for (const [i, height] of [5,10,7,17,12,21,15,7,11,16,9,13,6,4].entries()) {
  const bar = document.createElement('b');
  bar.style.height = height + 'px';
  bar.style.setProperty('--delay', (-i * 95) + 'ms');
  $('.bars').append(bar);
}

const tabs = all('[role=tab]');
const examples = $('#examples');
const nextExample = $('#next-example');
function activateTab(target) {
  tabs.forEach(tab => {
    const active = tab === target;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
  const upcoming = tabs[(tabs.indexOf(target) + 1) % tabs.length];
  nextExample.querySelector('span').textContent = upcoming.querySelector('span').textContent;
  nextExample.setAttribute('aria-controls', upcoming.getAttribute('aria-controls'));
}

function openExample(target, scroll = true) {
  activateTab(target);
  const fragment = '#' + target.dataset.feature;
  if (location.hash !== fragment) history.replaceState(null, '', fragment);
  syncLanguageLink();
  if (!scroll) return;
  const panel = document.getElementById(target.getAttribute('aria-controls'));
  panel.tabIndex = -1;
  panel.focus({preventScroll:true});
  examples.scrollIntoView({block:'start'});
}

function followFragment(event) {
  if (event && new URL(event.newURL).hash !== location.hash) return;
  const match = tabs.find(tab => '#' + tab.dataset.feature === location.hash);
  if (match) openExample(match);
}
window.addEventListener('hashchange', followFragment);
nextExample.onclick = () => {
  const active = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
  openExample(tabs[(active + 1) % tabs.length]);
};
tabs.forEach((tab, i) => {
  tab.onclick = () => openExample(tab);
  tab.onkeydown = event => {
    const columns = getComputedStyle(tab.parentElement).gridTemplateColumns.split(' ').length;
    const index = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowUp: i - columns, ArrowDown: i + columns,
      Home: 0, End: tabs.length - 1 }[event.key];
    if (index === undefined) return;
    event.preventDefault();
    const target = tabs[(index + tabs.length) % tabs.length];
    openExample(target, false);
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"nearest",behavior:"instant"});
  };
});

function selectGroup(selector, changed) {
  const buttons = all(selector);
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      changed(button, index);
    });
  });
}
function showPic(id, name, alt) {
  const picture = $(id);
  const media = english ? '../media/' : 'media/';
  const local = english && id === '#voice-pic' ? 'en/' : '';
  picture.src = media + local + name + '.png';
  picture.alt = alt;
}
const menuCopy = {
  menu: $('#menu-copy').textContent,
  premiere: tr('В Premiere Pro 26 можно поставить маркер, выбрать ракурс или разрезать клип. Изменения требуют подтверждения.', 'In Premiere Pro 26, add a marker, change the view or cut a clip. Review and confirm changes before they run.'),
  codex: tr('В Codex выберите «Промпты» и вставьте запрос на план или проверку кода. Отправляете его вы.', 'Choose Prompts (Промпты) in Codex to insert a request for a plan or a code review. You press Send.')
};
selectGroup('[data-menu]', b => {
  showPic('#menu-pic', b.dataset.menu, tr('Круговое меню ', 'Radial menu · ') + b.textContent);
  $('#menu-copy').textContent = menuCopy[b.dataset.menu];
});
const directions = [tr('Стол слева', 'Desktop left'),tr('Громче', 'Volume up'),tr('Стол справа', 'Desktop right'),tr('Вперёд', 'Forward'),tr('Назад', 'Back'),'Mission Control',tr('Тише', 'Volume down'),tr('Показать рабочий стол', 'Show desktop')];
selectGroup('.motion button', (b,i) => {
  $('#direction').textContent = directions[i];
  $('.hint').textContent = ({
    0: tr('При стандартных сочетаниях macOS', 'Uses the default macOS shortcuts'),
    2: tr('При стандартных сочетаниях macOS', 'Uses the default macOS shortcuts'),
    5: tr('При стандартных сочетаниях macOS', 'Uses the default macOS shortcuts'),
    7: tr('При стандартных сочетаниях macOS', 'Uses the default macOS shortcuts'),
    3: tr('Вне браузера — следующее окно', 'Next window outside the browser'),
    4: tr('Вне браузера — предыдущее окно', 'Previous window outside the browser')
  })[i] || tr('Выберите направление', 'Choose a direction');
});
const apps = [['switcher','Blender'],['switcher-3','ChatGPT'],['switcher-4',tr('Заметки', 'Notes')]];
let appIndex = 0;
function step(delta) {
  appIndex = (appIndex + delta + apps.length) % apps.length;
  const [file, name] = apps[appIndex];
  showPic('#app-pic', file, tr('В карусели выбрано приложение ', 'Selected app · ') + name);
  $('#current-app').textContent = name;
}
$('#next').onclick = () => step(1);
$('#prev').onclick = () => step(-1);
selectGroup('[data-voice]', b => {
  showPic('#voice-pic', b.dataset.voice, b.dataset.voice === 'draft' ? tr('Проверка текста перед вставкой', 'English draft ready for review') : tr('Черновик фразы во время диктовки', 'Live English transcript as you speak'));
});
selectGroup('[data-mode]', b => {
  for (const id of ['ble','usb']) document.getElementById(id).hidden = b.dataset.mode !== id;
});

const examplesByApp = {
  spoken: {
    chrome: [tr('Найти на странице', 'Find in page'), '⌘F'],
    finder: [tr('Поиск файлов', 'Search files'), '⌘F'],
    blender: [tr('Поиск инструментов', 'Tool search'), 'F3']
  },
  custom: {
    premiere: [tr('Поставить маркер', 'Add marker'), 'M'],
    blender: [tr('Выделенное в кадр', 'Frame selected'), 'Num .'],
    finder: [tr('Быстрый просмотр', 'Quick Look'), tr('Пробел', 'Space')]
  }
};
for (const [mode, choices] of Object.entries(examplesByApp)) {
  selectGroup('[data-' + mode + ']', button => {
    const [label, shortcut] = choices[button.dataset[mode]];
    if (english && mode === 'spoken') {
      const phrase = {chrome:'Find on page', finder:'Find files', blender:'Search tools'};
      $('#spoken-phrase').textContent = '“' + phrase[button.dataset.spoken] + '”';
    }
    $('#' + mode + '-result').textContent = label;
    $('#' + mode + '-keys').textContent = shortcut;
  });
}
followFragment();

const film = $('#film');
const video = $('video');
const jumps = all('[data-jump]');
function playFrom(seconds) {
  if (!film.open) film.showModal();
  video.currentTime = seconds;
  video.play().catch(() => { /* The native Play control remains available. */ });
}
all('[data-film]').forEach(link => {
  link.addEventListener('click', event => {
    if ((link.tagName === 'A') && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    if (typeof film.showModal !== 'function') { location.href = video.src + '#t=' + link.dataset.film; return; }
    event.preventDefault();
    playFrom(Number(link.dataset.film));
  });
});
for (const jump of jumps) jump.onclick = () => playFrom(Number(jump.dataset.jump));
video.addEventListener('timeupdate', () => {
  const current = jumps.filter(button => Number(button.dataset.jump) <= video.currentTime).pop();
  jumps.forEach(button => button.classList.toggle('active', button === current));
});
$('.dismiss').onclick = () => film.close();
film.addEventListener('cancel', () => video.pause());
film.addEventListener('close', () => video.pause());
film.addEventListener('click', event => {
  if (event.target !== film) return;
  const box = film.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) film.close();
});

// Inline cues also work without a network request for the subtitle file.
const cues = english ? [[0.14, 2.83, "I built a mouse app that takes dictation."], [3.05, 5.78, "It’s MX Orbit, for the MX Master."], [6.21, 9.23, "I hold the thumb button,\nand there’s my menu."], [9.45, 12.85, "I can cut a clip in Premiere,\nor switch tabs in Chrome."], [13.18, 16.55, "Keep holding, and the scroll wheel\nswitches apps."], [17.02, 18.94, "Here’s my favorite part."], [19.23, 21.17, "I press the wheel and say,"], [21.8, 24.22, "“Outline tomorrow’s presentation.”"], [24.46, 27.89, "When I let go, I can edit the text\nor copy it."], [28.22, 31.27, "[Music picks up as the drafts appear]"], [31.39, 34.17, "[A message stays unsent]"], [34.45, 39.06, "[TinyASR · Telegram’s speech model]"], [39.29, 43.87, "[Speech recognition runs offline on Mac]"], [44.45, 45.94, "It’s MX Orbit."]] : [
  [
    2.98,
    6.16,
    "MX Orbit. Меню для всей\nсерии MX Master."
  ],
  [
    6.18,
    8.32,
    "Зажимаю кнопку под большим пальцем."
  ],
  [
    8.32,
    9.31,
    "Вот моё меню."
  ],
  [
    9.49,
    11.1,
    "В Premiere режу клип."
  ],
  [
    11.1,
    13.0,
    "В браузере переключаю вкладки."
  ],
  [
    13.07,
    16.73,
    "А если крутить колесо, можно\nпрыгать между приложениями."
  ],
  [
    17.04,
    18.86,
    "Но вот что мне нравится больше всего."
  ],
  [
    19.24,
    21.0,
    "Нажимаю на колесо и говорю."
  ],
  [
    21.88,
    24.28,
    "«Собери план презентации на завтра»."
  ],
  [
    24.43,
    26.22,
    "Отпускаю. Вот текст."
  ],
  [
    26.22,
    28.14,
    "Могу его поправить или скопировать."
  ],
  [
    28.18,
    30.1,
    "Так я пишу промпты в Codex,"
  ],
  [
    30.1,
    32.47,
    "делаю заметки и отвечаю в Telegram."
  ],
  [
    32.92,
    34.18,
    "Отправляю сам."
  ],
  [
    34.36,
    36.61,
    "Речь распознаёт TinyASR."
  ],
  [
    36.61,
    39.01,
    "Это открытая модель команды Telegram."
  ],
  [
    39.4,
    41.02,
    "Всё прямо на моём компьютере."
  ],
  [
    41.02,
    42.72,
    "Звук остаётся здесь."
  ],
  [
    44.48,
    47.32,
    "MX Orbit. Мышь, которая понимает тебя."
  ]
];
if (window.VTTCue && video.addTextTrack) {
  const captions = video.addTextTrack('subtitles', tr('Русский', 'English'), tr('ru', 'en'));
  captions.mode = 'hidden';
  for (const [start, end, text] of cues) captions.addCue(new VTTCue(start, end, text));
  captions.mode = 'disabled';
}

// A click on the repository cover opens the player without autoplay.
function showLinkedFilm() {
  if (location.hash !== '#video' || film.open) return;
  if (typeof film.showModal !== 'function') { location.href = video.src; return; }
  film.showModal();
  video.preload = 'metadata';
  if (video.readyState > 0) video.currentTime = 0;
}
window.addEventListener('hashchange', showLinkedFilm);
film.addEventListener('close', () => {
  if (location.hash === '#video') history.replaceState(null, '', location.pathname + location.search);
  syncLanguageLink();
});
showLinkedFilm();

const dialExamples = {
  volume: [$('#dial-caption').textContent, $('#dial-example').alt],
  timeline: [tr('В Premiere Pro крутите колесо над «Таймлайном». Число +3 означает три шага увеличения масштаба.', 'Scroll over Timeline (Таймлайн) in Premiere Pro. The +3 means you’ve zoomed in three steps.'), tr('Масштаб таймлайна, три шага увеличения', 'Timeline zoomed in three steps')],
  devices: [tr('В меню «Звук» крутите колесо над «Выходом звука». Отпустите кнопку, чтобы выбрать устройство. Esc отменяет выбор.', 'In Sound (Звук), scroll over Audio Output (Выход звука). Release to select a device or press Esc to cancel.'), tr('Выбор выхода звука, динамики MacBook Pro', 'MacBook Pro speakers selected as audio output')]
};
selectGroup('[data-dial]', button => {
  const name = button.dataset.dial;
  const [caption, alt] = dialExamples[name];
  showPic('#dial-example', 'dial-' + name, alt);
  $('#dial-caption').textContent = caption;
});
