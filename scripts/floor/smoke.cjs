// Smoke run of the library on the lowest browser versions (specs/popup.md, "browser floor"). It runs inside the
// official Playwright image of an old release (scripts/floor/run.mjs), so it may use only the API that exists
// from Playwright 1.7 to 1.22: no `getByRole`, no `expect`, no `emulateMedia({ reducedMotion })`.
//
//   node smoke.cjs <chromium|firefox|webkit> <base url> <output dir>
//
// It opens the e2e fixtures built for the floor (the Button / Switch / Checkbox / Input page, the Select lab, the
// Tooltip lab, the Popover lab, the Popconfirm lab, the Radio lab, the grid lab, the Message lab, the Notification lab, the Spin lab, the Icon lab, the Menu lab, the Dropdown lab, the overlay lab, the Modal lab, the Drawer lab, the Form lab, the Typography lab, the Space lab, the DatePicker lab, the TimePicker lab, the Empty lab, the Divider lab, the Alert lab, the virtual list lab, the Tree lab, the Table lab, the Tag lab, the Badge lab and the ConfigProvider lab), drives them with real clicks and keys and checks what only a real engine can show: that nothing throws
// (an API missing in the old engine), that sizes are the designed ones, that a panel opens where it should and
// stays in the viewport, and that `:focus-visible` works (the reason of the Safari 15.4 floor).
/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS on purpose: it runs in the old Node of the old images, where `NODE_PATH` finds the `playwright` package only for `require` */
const fs = require('fs');
const path = require('path');
const playwright = require('playwright');

const [engine, base, outDir] = process.argv.slice(2);
const VIEWPORT = { width: 1000, height: 800 };
const results = [];
const errors = [];

function record(name, ok, detail) {
  results.push({ name, ok: Boolean(ok), detail: detail === undefined ? '' : String(detail) });
}

async function check(name, run) {
  try {
    const outcome = await run();
    // A check returns `true`, or `[ok, detail]` when the numbers are worth showing.
    if (Array.isArray(outcome)) record(name, outcome[0], outcome[1]);
    else record(name, outcome === true, outcome === true ? '' : outcome);
  } catch (error) {
    record(name, false, `threw: ${String(error && error.message ? error.message : error).split('\n')[0]}`);
  }
}

const rectOf = (page, selector, closest) =>
  page.evaluate(
    ([sel, up]) => {
      let element = document.querySelector(sel);
      if (element && up) element = element.closest(up);
      if (!element) return null;
      const r = element.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
    },
    [selector, closest || null]
  );

const attributeOf = (page, selector, name) => page.evaluate(([sel, attr]) => document.querySelector(sel).getAttribute(attr), [selector, name]);
const textOf = (page, selector) => page.evaluate((sel) => document.querySelector(sel).textContent.trim(), selector);
const idOf = (testid) => `[data-testid="${testid}"]`;
const PANEL = '.ads-popup:not([hidden])';

/** The rectangles of the options of the open panel, with their text. */
const optionsOf = (page) =>
  page.evaluate((panel) => {
    return Array.from(document.querySelectorAll(`${panel} [role="option"]`)).map((option) => {
      const r = option.getBoundingClientRect();
      return { text: option.textContent.trim(), x: r.x + r.width / 2, y: r.y + r.height / 2 };
    });
  }, PANEL);

const settle = (page) => page.waitForTimeout(450);

/**
 * What an old engine may not understand on purpose: each is an enhancement that the library writes so that the
 * engine which does not know it simply keeps the plain look, and nothing breaks. Everything else that the audit
 * reports fails the run. Adding a line here is a decision about the browser floor (specs/popup.md): give the reason.
 */
const ENHANCEMENTS = [
  [/^@media \(forced-colors/, 'forced colors (Windows High Contrast): an engine without it never applies the block (Firefox before 89, Safari)'],
  [/^forced-color-adjust:/, 'it only occurs inside the forced-colors block above'],
  [/^color-scheme:/, 'dark native controls: Firefox before 96 keeps the light ones in the dark theme'],
  [/^overscroll-behavior:/, 'the list of a panel does not hold the scroll of the page at its end: Safari before 16'],
  [/^scrollbar-width:/, 'the thin scrollbar of the time columns of a picker, and the scrollbar of a Table hidden under its sticky one: an engine without it (Chrome before 121, WebKit 15.4) shows its ordinary one (the Table hides it there with ::-webkit-scrollbar)'],
  [/^overflow-anchor:/, 'the virtual list keeps the place itself: an engine without the property (WebKit 15.4) has no anchoring of its own to turn off'],
  [/^overflow(-x)?: clip$/, 'a text or a tag with no room is cut without cutting what stands above it (Button, Tree, a panel of a picker, the tags of a field): an engine without it (Chrome before 90, Firefox before 81, Safari before 16) shows the text whole, past its place'],
  [/^overflow-clip-margin:/, 'the tails of the letters of a tag at the end of the cut above: Chrome before 90, Firefox and Safari cut at the edge'],
  [/:has\(/, 'the body of a Card with cells has no padding in the server markup too (specs/card.md, Q5): Chrome before 105 and Firefox before 121 show it until the script runs']
];

/**
 * Runs in the page: asks this engine whether it understands every selector, declaration and media query of the CSS
 * the page loaded. A declaration or a rule the engine does not know is dropped without a sound, so a geometry
 * check sees it only when it happens to move a measured box; here the engine itself is the judge
 * (`CSS.supports`). Vendor-prefixed names are counted apart: they are fallbacks that another engine does not know
 * on purpose. Self-contained (it is serialized into the page) and written for the engines it checks.
 */
function cssAudit() {
  var found = [];
  var vendor = [];
  var atRules = {};
  var counts = { selectors: 0, declarations: 0, medias: 0 };
  var prefixed = /(^|[\s:(,])-(webkit|moz|ms|o)-|::?-(webkit|moz|ms)-/i;
  // A selector is judged by the parser of the engine: `insertRule` throws on one it does not know. (`CSS.supports`
  // with `selector()` says no to `::placeholder` in WebKit 15.4, which styles it.)
  var probe = document.createElement('style');
  document.head.appendChild(probe);
  function knowsSelector(selector) {
    try {
      probe.sheet.insertRule(selector + '{}', 0);
      probe.sheet.deleteRule(0);
      return true;
    } catch {
      return false;
    }
  }

  function topIndex(text, start, chars) {
    var depth = 0;
    var quote = '';
    for (var i = start; i < text.length; i++) {
      var c = text.charAt(i);
      if (quote) {
        if (c === '\\') i++;
        else if (c === quote) quote = '';
        continue;
      }
      if (c === '"' || c === "'") quote = c;
      else if (c === '(' || c === '[') depth++;
      else if (c === ')' || c === ']') depth--;
      else if (depth === 0 && chars.indexOf(c) !== -1) return i;
    }
    return -1;
  }

  function splitTop(text, separator) {
    var parts = [];
    var from = 0;
    for (;;) {
      var at = topIndex(text, from, separator);
      if (at === -1) {
        parts.push(text.slice(from));
        return parts;
      }
      parts.push(text.slice(from, at));
      from = at + 1;
    }
  }

  function blockEnd(text, open) {
    var depth = 0;
    var quote = '';
    for (var i = open; i < text.length; i++) {
      var c = text.charAt(i);
      if (quote) {
        if (c === '\\') i++;
        else if (c === quote) quote = '';
        continue;
      }
      if (c === '"' || c === "'") quote = c;
      else if (c === '{') depth++;
      else if (c === '}') {
        depth--;
        if (depth === 0) return i;
      }
    }
    return text.length;
  }

  function report(list, text) {
    (prefixed.test(text) ? vendor : list).push(text.length > 140 ? text.slice(0, 140) + '...' : text);
  }

  function declarationsOf(body) {
    splitTop(body, ';').forEach(function (chunk) {
      var colon = chunk.indexOf(':');
      if (colon === -1 || chunk.indexOf('{') !== -1) return;
      var property = chunk.slice(0, colon).trim();
      var value = chunk.slice(colon + 1).replace(/!important\s*$/i, '').trim();
      if (!property || property.slice(0, 2) === '--') return;
      counts.declarations++;
      if (!CSS.supports(property, value)) report(found, property + ': ' + value);
    });
  }

  function walk(text, inKeyframes) {
    var i = 0;
    while (i < text.length) {
      var stop = topIndex(text, i, '{;');
      if (stop === -1) return;
      var prelude = text.slice(i, stop).trim();
      if (text.charAt(stop) === ';') {
        i = stop + 1;
        continue;
      }
      var end = blockEnd(text, stop);
      var body = text.slice(stop + 1, end);
      i = end + 1;
      if (prelude.charAt(0) === '@') {
        var name = prelude.slice(1).split(/[\s({]/)[0].toLowerCase();
        atRules[name] = (atRules[name] || 0) + 1;
        if (name === 'media') {
          counts.medias++;
          var query = prelude.slice(6).trim();
          if (query !== 'not all' && matchMedia(query).media === 'not all') found.push('@media ' + query);
          walk(body, false);
        } else if (name === 'supports' || name === 'layer' || name === 'scope') {
          walk(body, false);
        } else if (/keyframes$/.test(name)) {
          walk(body, true);
        } else if (name === 'container' && !window.CSSContainerRule) {
          found.push('@container');
        } else if (name === 'property' && !window.CSSPropertyRule) {
          found.push('@property');
        } else if (name === 'container') {
          walk(body, false);
        }
      } else {
        if (!inKeyframes) {
          splitTop(prelude, ',').forEach(function (selector) {
            selector = selector.trim();
            counts.selectors++;
            if (selector && !knowsSelector(selector)) report(found, 'selector ' + selector);
          });
        }
        declarationsOf(body);
      }
    }
  }

  var links = Array.prototype.slice.call(document.querySelectorAll('link[rel="stylesheet"]'));
  return Promise.all(
    links.map(function (link) {
      return fetch(link.href).then(function (response) {
        return response.text();
      });
    })
  ).then(function (sheets) {
    sheets.forEach(function (css) {
      walk(css.replace(/\/\*[\s\S]*?\*\//g, ''), false);
    });
    return { sheets: sheets.length, counts: counts, atRules: atRules, found: found, vendor: vendor };
  });
}

async function newPage(context, url) {
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', (error) => errors.push(`pageerror at ${url}: ${error.message.split('\n')[0]}`));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console.error at ${url}: ${message.text().split('\n')[0]}`);
  });
  await page.goto(url);
  return page;
}

async function homePage(context) {
  const page = await newPage(context, base + '/');
  await page.waitForSelector(idOf('default'));

  await check('button: the variants render and the medium one is 32px high', async () => {
    for (const id of ['default', 'primary', 'dashed', 'text', 'link', 'danger-primary', 'disabled']) {
      const r = await rectOf(page, idOf(id));
      if (!r || r.width <= 0 || r.height <= 0) return `${id} has no box`;
    }
    const height = (await rectOf(page, idOf('default'))).height;
    return [Math.abs(height - 32) < 0.5, `default is ${height}px`];
  });

  await check('switch: a click flips it and the size does not change', async () => {
    const before = await rectOf(page, idOf('sw-off'));
    const state = await attributeOf(page, idOf('sw-off'), 'aria-checked');
    await page.click(idOf('sw-off'));
    await settle(page);
    const after = await rectOf(page, idOf('sw-off'));
    const flipped = await attributeOf(page, idOf('sw-off'), 'aria-checked');
    const same = Math.abs(before.width - after.width) < 0.5 && Math.abs(before.height - after.height) < 0.5;
    return [state === 'false' && flipped === 'true' && same, `aria-checked ${state} -> ${flipped}, ${before.width}x${before.height} -> ${after.width}x${after.height}`];
  });

  await check('checkbox: a click checks it', async () => {
    const was = await page.evaluate((sel) => document.querySelector(sel).checked, idOf('cb-off'));
    await page.click(idOf('cb-off'));
    const now = await page.evaluate((sel) => document.querySelector(sel).checked, idOf('cb-off'));
    return [was === false && now === true, `checked ${was} -> ${now}`];
  });

  await check('input: typing sets the value', async () => {
    await page.click(idOf('in-rest'));
    await page.keyboard.type('hello');
    const value = await page.evaluate((sel) => document.querySelector(sel).value, idOf('in-rest'));
    return [value === 'hello', `value "${value}"`];
  });

  await check(':focus-visible: a key focus matches it and the ring is drawn', async () => {
    await page.focus(idOf('default'));
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const element = document.activeElement;
      let matches = false;
      try {
        matches = element.matches(':focus-visible');
      } catch {
        matches = false;
      }
      const style = getComputedStyle(element);
      return { matches, outline: `${style.outlineStyle} ${style.outlineWidth}`, shadow: style.boxShadow, tag: element.tagName };
    });
    const drawn = info.outline.indexOf('none') === -1 || info.shadow !== 'none';
    return [info.matches && drawn, `${info.tag} matches=${info.matches} outline=${info.outline} shadow=${info.shadow.slice(0, 40)}`];
  });

  await check('css: this engine understands every selector, declaration and media query of the shipped CSS', async () => {
    const audit = await page.evaluate(cssAudit);
    const { selectors, declarations, medias } = audit.counts;
    fs.writeFileSync(path.join(outDir, `${engine}-css-audit.json`), JSON.stringify(audit, null, 2));
    if (audit.sheets === 0 || selectors < 100 || declarations < 300) return [false, `the audit read too little: ${audit.sheets} sheets, ${selectors} selectors, ${declarations} declarations`];
    const failures = audit.found.filter((text) => !ENHANCEMENTS.some(([pattern]) => pattern.test(text)));
    const head = failures.slice(0, 3).join(' || ');
    return [
      failures.length === 0,
      `${selectors} selectors, ${declarations} declarations, ${medias} media queries; not understood: ${failures.length}${head ? ` (${head})` : ''}, enhancements ${audit.found.length - failures.length}, vendor-prefixed ${audit.vendor.length}`
    ];
  });

  await page.screenshot({ path: path.join(outDir, `${engine}-home.png`) });
  await page.close();
}

async function tooltipPage(context) {
  const page = await newPage(context, base + '/#tooltip');
  await page.waitForSelector(idOf('main'));
  await settle(page);
  const TIP = '[role="tooltip"]';
  const shown = () => page.evaluate((sel) => Array.from(document.querySelectorAll(sel)).some((tip) => tip.getBoundingClientRect().width > 0), TIP);

  await check('tooltip: hovering the trigger opens the tip above it, inside the viewport, and leaving closes it', async () => {
    const trigger = await rectOf(page, idOf('main'));
    await page.mouse.move(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2);
    await settle(page);
    if (!(await shown())) return 'the tip did not open on hover';
    const tip = await rectOf(page, `${PANEL} .ads-tooltip`);
    const above = tip.bottom <= trigger.y + 0.5;
    const centered = Math.abs(tip.x + tip.width / 2 - (trigger.x + trigger.width / 2)) < 1.5;
    const inside = tip.x >= 0 && tip.right <= VIEWPORT.width && tip.y >= 0;
    await page.mouse.move(900, 700);
    await settle(page);
    const closed = !(await shown());
    return [above && centered && inside && closed, `above ${above}, centered ${centered}, inside ${inside}, closed ${closed}`];
  });

  await check('tooltip: the tip does not move the trigger or its neighbour', async () => {
    const before = [await rectOf(page, idOf('main')), await rectOf(page, idOf('neighbor'))];
    const trigger = before[0];
    await page.mouse.move(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2);
    await settle(page);
    const during = [await rectOf(page, idOf('main')), await rectOf(page, idOf('neighbor'))];
    await page.mouse.move(900, 700);
    await settle(page);
    const moved = before.some((r, i) => Math.abs(r.x - during[i].x) > 0.01 || Math.abs(r.y - during[i].y) > 0.01 || Math.abs(r.width - during[i].width) > 0.01);
    return [!moved, moved ? 'something moved' : 'nothing moved'];
  });

  await check('tooltip: keyboard focus opens it, aria-describedby points at it, Escape closes it and focus stays', async () => {
    await page.focus(idOf('main'));
    await settle(page);
    if (!(await shown())) return 'focus did not open it';
    const id = await page.evaluate((sel) => document.querySelector(sel + ':not([hidden]) ' + '[role="tooltip"]').id, '.ads-popup');
    const described = await attributeOf(page, idOf('main'), 'aria-describedby');
    await page.keyboard.press('Escape');
    await settle(page);
    const closed = !(await shown());
    const stays = await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-testid') === 'main');
    const removed = (await attributeOf(page, idOf('main'), 'aria-describedby')) === null;
    return [described === id && closed && stays && removed, `describedby ${described === id}, closed ${closed}, focus stays ${stays}, attribute removed ${removed}`];
  });

  await check('tooltip: a disabled button still opens the tip on hover (specs/tooltip.md, P8)', async () => {
    const trigger = await rectOf(page, idOf('disabled'));
    await page.mouse.move(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2);
    await settle(page);
    const open = await shown();
    await page.mouse.move(900, 700);
    await settle(page);
    return [open, open ? 'opened' : 'the engine does not pass the mouse events of a disabled button to the wrapper'];
  });

  await check('tooltip: the preset colors are painted, with a readable text color', async () => {
    await page.evaluate(() => window.__tooltipLab.set({ open: true, color: 'blue' }));
    await settle(page);
    const painted = await page.evaluate(() => {
      const box = document.querySelector('.ads-popup:not([hidden]) .ads-tooltip');
      const style = getComputedStyle(box);
      return { background: style.backgroundColor, color: style.color };
    });
    await page.evaluate(() => window.__tooltipLab.set({ open: false, color: undefined }));
    await settle(page);
    return [painted.background === 'rgb(22, 119, 255)' && painted.color === 'rgb(0, 0, 0)', `${painted.background} with ${painted.color}`];
  });

  await check('tooltip: a custom color gets a contrasting text color', async () => {
    await page.evaluate(() => window.__tooltipLab.set({ open: true, color: '#87d068' }));
    await settle(page);
    const painted = await page.evaluate(() => {
      const style = getComputedStyle(document.querySelector('.ads-popup:not([hidden]) .ads-tooltip'));
      return { background: style.backgroundColor, color: style.color };
    });
    await page.evaluate(() => window.__tooltipLab.set({ open: false, color: undefined }));
    return [painted.background === 'rgb(135, 208, 104)' && painted.color === 'rgb(0, 0, 0)', `${painted.background} with ${painted.color}`];
  });
  await page.close();
}

async function popoverPage(context) {
  const page = await newPage(context, base + '/#popover');
  await page.waitForSelector(idOf('main'));
  await settle(page);
  const shown = () =>
    page.evaluate(() => Array.from(document.querySelectorAll('[role="dialog"]')).some((card) => card.getBoundingClientRect().width > 0));
  const focused = () => page.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-testid'));

  await check('popover: hovering the trigger opens the card above it, white, with the shadow filter, and nothing moves', async () => {
    const before = [await rectOf(page, idOf('main')), await rectOf(page, idOf('neighbor'))];
    const trigger = before[0];
    await page.mouse.move(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2);
    await settle(page);
    if (!(await shown())) return 'the card did not open on hover';
    const card = await rectOf(page, `${PANEL} .ads-popover`);
    const look = await page.evaluate(() => {
      const card = document.querySelector('.ads-popup:not([hidden]) .ads-popover');
      return { background: getComputedStyle(card).backgroundColor, filter: getComputedStyle(card.closest('.ads-popup')).filter };
    });
    const during = [await rectOf(page, idOf('main')), await rectOf(page, idOf('neighbor'))];
    await page.mouse.move(900, 700);
    await settle(page);
    const above = card.bottom <= trigger.y + 0.5;
    const white = look.background === 'rgb(255, 255, 255)';
    const shadow = look.filter.includes('drop-shadow');
    const moved = before.some((r, i) => Math.abs(r.x - during[i].x) > 0.01 || Math.abs(r.y - during[i].y) > 0.01);
    return [above && white && shadow && !moved, `above ${above}, ${look.background}, filter ${look.filter.slice(0, 30)}, moved ${moved}`];
  });

  await check('popover: Enter on a click trigger moves focus into the card, Escape gives it back', async () => {
    await page.focus(idOf('click'));
    await page.keyboard.press('Enter');
    await settle(page);
    const inside = (await focused()) === 'first';
    const expanded = await attributeOf(page, idOf('click'), 'aria-expanded');
    await page.keyboard.press('Escape');
    await settle(page);
    const back = (await focused()) === 'click';
    const closed = !(await shown());
    return [inside && expanded === 'true' && back && closed, `focus in ${inside}, expanded ${expanded}, focus back ${back}, closed ${closed}`];
  });

  await check('popover: Tab from a focus trigger goes into the card and on to the element after the trigger', async () => {
    await page.focus(idOf('main'));
    await settle(page);
    await page.keyboard.press('Tab');
    const first = await focused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await settle(page);
    const after = await focused();
    return [first === 'first' && after === 'neighbor', `first ${first}, then ${after}`];
  });
  await page.close();
}

async function popconfirmPage(context) {
  const page = await newPage(context, base + '/#popconfirm');
  await page.waitForSelector(idOf('main'));
  await settle(page);
  const shown = () =>
    page.evaluate(() => Array.from(document.querySelectorAll('[role="alertdialog"]')).some((card) => card.getBoundingClientRect().width > 0));
  const focusedPart = () =>
    page.evaluate(() => {
      const active = document.activeElement;
      if (!active) return null;
      if (active.hasAttribute('data-ads-popconfirm-ok')) return 'ok';
      if (active.hasAttribute('data-ads-popconfirm-cancel')) return 'cancel';
      return active.getAttribute('data-testid');
    });

  await check('popconfirm: the mark sits left of the question, the buttons below it at the end, and nothing moves', async () => {
    const before = [await rectOf(page, idOf('main')), await rectOf(page, idOf('neighbor'))];
    await page.evaluate(() => window.__popconfirmLab.set({ open: true }));
    await settle(page);
    if (!(await shown())) return 'the card did not open';
    const parts = await page.evaluate(() => {
      const card = document.querySelector('.ads-popup:not([hidden]) .ads-popover');
      const box = (selector) => {
        const r = card.querySelector(selector).getBoundingClientRect();
        return { x: r.x, y: r.y, right: r.right, bottom: r.bottom };
      };
      const c = card.getBoundingClientRect();
      return { card: { right: c.right }, icon: box('.ads-popconfirm-icon'), title: box('.ads-popconfirm-title'), ok: box('[data-ads-popconfirm-ok]'), cancel: box('[data-ads-popconfirm-cancel]') };
    });
    const during = [await rectOf(page, idOf('main')), await rectOf(page, idOf('neighbor'))];
    await page.evaluate(() => window.__popconfirmLab.set({ open: false }));
    await settle(page);
    const left = parts.icon.right <= parts.title.x && Math.abs(parts.icon.y - parts.title.y) < 8;
    const below = parts.ok.y >= parts.title.bottom && Math.abs(parts.ok.y - parts.cancel.y) < 0.5 && parts.cancel.right <= parts.ok.x;
    const end = Math.abs(parts.card.right - parts.ok.right - 12) < 1;
    const moved = before.some((r, i) => Math.abs(r.x - during[i].x) > 0.01 || Math.abs(r.y - during[i].y) > 0.01);
    return [left && below && end && !moved, `icon left ${left}, buttons below ${below}, at the end ${end}, moved ${moved}`];
  });

  await check('popconfirm: Enter opens it with focus on Cancel, Tab reaches OK, Enter answers and gives focus back', async () => {
    await page.focus(idOf('main'));
    await page.keyboard.press('Enter');
    await settle(page);
    const first = await focusedPart();
    await page.keyboard.press('Tab');
    const second = await focusedPart();
    await page.keyboard.press('Enter');
    await settle(page);
    const back = await focusedPart();
    const closed = !(await shown());
    const answer = await page.evaluate(() => document.querySelector('[data-testid="answers"]').textContent);
    return [first === 'cancel' && second === 'ok' && back === 'main' && closed && answer === 'ok', `first ${first}, then ${second}, back ${back}, closed ${closed}, answer ${answer}`];
  });
  await page.close();
}

async function radioPage(context) {
  const page = await newPage(context, base + '/#radio');
  await page.waitForSelector(idOf('lab-fruit'));
  await settle(page);
  const inputs = (group) => `${idOf(group)} input[type="radio"]`;
  const checkedOf = (group) =>
    page.evaluate((sel) => Array.from(document.querySelectorAll(sel)).filter((input) => input.checked).map((input) => input.value).join(','), inputs(group));
  const activeValue = () => page.evaluate(() => {
    const active = document.activeElement;
    return active && active.type === 'radio' ? active.value : active ? active.tagName : 'none';
  });

  // First, on the page as it was made: the Tab order. A group is one Tab stop, on the checked radio.
  await check('radio: a group is one Tab stop, on the checked radio, and the focus ring is drawn on its mark', async () => {
    await page.focus(idOf('lab-before'));
    await page.keyboard.press('Tab');
    const single = await activeValue();
    await page.keyboard.press('Tab');
    const fruit = await activeValue();
    const ring = await page.evaluate(() => {
      const mark = document.activeElement.nextElementSibling;
      const style = getComputedStyle(mark);
      return style.outlineStyle + ' ' + style.outlineWidth;
    });
    await page.keyboard.press('Tab');
    const size = await activeValue();
    return [single === 'on' && fruit === 'Pear' && size === 'Medium' && ring.indexOf('solid') === 0, `single ${single}, fruit group ${fruit}, size group ${size}, ring ${ring}`];
  });

  await check('radio: the arrow keys move the selection inside a group and leave the other groups alone', async () => {
    await page.focus(`${idOf('lab-fruit')} input[value="Pear"]`);
    await page.keyboard.press('ArrowRight');
    const afterRight = await checkedOf('lab-fruit');
    const focused = await activeValue();
    await page.keyboard.press('ArrowLeft');
    const afterLeft = await checkedOf('lab-fruit');
    const size = await checkedOf('lab-size');
    return [afterRight === 'Orange' && focused === 'Orange' && afterLeft === 'Pear' && size === 'Medium', `right ${afterRight} (focus ${focused}), left ${afterLeft}, size group ${size}`];
  });

  await check('radio: a click selects a radio and unchecks the previous one, in the view and in the state', async () => {
    await page.click(`${idOf('lab-fruit')} input[value="Apple"]`);
    const checked = await checkedOf('lab-fruit');
    const state = await textOf(page, idOf('lab-value'));
    return [checked === 'Apple' && state === 'Apple', `checked ${checked}, state ${state}`];
  });

  await check('radio: selecting does not change a size or move a neighbour', async () => {
    const read = () =>
      page.evaluate(() =>
        Array.from(document.querySelectorAll('main label')).map((label) => {
          const r = label.getBoundingClientRect();
          return [r.x, r.y + window.scrollY, r.width, r.height].map((value) => Math.round(value * 100) / 100).join(',');
        }).join(' | ')
      );
    const before = await read();
    await page.click(`${idOf('lab-fruit')} input[value="Orange"]`);
    await page.click(`${idOf('lab-size')} input[value="Large"]`);
    const after = await read();
    return [before === after, before === after ? 'same boxes' : 'a box moved'];
  });

  await check('radio button: the buttons are 32px high, share a border, and only the outer corners are round', async () => {
    const info = await page.evaluate((sel) => {
      return Array.from(document.querySelectorAll(sel)).map((input) => {
        const label = input.parentElement;
        const r = label.getBoundingClientRect();
        const style = getComputedStyle(label);
        return { height: r.height, x: r.x, right: r.right, left: style.borderTopLeftRadius, rightRadius: style.borderTopRightRadius, border: style.borderTopWidth };
      });
    }, inputs('lab-size'));
    const heights = info.every((item) => Math.abs(item.height - 32) < 0.5);
    const corners = info[0].left === '6px' && info[0].rightRadius === '0px' && info[1].left === '0px' && info[1].rightRadius === '0px' && info[2].rightRadius === '6px';
    const shared = Math.abs(info[1].x - (info[0].right - 1)) < 0.5;
    return [info.length === 3 && heights && corners && shared, `heights ${info.map((item) => item.height).join(',')}, corners ${info.map((item) => item.left + '/' + item.rightRadius).join(' ')}, overlap ${shared}`];
  });

  await check('radio button: the checked solid button is filled', async () => {
    // The fill changes over 0.2 s after the click of the check before.
    await settle(page);
    const color = await page.evaluate((sel) => getComputedStyle(document.querySelector(sel).parentElement).backgroundColor, `${idOf('lab-size')} input:checked`);
    // The pointer is still over the button after the click, so the fill may be the hover shade; it must be a fill.
    return [color !== 'rgb(255, 255, 255)' && color !== 'rgba(0, 0, 0, 0)', color];
  });

  await check('radio: a group without a name has no form owner, and its arrow keys still work', async () => {
    await page.click(`${idOf('lab-vertical')} input[value="Free"]`);
    await page.keyboard.press('ArrowDown');
    const checked = await checkedOf('lab-vertical');
    const owner = await page.evaluate((sel) => Array.from(document.querySelectorAll(sel)).map((input) => input.form === null).join(','), inputs('lab-vertical'));
    return [checked === 'Team' && owner === 'true,true', `checked ${checked}, no form owner ${owner}`];
  });

  await page.close();
}

async function gridPage(context) {
  const page = await newPage(context, base + '/#grid');
  // The host is an empty block with no height until a row is drawn, so it is waited for as attached, not as visible.
  await page.waitForSelector(idOf('host'), { state: 'attached' });
  const draw = (scenes, width) => page.evaluate((args) => window.__gridLab.set(args[0], args[1]), [scenes, width]);
  const boxes = (id) =>
    page.evaluate((rowId) => {
      const host = document.querySelector('[data-testid="host"]').getBoundingClientRect();
      return Array.from(document.querySelectorAll('[data-testid="' + rowId + '"] > .ads-col > .box')).map((box) => {
        const r = box.getBoundingClientRect();
        return { x: r.left - host.left, y: r.top - host.top, w: r.width };
      });
    }, id);
  const near = (a, b) => Math.abs(a - b) < 0.6;
  const cols = (count, span) => Array.from({ length: count }, () => ({ span, height: 10 }));

  await check('grid: a column is (W + gutter) * span / 24 - gutter wide, in the places of the Ant Design demo', async () => {
    await draw([{ id: 'row', gutter: 32, cols: cols(4, 6) }], 488);
    const found = await boxes('row');
    const ok = found.length === 4 && found.every((box, i) => near(box.w, 98) && near(box.x, i * 130));
    return [ok, found.map((box) => `${Math.round(box.x)}+${Math.round(box.w)}`).join(' ')];
  });

  await check('grid: a Row is as wide as its parent, whatever the gutter, and the page does not scroll sideways', async () => {
    await draw([{ id: 'row', gutter: 24, cols: cols(4, 6) }], 500);
    const row = await page.evaluate(() => {
      const r = document.querySelector('[data-testid="row"]').getBoundingClientRect();
      const host = document.querySelector('[data-testid="host"]').getBoundingClientRect();
      return { dx: r.left - host.left, w: r.width, over: document.documentElement.scrollWidth - document.documentElement.clientWidth };
    });
    return [near(row.dx, 0) && near(row.w, 500) && row.over === 0, `offset ${row.dx}, width ${row.w}, overflow ${row.over}`];
  });

  await check('grid: the vertical gutter is the gap between the lines', async () => {
    await draw([{ id: 'row', gutter: [16, 24], cols: cols(8, 6).map(() => ({ span: 6, height: 30 })) }], 800);
    const found = await boxes('row');
    return [found.length === 8 && near(found[4].y - (found[0].y + 30), 24), `first line ${Math.round(found[0].y)}, second ${Math.round(found[4].y)}`];
  });

  await check('grid: offset, push and pull move columns by 24ths of the Row', async () => {
    await draw([{ id: 'row', gutter: 0, cols: [{ span: 6, offset: 6, height: 10 }, { span: 6, push: 6, height: 10 }, { span: 6, pull: 12, height: 10 }] }], 480);
    const found = await boxes('row');
    return [near(found[0].x, 120) && near(found[1].x, 360) && near(found[2].x, 120 + 120 + 120 - 240), found.map((box) => Math.round(box.x)).join(' ')];
  });

  await check('grid: justify and align place the columns', async () => {
    await draw([{ id: 'row', justify: 'space-between', align: 'bottom', cols: [{ span: 4, height: 20 }, { span: 4, height: 60 }] }], 480);
    const found = await boxes('row');
    return [found.length === 2 && near(found[0].x, 0) && near(found[1].x + found[1].w, 480) && near(found[0].y, 40), found.map((box) => Math.round(box.x) + ',' + Math.round(box.y)).join(' ')];
  });

  await check('grid: columns of 24 do not wrap by rounding (a sample of widths, gutters and partitions)', async () => {
    const parts = [[24], [12, 12], [8, 8, 8], [6, 6, 6, 6], [4, 4, 4, 4, 4, 4], [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], [5, 7, 12], [9, 5, 10]];
    const scenes = [];
    [0, 8, 16, 32].forEach((gutter) => parts.forEach((spans, i) => scenes.push({ id: 'p' + gutter + '-' + i, gutter, cols: spans.map((span) => ({ span, height: 4 })) })));
    await draw(scenes, 1000);
    const wrapped = await page.evaluate(() => {
      const host = document.querySelector('[data-testid="host"]');
      const rows = Array.from(host.querySelectorAll(':scope > .ads-row'));
      const found = [];
      for (let width = 420; width <= 1500; width += 5) {
        host.style.width = width + 'px';
        rows.forEach((row) => {
          const tops = {};
          Array.from(row.querySelectorAll(':scope > .ads-col')).forEach((col) => { tops[Math.round(col.getBoundingClientRect().top)] = true; });
          if (Object.keys(tops).length > 1) found.push(row.getAttribute('data-testid') + ' at ' + width);
        });
      }
      return found;
    });
    return [wrapped.length === 0, wrapped.slice(0, 3).join(', ')];
  });

  await check('grid: the responsive values switch at 576, 768, 992, 1200, 1600 and 1920 px', async () => {
    await draw([{ id: 'row', cols: [{ xs: 2, sm: 4, md: 6, lg: 8, xl: 10, xxl: 12, xxxl: 14, height: 10 }] }], 960);
    const steps = [[575, 2], [576, 4], [767, 4], [768, 6], [991, 6], [992, 8], [1199, 8], [1200, 10], [1599, 10], [1600, 12], [1919, 12], [1920, 14]];
    const bad = [];
    for (const step of steps) {
      await page.setViewportSize({ width: step[0], height: VIEWPORT.height });
      const found = await boxes('row');
      if (!near(found[0].w, (960 * step[1]) / 24)) bad.push(step[0] + 'px: ' + Math.round(found[0].w));
    }
    return [bad.length === 0, bad.join(', ')];
  });

  await check('grid: Breakpoints names the screen and follows a resize', async () => {
    const seen = [];
    for (const step of [[500, 'xs'], [800, 'md'], [1300, 'xl'], [2000, 'xxxl'], [575, 'xs'], [576, 'sm']]) {
      await page.setViewportSize({ width: step[0], height: VIEWPORT.height });
      await settle(page);
      seen.push(step[0] + ':' + (await textOf(page, idOf('current'))));
      if ((await textOf(page, idOf('current'))) !== step[1]) return [false, seen.join(' ')];
    }
    return [true, seen.join(' ')];
  });

  await check('grid: right to left mirrors an offset', async () => {
    await page.setViewportSize(VIEWPORT);
    await page.evaluate(() => { document.documentElement.dir = 'rtl'; });
    await draw([{ id: 'row', cols: [{ span: 6, offset: 6, height: 10 }] }], 480);
    const found = await boxes('row');
    await page.evaluate(() => { document.documentElement.dir = 'ltr'; });
    return [near(found[0].x + found[0].w, 480 - 120), Math.round(found[0].x) + '+' + Math.round(found[0].w)];
  });

  await page.close();
}

async function spinPage(context) {
  const page = await newPage(context, base + '/#spin');
  await page.waitForFunction(() => Boolean(window.__spinLab));
  const mount = (props, content, options) =>
    page.evaluate((args) => window.__spinLab.set(args), Object.assign({ props: props, content: content || 'none' }, options || {}));
  const rect = (selector) => rectOf(page, selector);
  const near = (a, b, tolerance) => Math.abs(a - b) <= (tolerance === undefined ? 1 : tolerance);
  const cx = (r) => r.x + r.width / 2;
  const cy = (r) => r.y + r.height / 2;

  await check('spin: the dot box is 14, 20 and 32 px, the root is exactly that without a description', async () => {
    const sizes = [];
    for (const size of ['small', 'medium', 'large']) {
      await mount({ size: size, 'aria-label': 'Loading' });
      const r = await rect('.ads-spin');
      sizes.push(Math.round(r.width) + 'x' + Math.round(r.height));
    }
    return [sizes.join(' ') === '14x14 20x20 32x32', sizes.join(' ')];
  });

  await check('spin: the indicator is centered over the description, 12 px apart', async () => {
    await mount({ description: 'Loading' });
    const root = await rect('.ads-spin');
    const part = await rect('.ads-spin-indicator');
    const text = await rect('.ads-spin-description');
    const gap = text.y - (part.y + part.height);
    return [near(cx(part), cx(root)) && near(cx(text), cx(root)) && near(gap, 12, 0.6), 'gap ' + gap];
  });

  await check('spin: the dots turn and pulse (a running animation whose clock moves)', async () => {
    await mount({ 'aria-label': 'Loading' });
    const sample = () =>
      page.evaluate(() => {
        const found = document.querySelector('.ads-spin-dots').getAnimations()[0];
        return found ? { state: found.playState, time: Number(found.currentTime) } : null;
      });
    const first = await sample();
    await page.waitForTimeout(250);
    const second = await sample();
    return [Boolean(first && second && second.state === 'running' && second.time > first.time), JSON.stringify([first, second])];
  });

  await check('spin: embedded: the indicator is centered in the content, the content is dimmed and takes no pointer', async () => {
    await mount({ 'aria-label': 'Loading' }, 'button');
    await settle(page);
    const covered = await rect('.ads-spin-container');
    const part = await rect('.ads-spin-indicator');
    const style = await page.evaluate(() => {
      const s = getComputedStyle(document.querySelector('.ads-spin-container'));
      return { opacity: s.opacity, events: s.pointerEvents };
    });
    const button = await rect(idOf('inner-button'));
    await page.mouse.click(cx(button), cy(button));
    const clicks = await page.evaluate(() => window.__spinLab.clicks());
    const centered = near(cx(part), cx(covered)) && near(cy(part), cy(covered));
    return [centered && style.opacity === '0.5' && style.events === 'none' && clicks === 0, JSON.stringify(style) + ' clicks ' + clicks];
  });

  await check('spin: the content does not move or resize when spinning toggles', async () => {
    await mount({ spinning: false, description: 'Loading' }, 'text');
    const before = JSON.stringify([await rect('.ads-spin-container'), await rect(idOf('after'))]);
    await page.evaluate(() => window.__spinLab.update({ spinning: true }));
    await settle(page);
    const during = JSON.stringify([await rect('.ads-spin-container'), await rect(idOf('after'))]);
    return [before === during, before === during ? '' : before + ' -> ' + during];
  });

  await check('spin: the delay holds the indicator back for the whole time (the clock of the page)', async () => {
    await mount({ delay: 400, description: 'Loading' }, 'text');
    await page.waitForSelector('[role="status"]', { timeout: 5000 });
    const waited = await page.evaluate(() => window.__spinLab.appearedAt - window.__spinLab.mountedAt);
    return [waited >= 390 && waited < 3000, 'waited ' + Math.round(waited) + ' ms'];
  });

  await check('spin: fullscreen covers the viewport, centers the indicator and takes the clicks', async () => {
    await mount({ fullscreen: true, description: 'Loading' });
    const box = await rect('.ads-spin-fullscreen');
    const section = await rect('.ads-spin-section');
    const outside = await rect(idOf('outside'));
    const hit = await page.evaluate(
      (point) => Boolean(document.elementFromPoint(point[0], point[1]).closest('.ads-spin-fullscreen')),
      [cx(outside), cy(outside)]
    );
    const covers = box.x === 0 && box.y === 0 && box.width === VIEWPORT.width && box.height === VIEWPORT.height;
    return [covers && near(cx(section), VIEWPORT.width / 2, 1.5) && near(cy(section), VIEWPORT.height / 2, 1.5) && hit, JSON.stringify(box)];
  });

  await check('spin: the progress ring fills the dot box and starts at 12 o\'clock', async () => {
    await mount({ percent: 25, size: 'large', 'aria-label': 'Upload' });
    const svg = await rect('svg.ads-spin-ring');
    const arc = await page.evaluate(() => {
      const circle = document.querySelector('.ads-spin-ring-arc');
      return { offset: circle.getAttribute('stroke-dashoffset'), transform: circle.getAttribute('transform') };
    });
    return [near(svg.width, 32, 0.6) && arc.offset === '75' && arc.transform === 'rotate(-90 50 50)', JSON.stringify(arc)];
  });

  await check('spin: right to left: the first dot is at the right edge and the indicator stays centered', async () => {
    await mount({ description: 'Loading' }, 'none', { dir: 'rtl' });
    const root = await rect('.ads-spin');
    const part = await rect('.ads-spin-indicator');
    const first = await page.evaluate(() => document.querySelector('.ads-spin-dots > span').offsetLeft);
    return [near(cx(part), cx(root)) && first > part.width / 2 - 1, 'first dot at ' + first];
  });

  await page.close();
}

async function emptyPage(context) {
  const page = await newPage(context, base + '/#empty');
  await page.waitForFunction(() => Boolean(window.__emptyLab));
  await settle(page);
  const mount = (props) => page.evaluate((next) => window.__emptyLab.set({ props: next }), props);
  const rect = (selector) => rectOf(page, selector);

  await check('empty: the default picture fills its 100px box, centered, and the text is under it', async () => {
    await mount({});
    const box = await rect('[data-testid="empty"] .ads-empty-image');
    const drawing = await rect('[data-testid="empty"] svg');
    const text = await rect('[data-testid="empty"] .ads-empty-description');
    const centered = Math.abs(drawing.x + drawing.width / 2 - (box.x + box.width / 2)) <= 1;
    const gap = text.y - box.bottom;
    return [box.height === 100 && Math.abs(drawing.height - 100) <= 0.5 && centered && Math.abs(gap - 8) <= 1, `box ${box.height}, drawing ${drawing.width}x${drawing.height}, gap ${gap}`];
  });

  await check('empty: the simple picture is 40px high with 32px above and below', async () => {
    await mount({ image: 'simple' });
    const box = await rect('[data-testid="empty"] .ads-empty-image');
    const margins = await page.evaluate(() => {
      const style = getComputedStyle(document.querySelector('[data-testid="empty"]'));
      return style.marginTop + ' ' + style.marginBottom;
    });
    return [box.height === 40 && margins === '32px 32px', `box ${box.height}, margins ${margins}`];
  });

  await check('empty: the empty list of a Select shows the small picture, 35px high', async () => {
    await page.click(idOf('select'));
    await page.waitForSelector(PANEL + ' .ads-empty');
    await settle(page);
    const box = await rect(PANEL + ' .ads-empty-image');
    const drawing = await rect(PANEL + ' svg.ads-empty-image-simple');
    await page.screenshot({ path: path.join(outDir, `${engine}-empty.png`) });
    return [box.height === 35 && Math.abs(drawing.height - 35) <= 0.5, `box ${box.height}, drawing ${drawing.width}x${drawing.height}`];
  });

  await page.close();
}

async function dividerPage(context) {
  const page = await newPage(context, base + '/#divider');
  await page.waitForFunction(() => Boolean(window.__dividerLab));
  await settle(page);
  const show = (scene) => page.evaluate((next) => window.__dividerLab.set(Object.assign({ props: {} }, next)), scene);
  const rect = (selector) => rectOf(page, selector);

  await check('divider: a titled line at the start gives the near piece 5% of the free width (flex-grow from a token)', async () => {
    await show({ props: { titlePlacement: 'start' }, title: 'Title' });
    const root = await rect(idOf('divider'));
    const start = await rect(idOf('divider') + ' .ads-divider-rail-start');
    const text = await rect(idOf('divider') + ' .ads-divider-content');
    const free = root.width - text.width;
    return [Math.abs(start.width - free * 0.05) <= 1 && start.height === 1, `start ${start.width} of ${free}, height ${start.height}`];
  });

  await check('divider: a vertical line inside a paragraph is 0.9em high and 8px from its neighbors', async () => {
    await show({ props: { vertical: true }, place: 'paragraph' });
    const line = await rect(idOf('divider'));
    const edit = await rect(idOf('paragraph') + ' a');
    const inside = await page.evaluate(() => Boolean(document.querySelector('[data-testid="paragraph"] .ads-divider')));
    return [inside && line.width === 1 && Math.abs(line.height - 12.6) <= 0.5 && Math.abs(line.x - edit.right - 8) <= 0.5, `${line.width}x${line.height}, gap ${line.x - edit.right}`];
  });

  await check('divider: a vertical line in a row of actions (a flex row, items stretched) stands in the middle of the row', async () => {
    await show({ props: { vertical: true }, place: 'toolbar' });
    const line = await rect(idOf('divider'));
    const row = await rect(idOf('toolbar'));
    const off = line.y + line.height / 2 - (row.y + row.height / 2);
    return [Math.abs(off) <= 1.5, `off the middle by ${off}`];
  });

  await page.close();
}

async function alertPage(context) {
  const page = await newPage(context, base + '/#alert');
  await page.waitForFunction(() => Boolean(window.__alertLab));
  await settle(page);
  const show = (scene) => page.evaluate((next) => window.__alertLab.set(Object.assign({ props: {} }, next)), scene);
  const rect = (selector) => rectOf(page, selector);

  await check('alert: one line is 40px high, the icon 14px, the cross 12px at the end', async () => {
    await show({ props: { title: 'Saved', showIcon: true, closable: true } });
    const root = await rect(idOf('alert'));
    const icon = await rect(idOf('alert') + ' .ads-alert-icon svg');
    const cross = await rect(idOf('alert') + ' .ads-alert-close svg');
    return [Math.abs(root.height - 40) <= 0.5 && icon.width === 14 && cross.width === 12 && Math.abs(root.right - cross.right - 13) <= 0.5, `${root.height}, icon ${icon.width}, cross ${cross.width}, end ${root.right - cross.right}`];
  });

  await check('alert: a press on the cross folds it away, then onafterclose is called', async () => {
    await show({ props: { title: 'Saved', closable: true } });
    await page.click(idOf('alert') + ' .ads-alert-close');
    await page.waitForFunction(() => !document.querySelector('[data-testid="alert"]'));
    const log = await page.evaluate(() => document.querySelector('[data-testid="log"]').textContent);
    return [log === 'close after', log];
  });

  await page.close();
}

async function virtualListPage(context) {
  const page = await newPage(context, base + '/#vlist');
  await page.waitForSelector(idOf('main') + ' .row');
  await settle(page);
  const AREA = idOf('main') + ' .ads-vlist';
  const count = () => page.evaluate((sel) => document.querySelectorAll(sel + ' .row').length, AREA);
  const scrollAreaTo = (position) => page.evaluate(([sel, to]) => (document.querySelector(sel).scrollTop = to), [AREA, position]);

  await check('virtual list: only the rows near the view are in the page, also after a scroll', async () => {
    const before = await count();
    await scrollAreaTo(100000);
    await settle(page);
    const after = await count();
    return [before > 5 && before < 50 && after > 5 && after < 50, `rows ${before}, then ${after}`];
  });

  await check('virtual list: scrollTo puts the row at the top of the area', async () => {
    await page.click(idOf('to-top'));
    await settle(page);
    const gap = await page.evaluate((sel) => {
      const area = document.querySelector(sel);
      const row = area.querySelector('.row[data-id="row 5000"]');
      return row ? row.getBoundingClientRect().top - area.getBoundingClientRect().top : null;
    }, AREA);
    return [gap !== null && Math.abs(gap) <= 1, `gap ${gap}`];
  });

  await check('virtual list: a focused row keeps the focus when it is scrolled away', async () => {
    await page.focus(`${AREA} .row[data-id="row 5003"]`);
    await scrollAreaTo(0);
    await settle(page);
    const id = await page.evaluate(() => document.activeElement.getAttribute('data-id'));
    return [id === 'row 5003', `focus on ${id}`];
  });

  await page.close();
}

async function tablePage(context) {
  const page = await newPage(context, base + '/#table');
  await page.waitForSelector(idOf('basic') + ' table');
  await settle(page);
  const near = (a, b) => Math.abs(a - b) < 0.6;

  await check('table: a large row is 55px, a cell has 16px of padding', async () => {
    const row = await rectOf(page, idOf('basic') + ' tbody > tr');
    const padding = await page.evaluate((sel) => getComputedStyle(document.querySelector(sel)).paddingTop, idOf('basic') + ' tbody td:nth-child(2)');
    return [near(row.height, 55) && padding === '16px', `row ${row.height}, padding ${padding}`];
  });

  await check('table: a click on a sortable header sorts and the header says so', async () => {
    await page.click(idOf('basic') + ' th:nth-child(3) .ads-table-column-sorters');
    await settle(page);
    const sort = await attributeOf(page, idOf('basic') + ' th:nth-child(3)', 'aria-sort');
    return [sort === 'ascending', `aria-sort ${sort}`];
  });

  await check('table: fixed columns stay at their edge while the body scrolls sideways', async () => {
    const area = idOf('fixed') + ' .ads-table-content';
    await page.evaluate((sel) => {
      const element = document.querySelector(sel);
      element.scrollLeft = 300;
      element.scrollTop = 120;
    }, area);
    await settle(page);
    const box = await rectOf(page, area);
    const name = await rectOf(page, idOf('fixed') + ' tbody td');
    const head = await rectOf(page, idOf('fixed') + ' thead th');
    return [near(name.x, box.x) && near(head.y, box.y), `name ${name.x} / ${box.x}, header ${head.y} / ${box.y}`];
  });

  await check('table: a virtual table of 10 000 rows draws few of them', async () => {
    const count = await page.evaluate((sel) => document.querySelectorAll(sel).length, idOf('virtual') + ' tbody > tr.ads-table-row');
    return [count > 0 && count < 60, `rows ${count}`];
  });

  await check('table: the filter opens its panel and OK applies it', async () => {
    await page.click(idOf('basic') + ' [aria-label="Filter menu: City"]');
    await settle(page);
    await page.evaluate(() => document.querySelectorAll('[role="menuitemcheckbox"]')[1].click());
    await page.evaluate(() => document.querySelector('.ads-table-filter-buttons button:last-child').click());
    await settle(page);
    const status = await page.evaluate((sel) => document.querySelector(sel).textContent, idOf('basic-status'));
    return [status.includes('"city":["Paris"]'), status];
  });

  await page.screenshot({ path: path.join(outDir, `${engine}-table.png`) });
  await page.close();
}

async function treePage(context) {
  const page = await newPage(context, base + '/#tree');
  await page.waitForSelector(idOf('main') + ' [role="treeitem"]');
  await settle(page);
  const MAIN = idOf('main') + ' [role="treeitem"]';
  const row = (pos) => `${idOf('main')} [data-pos="${pos}"]`;
  const near = (a, b) => Math.abs(a - b) < 0.6;

  await check('tree: a row is 24px with 4px under it, a level 24px, the switcher 24px, the box 16px', async () => {
    const [first, second] = [await rectOf(page, row('0-0')), await rectOf(page, row('0-0-0'))];
    const outer = await rectOf(page, `${row('0-0')} .ads-tree-switcher`);
    const inner = await rectOf(page, `${row('0-0-0')} .ads-tree-switcher`);
    const box = await rectOf(page, `${row('0-0')} .ads-checkbox-icon`);
    const ok = near(second.y - first.y, 28) && near(inner.x - outer.x, 24) && near(outer.width, 24) && near(box.width, 16) && near(box.height, 16);
    return [ok, `step ${second.y - first.y}, level ${inner.x - outer.x}, switcher ${outer.width}, box ${box.width}`];
  });

  await check('tree: a click selects, a key moves and Space checks', async () => {
    await page.click(`${row('0-0-0')} .ads-tree-content`);
    const selected = await attributeOf(page, row('0-0-0'), 'aria-selected');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Space');
    const checked = await attributeOf(page, row('0-0'), 'aria-checked');
    return [selected === 'true' && checked === 'true', `selected ${selected}, checked ${checked}`];
  });

  await check('tree: a click on the switcher closes the branch', async () => {
    const before = await page.evaluate((sel) => document.querySelectorAll(sel).length, MAIN);
    await page.click(`${row('0-0')} .ads-tree-switcher`);
    await settle(page);
    const after = await page.evaluate((sel) => document.querySelectorAll(sel).length, MAIN);
    return [before === 8 && after === 3, `rows ${before} -> ${after}`];
  });

  await check('tree: a virtual tree draws few rows and scrolls to a node', async () => {
    await page.click(idOf('scroll'));
    await settle(page);
    const info = await page.evaluate((sel) => {
      const area = document.querySelector(sel + ' .ads-vlist');
      const rows = area.querySelectorAll('[role="treeitem"]');
      const target = Array.from(rows).find((item) => item.textContent.trim() === 'item 50.3');
      return { rows: rows.length, gap: target ? target.getBoundingClientRect().top - area.getBoundingClientRect().top : null };
    }, idOf('virtual'));
    return [info.rows < 40 && info.gap !== null && Math.abs(info.gap) <= 1, `rows ${info.rows}, gap ${info.gap}`];
  });

  await page.screenshot({ path: path.join(outDir, `${engine}-tree.png`) });
  await page.close();
}

async function selectPage(context) {
  const page = await newPage(context, base + '/#select');
  await page.waitForSelector(idOf('single'));
  await settle(page);

  await check('select: the fields are 40, 32 and 24px high', async () => {
    const sizes = [];
    for (const [size, height] of [['large', 40], ['medium', 32], ['small', 24]]) {
      const r = await rectOf(page, idOf(`size-${size}`), '.ads-select');
      sizes.push(`${size} ${r ? r.height : 'none'}`);
      if (!r || Math.abs(r.height - height) > 0.5) return [false, sizes.join(', ')];
    }
    return [true, sizes.join(', ')];
  });

  await check('select: a click opens the panel under the field, inside the viewport, and an option can be picked', async () => {
    await page.click(idOf('single'));
    await page.waitForSelector(PANEL);
    await settle(page);
    const field = await rectOf(page, idOf('single'), '.ads-select');
    const panel = await rectOf(page, PANEL);
    const options = await optionsOf(page);
    await page.screenshot({ path: path.join(outDir, `${engine}-select-open.png`) });
    const inside = panel.x >= -1 && panel.right <= VIEWPORT.width + 1 && panel.y >= -1 && panel.bottom <= VIEWPORT.height + 1;
    const below = panel.y >= field.bottom - 2;
    if (options.length < 3) return [false, `${options.length} options`];
    const happy = options.filter((option) => option.text === 'Happy')[0];
    await page.mouse.click(happy.x, happy.y);
    await settle(page);
    const value = await textOf(page, idOf('single-value'));
    const changes = await textOf(page, idOf('changes'));
    return [inside && below && value === 'happy' && changes === '1', `panel ${Math.round(panel.x)},${Math.round(panel.y)} ${Math.round(panel.width)}x${Math.round(panel.height)} field bottom ${Math.round(field.bottom)}; value=${value} changes=${changes}`];
  });

  await check('select: ArrowDown opens, Escape closes', async () => {
    await page.focus(idOf('search'));
    await page.keyboard.press('ArrowDown');
    await page.waitForSelector(PANEL);
    await page.keyboard.press('Escape');
    await settle(page);
    const left = await page.evaluate((panel) => document.querySelectorAll(panel).length, PANEL);
    return [left === 0, `${left} panels left open`];
  });

  await check('select search: typing filters the options', async () => {
    await page.focus(idOf('search'));
    await page.keyboard.type('happ');
    await page.waitForSelector(PANEL);
    await settle(page);
    const options = await optionsOf(page);
    await page.keyboard.press('Escape');
    await settle(page);
    return [options.length === 1 && options[0].text === 'Happy', options.map((option) => option.text).join(' | ')];
  });

  await check('select at the bottom of the page: the panel opens above the field and stays in the viewport', async () => {
    await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'end' }), idOf('bottom'));
    await settle(page);
    await page.click(idOf('bottom'));
    await page.waitForSelector(PANEL);
    await settle(page);
    const field = await rectOf(page, idOf('bottom'), '.ads-select');
    const panel = await rectOf(page, PANEL);
    await page.screenshot({ path: path.join(outDir, `${engine}-select-flip.png`) });
    const above = panel.bottom <= field.y + 2;
    const inside = panel.y >= -1 && panel.bottom <= VIEWPORT.height + 1;
    return [above && inside, `field ${Math.round(field.y)}-${Math.round(field.bottom)}, panel ${Math.round(panel.y)}-${Math.round(panel.bottom)}, viewport ${VIEWPORT.height}`];
  });

  await page.close();
}

async function formPage(context) {
  const page = await newPage(context, base + '/#form');
  await page.waitForSelector(idOf('lab-basic'));
  const yOf = (testid) => rectOf(page, idOf(testid)).then((rect) => rect && rect.y);

  await check('form: one line of message changes neither the height of the item nor the position of the next one', async () => {
    const before = { item: await rectOf(page, idOf('item-check')), last: await yOf('item-last') };
    await page.click(idOf('validate-check'));
    await page.waitForSelector(idOf('item-check') + ' .ads-form-item-help-item');
    await settle(page);
    const after = { item: await rectOf(page, idOf('item-check')), last: await yOf('item-last') };
    return [Math.abs(after.last - before.last) < 0.6 && Math.abs(after.item.height - before.item.height) < 0.6, `next item ${before.last} -> ${after.last}, item height ${before.item.height} -> ${after.item.height}`];
  });

  await check('form: the message is under the control, in its column', async () => {
    const input = await rectOf(page, idOf('input-check'), '.ads-input');
    const message = await rectOf(page, idOf('item-check') + ' .ads-form-item-help-item');
    return [message.y >= input.bottom - 1 && Math.abs(message.x - input.x) < 1.5, `input ${Math.round(input.x)},${Math.round(input.bottom)} message ${Math.round(message.x)},${Math.round(message.y)}`];
  });

  await check('form: the label is left of the control from 576 px and above it up to 575 px', async () => {
    await page.setViewportSize({ width: 1000, height: 800 });
    const wideLabel = await rectOf(page, idOf('item-user') + ' label');
    const wideInput = await rectOf(page, idOf('input-user'), '.ads-input');
    await page.setViewportSize({ width: 575, height: 800 });
    const narrowLabel = await rectOf(page, idOf('item-user') + ' label');
    const narrowInput = await rectOf(page, idOf('input-user'), '.ads-input');
    await page.setViewportSize(VIEWPORT);
    const wide = wideLabel.right <= wideInput.x + 1;
    const narrow = narrowLabel.bottom <= narrowInput.y + 1 && Math.abs(narrowLabel.x - narrowInput.x) < 1.5;
    return [wide && narrow, `wide: label right ${Math.round(wideLabel.right)} input x ${Math.round(wideInput.x)}; narrow: label bottom ${Math.round(narrowLabel.bottom)} input y ${Math.round(narrowInput.y)}`];
  });

  await check('form: inline layout puts the items in one line, vertical puts the label above the control', async () => {
    const a = await rectOf(page, idOf('i-item-a'));
    const b = await rectOf(page, idOf('i-item-b'));
    const label = await rectOf(page, idOf('v-item-a') + ' label');
    const input = await rectOf(page, idOf('v-input-a'), '.ads-input');
    return [Math.abs(a.y - b.y) < 1.5 && b.x >= a.right && label.bottom <= input.y, `inline ${Math.round(a.y)}/${Math.round(b.y)}, vertical label bottom ${Math.round(label.bottom)} input y ${Math.round(input.y)}`];
  });

  await check('form: the label is on the right of the control in a right-to-left form', async () => {
    const label = await rectOf(page, idOf('r-item-a') + ' label');
    const input = await rectOf(page, idOf('r-input-a'), '.ads-input');
    return [label.x >= input.right - 1, `label x ${Math.round(label.x)} input right ${Math.round(input.right)}`];
  });

  await check('form: a failed submit focuses the first invalid control and brings it into view', async () => {
    await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'center' }), idOf('tall-submit'));
    await settle(page);
    await page.click(idOf('tall-submit'));
    await page.waitForSelector(idOf('tall-item-38') + ' .ads-form-item-help-item');
    await settle(page);
    const focused = await page.evaluate(() => (document.activeElement && document.activeElement.getAttribute('data-testid')) || '');
    const rect = await rectOf(page, idOf('tall-input-38'));
    return [focused === 'tall-input-38' && rect.y >= 0 && rect.bottom <= VIEWPORT.height, `focused ${focused}, box ${Math.round(rect.y)}-${Math.round(rect.bottom)}`];
  });

  await check('form: the status icons are drawn inside their field, one shape per status', async () => {
    await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'center' }), idOf('lab-feedback'));
    await settle(page);
    const found = await page.evaluate(() =>
      ['success', 'warning', 'error', 'validating'].map((status) => {
        const icon = document.querySelector('[data-testid="f-item-' + status + '"] .ads-form-feedback');
        const field = document.querySelector('[data-testid="f-input-' + status + '"]').closest('.ads-input');
        if (!icon) return null;
        const a = icon.getBoundingClientRect();
        const b = field.getBoundingClientRect();
        return { inside: a.left >= b.left && a.right <= b.right && a.top >= b.top && a.bottom <= b.bottom, shape: icon.querySelector('svg').innerHTML };
      })
    );
    const shapes = found.filter(Boolean).map((icon) => icon.shape);
    return [found.every((icon) => icon && icon.inside) && new Set(shapes).size === 4, found.map((icon) => (icon ? (icon.inside ? 'in' : 'out') : 'none')).join(' ')];
  });

  await check('form: the help icon of a label opens its tooltip on keyboard focus and shows the text', async () => {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.focus(idOf('input-user'));
    await page.keyboard.press('Tab');
    await page.waitForSelector('[role="tooltip"]');
    await settle(page);
    const text = await page.evaluate(() => document.querySelector('[role="tooltip"]').textContent.trim());
    await page.keyboard.press('Escape');
    return [text.indexOf('Pick a strong password') !== -1, text];
  });

  await page.close();
}

async function messagePage(context) {
  const page = await newPage(context, base + '/#message');
  await page.waitForSelector(idOf('before'));
  await settle(page);
  const call = (method, args) => page.evaluate(([name, list]) => { window.__messageLab.message[name].apply(null, list); }, [method, args]);
  const boxes = () => page.evaluate(() => Array.from(document.querySelectorAll('.ads-message')).length);

  await check('message: a message opens 8px from the top, centred, 40px high, with its icon, and a click next to it reaches the page', async () => {
    await call('success', ['Saved', 0]);
    await settle(page);
    const box = await rectOf(page, '.ads-message');
    const icon = await rectOf(page, '.ads-message-icon svg');
    await page.click(idOf('under'));
    const reached = await page.evaluate(() => window.__messageLab.underClicks());
    await call('destroy', []);
    await settle(page);
    const placed = Math.abs(box.y - 8) < 1 && Math.abs(box.height - 40) < 1.5 && Math.abs(box.x + box.width / 2 - VIEWPORT.width / 2) < 1.5;
    return [placed && icon.width === 16 && reached === 1, `y ${box.y}, height ${box.height}, centre ${Math.round(box.x + box.width / 2)}, icon ${icon.width}, page clicks ${reached}`];
  });

  await check('message: it goes after its time, and nothing of the layer is left in the page', async () => {
    await call('info', ['Short', 1]);
    await settle(page);
    const opened = (await boxes()) === 1;
    await page.waitForTimeout(1800);
    const left = await page.evaluate(() => document.querySelectorAll('.ads-message-list').length);
    return [opened && (await boxes()) === 0 && left === 0, `opened ${opened}, boxes ${await boxes()}, layers left ${left}`];
  });

  await check('message: an update by key keeps the height and the place of the box', async () => {
    await call('loading', [{ content: 'Loading', key: 'job', duration: 0 }]);
    await settle(page);
    const before = await rectOf(page, '.ads-message');
    await call('success', [{ content: 'Done, and a longer text', key: 'job', duration: 0 }]);
    await settle(page);
    const after = await rectOf(page, '.ads-message');
    await call('destroy', []);
    await settle(page);
    return [Math.abs(before.height - after.height) < 0.01 && Math.abs(before.y - after.y) < 0.01, `height ${before.height} -> ${after.height}, y ${before.y} -> ${after.y}`];
  });

  await check('message: the close button is 24px, closes the message with a click and with Enter, and shows a focus ring for the keyboard', async () => {
    await call('info', [{ content: 'x', duration: 0, closable: true }]);
    await settle(page);
    const button = await rectOf(page, '.ads-message-close');
    const high = await rectOf(page, '.ads-message');
    await page.click('.ads-message-close');
    await settle(page);
    const clicked = (await boxes()) === 0;
    await call('info', [{ content: 'y', duration: 0, closable: true }]);
    await settle(page);
    await page.focus(idOf('after'));
    await page.keyboard.press('Tab');
    const ring = await page.evaluate(() => {
      const active = document.activeElement;
      return active && active.classList.contains('ads-message-close') ? getComputedStyle(active).outlineStyle : 'not focused';
    });
    await page.keyboard.press('Enter');
    await settle(page);
    const entered = (await boxes()) === 0;
    return [button.width === 24 && Math.abs(high.height - 40) < 1.5 && clicked && entered && ring !== 'none' && ring !== 'not focused', `button ${button.width}, box ${high.height}, click ${clicked}, Enter ${entered}, ring ${ring}`];
  });

  await check('message: a pile of four keeps the newest on top and the older ones inert (the attribute) with no Tab stop; hovering opens it 56px apart', async () => {
    // The pointer is still where the last click left it, on the box: a pile with the pointer in it is open.
    await page.mouse.move(900, 700);
    await call('config', [{ stack: true }]);
    for (let index = 1; index <= 4; index++) await call('info', [{ content: 'm' + index, duration: 0, closable: true }]);
    await settle(page);
    const state = await page.evaluate(() => {
      const items = Array.from(document.querySelectorAll('.ads-message-item'));
      return {
        first: items[0].textContent.replace(/\s+/g, ' ').trim(),
        buried: items.slice(1).every((item) => item.hasAttribute('inert') && item.getAttribute('aria-hidden') === 'true' && item.querySelector('button').getAttribute('tabindex') === '-1'),
        piled: Boolean(document.querySelector('.ads-message-piled'))
      };
    });
    const top = await rectOf(page, '.ads-message');
    await page.mouse.move(top.x + top.width / 2, top.y + top.height / 2);
    await settle(page);
    const ys = await page.evaluate(() => Array.from(document.querySelectorAll('.ads-message')).map((box) => Math.round(box.getBoundingClientRect().y)));
    await page.mouse.move(900, 700);
    await settle(page);
    const piledAgain = await page.evaluate(() => Boolean(document.querySelector('.ads-message-piled')));
    await call('destroy', []);
    await call('config', [{ stack: undefined }]);
    await settle(page);
    const spread = ys.length === 4 && ys.every((y, index) => Math.abs(y - (8 + index * 56)) <= 2);
    return [state.piled && state.buried && /m4$/.test(state.first) && spread && piledAgain, `piled ${state.piled}, buried ${state.buried}, first ${state.first}, rows ${ys.join(',')}, piled again ${piledAgain}`];
  });

  await page.close();
}

async function notificationPage(context) {
  const page = await newPage(context, base + '/#notification');
  await page.waitForSelector(idOf('before'));
  await settle(page);
  const call = (method, args) => page.evaluate(([name, list]) => { window.__notificationLab.notification[name].apply(null, list); }, [method, args]);
  const boxes = () => page.evaluate(() => Array.from(document.querySelectorAll('.ads-notification')).length);

  await check('notification: a box opens 24px from the top and the right, 384px wide, 64px high with a title only, with its icon, and a click next to it reaches the page', async () => {
    await call('success', [{ title: 'Saved', duration: 0 }]);
    await settle(page);
    const box = await rectOf(page, '.ads-notification');
    const icon = await rectOf(page, '.ads-notification-icon svg');
    await page.click(idOf('under'));
    const reached = await page.evaluate(() => window.__notificationLab.underClicks());
    await call('destroy', []);
    await settle(page);
    const placed = Math.abs(box.y - 24) < 1 && Math.abs(box.width - 384) < 1 && Math.abs(box.height - 64) < 1.5 && Math.abs(VIEWPORT.width - 24 - box.right) < 1.5;
    return [placed && icon.width === 24 && reached === 1, `y ${box.y}, width ${box.width}, height ${box.height}, right edge ${Math.round(box.right)}, icon ${icon.width}, page clicks ${reached}`];
  });

  await check('notification: the newest stands nearest the window edge at a top and at a bottom place, the older ones 16px away from it', async () => {
    for (const title of ['one', 'two']) {
      await call('info', [{ title, duration: 0, description: 'text' }]);
      await call('info', [{ title, duration: 0, description: 'text', placement: 'bottomLeft' }]);
    }
    await settle(page);
    const rows = await page.evaluate(() =>
      ['topRight', 'bottomLeft'].map((placement) =>
        Array.from(document.querySelectorAll('.ads-notification-list[data-placement="' + placement + '"] .ads-notification')).map((box) => {
          const r = box.getBoundingClientRect();
          return { text: box.textContent.replace(/\s+/g, ' ').trim().slice(0, 14), y: r.y, bottom: r.bottom };
        })
      )
    );
    await call('destroy', []);
    await settle(page);
    const [top, bottom] = rows;
    const topOk = top.length === 2 && /two/.test(top[0].text) && Math.abs(top[0].y - 24) < 1.5 && Math.abs(top[1].y - (top[0].bottom + 16)) < 1.5;
    const bottomOk = bottom.length === 2 && /two/.test(bottom[1].text) && Math.abs(bottom[1].bottom - (VIEWPORT.height - 24)) < 1.5 && Math.abs(bottom[0].bottom + 16 - bottom[1].y) < 1.5;
    return [topOk && bottomOk, `top ${top.map((r) => r.text + '@' + Math.round(r.y)).join(', ')}; bottom ${bottom.map((r) => r.text + '@' + Math.round(r.bottom)).join(', ')}`];
  });

  await check('notification: it goes after its time, nothing of the layer is left in the page, and the strip runs down', async () => {
    await call('info', [{ title: 'Short', duration: 1.2, showProgress: true }]);
    await settle(page);
    const full = await page.evaluate(() => document.querySelector('.ads-notification-progress-bar').getBoundingClientRect().width);
    await page.waitForTimeout(500);
    const part = await page.evaluate(() => document.querySelector('.ads-notification-progress-bar').getBoundingClientRect().width);
    await page.waitForTimeout(1500);
    const left = await page.evaluate(() => document.querySelectorAll('.ads-notification-layer').length);
    return [full > 100 && part < full - 20 && (await boxes()) === 0 && left === 0, `strip ${Math.round(full)} -> ${Math.round(part)}, boxes ${await boxes()}, layers left ${left}`];
  });

  await check('notification: the close button is 24px, closes with a click and with Enter, and shows a focus ring for the keyboard', async () => {
    await call('info', [{ title: 'x', duration: 0 }]);
    await settle(page);
    const button = await rectOf(page, '.ads-notification-close');
    await page.click('.ads-notification-close');
    await settle(page);
    const clicked = (await boxes()) === 0;
    await call('info', [{ title: 'y', duration: 0 }]);
    await settle(page);
    await page.focus(idOf('after'));
    await page.keyboard.press('Tab');
    const ring = await page.evaluate(() => {
      const active = document.activeElement;
      return active && active.classList.contains('ads-notification-close') ? getComputedStyle(active).outlineStyle : 'not focused';
    });
    await page.keyboard.press('Enter');
    await settle(page);
    const entered = (await boxes()) === 0;
    return [Math.abs(button.width - 24) < 0.5 && clicked && entered && ring !== 'none' && ring !== 'not focused', `button ${button.width}, click ${clicked}, Enter ${entered}, ring ${ring}`];
  });

  await check('notification: a pile of four at a top and at a bottom place keeps the newest in front and the older ones inert; hovering opens the top one 110px apart', async () => {
    await page.mouse.move(100, 400);
    for (let index = 1; index <= 4; index++) {
      await call('info', [{ title: 'm' + index, duration: 0, description: 'text' }]);
      await call('info', [{ title: 'm' + index, duration: 0, description: 'text', placement: 'bottomLeft' }]);
    }
    await settle(page);
    const state = await page.evaluate(() => {
      const one = (placement) => {
        const items = Array.from(document.querySelectorAll('.ads-notification-list[data-placement="' + placement + '"] .ads-notification-item'));
        const front = placement === 'topRight' ? items[0] : items[items.length - 1];
        const behind = items.filter((item) => item !== front);
        return {
          front: front.textContent.replace(/\s+/g, ' ').trim().slice(0, 14),
          buried: behind.every((item) => item.hasAttribute('inert') && item.getAttribute('aria-hidden') === 'true'),
          piled: Boolean(document.querySelector('.ads-notification-list[data-placement="' + placement + '"] .ads-notification-piled'))
        };
      };
      return { top: one('topRight'), bottom: one('bottomLeft') };
    });
    const top = await rectOf(page, '.ads-notification-list[data-placement="topRight"] .ads-notification');
    await page.mouse.move(top.x + top.width / 2, top.y + top.height / 2);
    await settle(page);
    const ys = await page.evaluate(() => Array.from(document.querySelectorAll('.ads-notification-list[data-placement="topRight"] .ads-notification')).map((box) => Math.round(box.getBoundingClientRect().y)));
    const bottomStill = await page.evaluate(() => Boolean(document.querySelector('.ads-notification-list[data-placement="bottomLeft"] .ads-notification-piled')));
    await page.mouse.move(100, 400);
    await settle(page);
    const piledAgain = await page.evaluate(() => Boolean(document.querySelector('.ads-notification-list[data-placement="topRight"] .ads-notification-piled')));
    await call('destroy', []);
    await settle(page);
    const spread = ys.length === 4 && ys.every((y, index) => Math.abs(y - (24 + index * (ys[1] - ys[0]))) <= 2) && Math.abs(ys[1] - ys[0] - 110) <= 3;
    const ok = state.top.piled && state.bottom.piled && state.top.buried && state.bottom.buried && /m4/.test(state.top.front) && /m4/.test(state.bottom.front) && spread && bottomStill && piledAgain;
    return [ok, `top ${JSON.stringify(state.top)}, bottom ${JSON.stringify(state.bottom)}, rows ${ys.join(',')}, bottom still piled ${bottomStill}, piled again ${piledAgain}`];
  });

  await page.close();
}

async function typographyPage(context) {
  const page = await newPage(context, base + '/#typography');
  await page.waitForFunction(() => Boolean(window.__typographyLab));
  const mount = (config) => page.evaluate((args) => window.__typographyLab.set(args), Object.assign({ props: {}, text: 'Hello' }, config));
  const rect = (selector) => rectOf(page, selector);
  const near = (a, b, tolerance) => Math.abs(a - b) <= (tolerance === undefined ? 1 : tolerance);
  const long = 'Ant Design, a design language for background applications, is refined by Ant UED Team. '.repeat(6);

  await check('typography: a level 2 title is 30 px on a 38 px line and a paragraph is 14 on 22', async () => {
    await mount({ kind: 'title', props: { level: 2 } });
    const title = await page.evaluate(() => {
      const s = getComputedStyle(document.querySelector('#host > h2'));
      return [s.fontSize, s.lineHeight, s.fontWeight];
    });
    await mount({ kind: 'paragraph' });
    const text = await page.evaluate(() => {
      const s = getComputedStyle(document.querySelector('#host > div'));
      return [s.fontSize, s.lineHeight];
    });
    return [title.join() === '30px,38px,600' && text.join() === '14px,22px', `${title} / ${text}`];
  });
  await check('typography: copy: the button says Copied, the box does not change', async () => {
    await mount({ kind: 'paragraph', props: { copyable: true } });
    const before = await rect('.ads-typography-copy');
    await page.click('.ads-typography-copy');
    await page.waitForFunction(() => document.querySelector('.ads-typography-copy').getAttribute('aria-label') === 'Copied');
    const after = await rect('.ads-typography-copy');
    return [near(before.width, after.width, 0.5) && near(before.height, after.height, 0.5), `${before.width}x${before.height} -> ${after.width}x${after.height}`];
  });
  await check('typography: a promised text is copied, with a spinner while it is on its way', async () => {
    // The engines of the floor take no promise in a `ClipboardItem` (or have none): the text is awaited and written the usual way.
    await mount({ kind: 'paragraph', props: { copyable: { text: 'Later', pending: 700 } } });
    await page.click('.ads-typography-copy');
    await page.waitForSelector('.ads-typography-copy .ads-icon-loading');
    await page.waitForFunction(() => document.querySelector('.ads-typography-copy').getAttribute('aria-label') === 'Copied');
    return true;
  });
  await check('typography: copy without the Clipboard API goes through execCommand', async () => {
    await mount({ kind: 'paragraph', props: { copyable: true } });
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    });
    await page.click('.ads-typography-copy');
    await page.waitForFunction(() => document.querySelector('.ads-typography-copy').getAttribute('aria-label') === 'Copied');
    return true;
  });
  await check('typography: the edit field is 32 px, takes the focus and moves nothing; Enter keeps the text', async () => {
    await mount({ kind: 'paragraph', asContent: true, props: { editable: true } });
    const next = await rect('#after');
    await page.click('.ads-typography-edit');
    await page.waitForFunction(() => document.activeElement && document.activeElement.tagName === 'TEXTAREA');
    const field = await rect('.ads-typography-edit-content .ads-input');
    const moved = await rect('#after');
    await page.keyboard.type('!');
    await page.keyboard.press('Enter');
    const text = await textOf(page, '.ads-typography-content');
    return [near(field.height, 32) && near(next.y, moved.y, 0.5) && text === 'Hello!', `field ${field.height}, neighbour ${next.y} -> ${moved.y}, ${text}`];
  });
  await check('typography: one row is clipped in CSS and two rows are clamped to 44 px', async () => {
    await mount({ kind: 'paragraph', text: long, width: 400, props: { ellipsis: true } });
    const one = await rect('#host > div');
    const clipped = await page.evaluate(() => {
      const e = document.querySelector('.ads-typography-content');
      return e.scrollWidth > e.clientWidth;
    });
    await mount({ kind: 'paragraph', text: long, width: 400, props: { ellipsis: { rows: 2 } } });
    const two = await rect('#host > div');
    // WebKit 15.4 ends a clamped box at the last glyph, 3 px short of the line (41 for two rows, 63 for three): two whole rows
    // show, the box is a hair lower. Ant Design uses the same CSS and gets the same.
    return [near(one.height, 22) && clipped && two.height >= 40 && two.height <= 45, `${one.height} ${clipped} ${two.height}`];
  });
  await check('typography: the script cut fits two rows with its button at the end and cuts again at another width', async () => {
    await mount({ kind: 'paragraph', text: long, width: 500, props: { ellipsis: { rows: 2, expandable: true, suffix: '--Ant' } } });
    await settle(page);
    const shown = () => page.evaluate(() => document.querySelector('.ads-typography-host > span[aria-hidden="true"]').textContent.length);
    const wide = await shown();
    const root = await rect('#host > div');
    const button = await rect('.ads-typography-expand');
    await page.evaluate(() => {
      document.getElementById('host').style.width = '300px';
    });
    await settle(page);
    const narrow = await shown();
    const after = await rect('#host > div');
    return [near(root.height, 44) && near(after.height, 44) && button.bottom <= root.bottom + 0.5 && narrow < wide, `${root.height} ${after.height} ${wide} ${narrow}`];
  });
  await check('typography: expand shows the whole text', async () => {
    await mount({ kind: 'paragraph', text: long, width: 500, props: { ellipsis: { rows: 2, expandable: true } } });
    await settle(page);
    await page.click('.ads-typography-expand');
    const root = await rect('#host > div');
    return [root.height > 44, root.height];
  });
  await check('typography: a clipped text shows its tip', async () => {
    await mount({ kind: 'paragraph', text: long, width: 400, props: { ellipsis: { tooltip: true } } });
    await page.hover('.ads-typography-content');
    await page.waitForSelector(`${PANEL} .ads-tooltip`);
    return true;
  });
  await check('typography: the shimmer runs', async () => {
    await mount({ kind: 'text', props: { shimmer: true } });
    const name = await page.evaluate(() => getComputedStyle(document.querySelector('#host > span')).animationName);
    return [name !== 'none', name];
  });
}

async function iconPage(context) {
  const page = await newPage(context, base + '/#icon');
  await page.waitForFunction(() => Boolean(window.__iconLab));
  const set = (next) => page.evaluate((args) => window.__iconLab.set(args), next);
  const near = (a, b, tolerance) => Math.abs(a - b) <= (tolerance === undefined ? 0.6 : tolerance);
  const fills = () => page.evaluate(() => Array.prototype.map.call(document.querySelectorAll('[data-testid="icon"] path'), (path) => getComputedStyle(path).fill));

  await check('icon: a drawing is an svg of the text size, drawn (it has a size) and in the SVG namespace', async () => {
    await set({ name: 'StarOutlined', fontSize: 24 });
    const r = await page.evaluate(() => {
      const wrapper = document.querySelector('[data-testid="icon"]');
      const path = wrapper.querySelector('path');
      const box = path.getBBox();
      const box2 = wrapper.getBoundingClientRect();
      return { w: box2.width, h: box2.height, ns: path.namespaceURI, bw: box.width, display: getComputedStyle(wrapper).display };
    });
    return [near(r.w, 24) && near(r.h, 24) && r.ns === 'http://www.w3.org/2000/svg' && r.bw > 1 && r.display === 'inline-flex', JSON.stringify(r)];
  });

  await check('icon: a drawing with a group and defs is drawn (it has a size only when every node is in the SVG namespace)', async () => {
    const r = await page.evaluate(() => {
      const group = document.querySelector('[data-testid="dot-net"] g');
      const box = group.getBBox();
      return { ns: group.namespaceURI, w: box.width, h: box.height };
    });
    return [r.ns === 'http://www.w3.org/2000/svg' && r.w > 1 && r.h > 1, JSON.stringify(r)];
  });

  await check('icon: spin turns the wrapper (a running animation whose clock moves), rotate turns the drawing', async () => {
    await set({ name: 'StarOutlined', fontSize: 14, props: { spin: true, rotate: 90 } });
    const sample = () =>
      page.evaluate(() => {
        const found = document.querySelector('[data-testid="icon"]').getAnimations()[0];
        return found ? { state: found.playState, time: Number(found.currentTime) } : null;
      });
    const first = await sample();
    await page.waitForTimeout(250);
    const second = await sample();
    const matrix = await page.evaluate(() => getComputedStyle(document.querySelector('[data-testid="icon"] svg')).transform);
    const numbers = matrix.replace(/^matrix\(|\)$/g, '').split(',').map(Number);
    const turned = numbers.length === 6 && near(numbers[0], 0, 0.01) && near(numbers[1], 1, 0.01) && near(numbers[2], -1, 0.01) && near(numbers[3], 0, 0.01);
    return [Boolean(first && second && second.state === 'running' && second.time > first.time) && turned, JSON.stringify([first, second, matrix])];
  });

  await check('icon: a turning icon does not move its neighbours (the layout box stays)', async () => {
    await set({ name: 'LoadingOutlined', fontSize: 14, props: { spin: true } });
    const frame = () =>
      page.evaluate(() => {
        const r = (selector) => {
          const box = document.querySelector(selector).getBoundingClientRect();
          return [box.x, box.y, box.width, box.height];
        };
        const icon = document.querySelector('[data-testid="icon"]');
        return JSON.stringify([r('[data-testid="before"]'), r('[data-testid="after"]'), [icon.offsetLeft, icon.offsetTop, icon.offsetWidth, icon.offsetHeight]]);
      });
    const frames = [];
    for (let i = 0; i < 5; i += 1) {
      frames.push(await frame());
      await page.waitForTimeout(90);
    }
    return [frames.every((one) => one === frames[0]), frames[0]];
  });

  await check('icon: a two-tone drawing is painted with the theme colors, and with a color and its derived light shade', async () => {
    await set({ name: 'SmileTwoTone', props: {} });
    const theme = await fills();
    await set({ name: 'HeartTwoTone', props: { twoToneColor: '#eb2f96' } });
    const pink = await fills();
    const ok =
      theme.join('|') === 'rgb(22, 119, 255)|rgb(230, 244, 255)|rgb(22, 119, 255)' && pink.join('|') === 'rgb(235, 47, 150)|rgb(255, 240, 246)';
    return [ok, theme.join('|') + ' / ' + pink.join('|')];
  });

  await check('icon: an iconfont.cn sprite loaded by the page is drawn, and a later script overrides an earlier one', async () => {
    const sprite = (id, radius) =>
      "(function(){var d=document.createElement('div');d.innerHTML='<svg><symbol id=\"" + id + "\" viewBox=\"0 0 10 10\"><circle cx=\"5\" cy=\"5\" r=\"" + radius + "\"/></symbol></svg>';var s=d.firstChild;s.style.position='absolute';s.style.width=0;s.style.height=0;document.body.insertBefore(s,document.body.firstChild);})();";
    await page.route('**/fonts/early.js', (route) => {
      setTimeout(() => route.fulfill({ contentType: 'application/javascript', body: sprite('icon-dup', 2) }), 300);
    });
    await page.route('**/fonts/late.js', (route) => route.fulfill({ contentType: 'application/javascript', body: sprite('icon-dup', 4) }));
    await page.evaluate(() => window.__iconLab.font({ scriptUrl: ['/fonts/early.js', '/fonts/late.js'] }, 'icon-dup'));
    await page.waitForFunction(() => document.querySelectorAll('symbol#icon-dup').length === 2);
    const width = await page.evaluate(() => document.querySelector('[data-testid="font-0"] use').getBBox().width);
    return [width > 9, 'bbox ' + width];
  });

  await page.close();
}

async function menuPage(context) {
  const page = await newPage(context, base + '/#menu');
  await page.waitForSelector('ul#menu');
  await settle(page);
  const item = (key) => `[data-ads-key="${key}"]`;
  const LIST = `${PANEL} ul.ads-menu-popup-list`;
  const lab = (patch) => page.evaluate((p) => window.__menuLab.set(p), patch).then(() => settle(page));
  const near = (a, b, tolerance) => Math.abs(a - b) <= tolerance;
  const activeKey = () => page.evaluate(() => (document.activeElement && document.activeElement.getAttribute('data-ads-key')) || String(document.activeElement && document.activeElement.id));

  await check('menu: an item is 40px high, and choosing one selects it and moves nothing', async () => {
    await lab({ mode: 'vertical', boxWidth: 300, selectedKeys: ['home'] });
    const home = await rectOf(page, item('home'));
    const before = await rectOf(page, item('plain'));
    await page.click(item('plain'));
    await settle(page);
    const after = await rectOf(page, item('plain'));
    const checked = await attributeOf(page, item('plain'), 'aria-checked');
    const same = before.x === after.x && before.y === after.y && before.width === after.width && before.height === after.height;
    return [near(home.height, 40, 0.5) && checked === 'true' && same, `height ${home.height}, aria-checked ${checked}, moved ${!same}`];
  });

  await check('menu: the pointer on a title opens a popup on its right, inside the viewport, and leaving closes it', async () => {
    const title = await rectOf(page, item('products'));
    await page.mouse.move(title.x + title.width / 2, title.y + title.height / 2);
    await page.waitForTimeout(600);
    const popup = await rectOf(page, LIST);
    if (!popup) return 'the popup did not open on hover';
    const right = popup.x >= title.right - 1;
    const aligned = near(popup.y, title.y, 2);
    const inside = popup.right <= VIEWPORT.width && popup.bottom <= VIEWPORT.height;
    await page.mouse.move(900, 700);
    await page.waitForTimeout(700);
    const closed = (await rectOf(page, LIST)) === null;
    return [right && aligned && inside && closed, `title ${Math.round(title.x)}-${Math.round(title.right)}, popup x ${Math.round(popup.x)} y ${Math.round(popup.y)} (title y ${Math.round(title.y)}), closed ${closed}`];
  });

  await check('menu: Tab enters the menu on an item and :focus-visible draws the ring; the arrows move; ArrowRight opens a popup and focuses its first item', async () => {
    await page.focus('#before');
    await page.keyboard.press('Shift+Tab');
    const entered = await activeKey();
    const ring = await page.evaluate(() => {
      const style = getComputedStyle(document.activeElement);
      return style.outlineStyle + ' ' + style.outlineWidth;
    });
    await page.keyboard.press('ArrowDown');
    const next = await activeKey();
    await page.focus(item('products'));
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(700);
    const inPopup = await activeKey();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    const back = await activeKey();
    return [entered === 'plain' && ring.indexOf('solid') === 0 && next === 'home' && inPopup === 'p1' && back === 'products', `entered ${entered}, ring ${ring}, arrow ${next}, popup ${inPopup}, escape ${back}`];
  });

  await check('menu: a closed inline submenu cannot take focus, and an open one can', async () => {
    await lab({ mode: 'inline', boxWidth: 300, openKeys: [] });
    await page.waitForTimeout(500);
    const closed = await page.evaluate(() => {
      var element = document.querySelector('[data-ads-key="p1"]');
      element.focus();
      return document.activeElement === element;
    });
    await page.click(item('products'));
    await page.waitForTimeout(700);
    const opened = await page.evaluate(() => {
      var element = document.querySelector('[data-ads-key="p1"]');
      element.focus();
      return document.activeElement === element;
    });
    return [!closed && opened, `closed submenu took focus: ${closed}, open submenu took focus: ${opened}`];
  });

  await check('menu: a collapsed menu is 80px wide, and an item shows its label as a tip', async () => {
    await lab({ mode: 'inline', boxWidth: 256, openKeys: [], collapsed: true });
    await page.waitForTimeout(900);
    const width = (await rectOf(page, 'ul#menu')).width;
    const home = await rectOf(page, item('home'));
    await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
    await page.waitForTimeout(900);
    const tip = await page.evaluate((panel) => {
      var element = document.querySelector(panel + ' .ads-menu-tip');
      return element ? element.textContent.trim() : null;
    }, PANEL);
    await page.mouse.move(900, 700);
    return [near(width, 80, 1) && tip === 'Home', `width ${width}, tip ${tip}`];
  });

  await check('menu: a bar that is too narrow shows the "…" item and hides the entries that do not fit', async () => {
    await lab({ mode: 'horizontal', boxWidth: 300, collapsed: false });
    await page.waitForTimeout(400);
    const state = await page.evaluate(() => {
      var more = document.querySelector('ul#menu > li[data-ads-more]');
      var hidden = document.querySelectorAll('ul#menu > li[data-ads-top][data-ads-hidden]').length;
      return { more: more && !more.hasAttribute('data-ads-hidden'), hidden: hidden, fits: more ? more.getBoundingClientRect().right <= document.querySelector('ul#menu').getBoundingClientRect().right + 1 : false };
    });
    return [state.more && state.hidden > 0 && state.fits, `more shown ${state.more}, hidden entries ${state.hidden}, inside the bar ${state.fits}`];
  });

  await page.close();
}

async function tabsPage(context) {
  const page = await newPage(context, base + '/#tabs');
  await page.waitForSelector(idOf('files'));
  await settle(page);
  const selected = (id) => page.evaluate((s) => { const tab = document.querySelector(s + ' [role="tab"][aria-selected="true"]'); return tab && tab.textContent.trim(); }, idOf(id));

  await check('tabs: the bar is 46px high, and the strip lies under the selected tab', async () => {
    const bar = await rectOf(page, idOf('line-medium') + ' .ads-tabs-header');
    const tab = await rectOf(page, idOf('line-medium') + ' [role="tab"]');
    const strip = await rectOf(page, idOf('line-medium') + ' .ads-tabs-indicator');
    return [Math.abs(bar.height - 46) < 1 && Math.abs(strip.width - tab.width) < 1 && Math.abs(strip.x - tab.x) < 1, `bar ${bar.height}, strip ${strip.width} of ${tab.width}`];
  });

  await check('tabs: a press shows the panel, the arrows move the focus and Enter selects', async () => {
    await page.click(idOf('line-medium') + ' [role="tab"]:nth-child(2)');
    const pressed = await selected('line-medium');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    const entered = await selected('line-medium');
    return [pressed === 'Tab 2' && entered === 'Tab 3', `pressed ${pressed}, entered ${entered}`];
  });

  await check('tabs: the selected tab of a long bar is in view, and "…" opens the list of the hidden ones', async () => {
    const view = await rectOf(page, idOf('far') + ' .ads-tabs-scroller');
    const tab = await rectOf(page, idOf('far') + ' [role="tab"][aria-selected="true"]');
    await page.click(idOf('far') + ' .ads-tabs-more');
    await settle(page);
    const items = await page.evaluate(() => document.querySelectorAll('.ads-tabs-menu-item').length);
    await page.keyboard.press('Escape');
    await settle(page);
    const inside = tab.x >= view.x - 1 && tab.x + tab.width <= view.x + view.width + 1;
    return [inside && items > 5, `in view ${inside}, hidden tabs ${items}`];
  });

  await check('tabs: a cross lies over the end of its own tab and closes it', async () => {
    const tab = await rectOf(page, idOf('files') + ' [role="tab"]');
    const cross = await rectOf(page, idOf('files') + ' .ads-tabs-remove');
    const inside = cross.x > tab.x && cross.x + cross.width <= tab.x + tab.width + 1 && cross.y >= tab.y;
    await page.click(idOf('files') + ' .ads-tabs-remove');
    await settle(page);
    const left = await selected('files');
    return [inside && left === 'Tab 2', `inside ${inside}, selected after the closing ${left}`];
  });

  await page.close();
}

async function cardPage(context) {
  const page = await newPage(context, base + '/#card');
  await page.waitForSelector(idOf('rtl'));
  await settle(page);

  await check('card: the header is 56px high, the body has a padding of 24px', async () => {
    const header = await rectOf(page, idOf('basic') + ' .ads-card-header');
    const body = await rectOf(page, idOf('basic') + ' .ads-card-body');
    return [Math.abs(header.height - 56) < 1 && Math.abs(body.height - 70) < 1, `header ${header.height}, body ${body.height}`];
  });

  await check('card: a card with cells has no padding, three cells stand in a row', async () => {
    const body = await rectOf(page, idOf('cells') + ' .ads-card-body');
    const first = await rectOf(page, idOf('cells') + ' .ads-card-grid');
    const third = await rectOf(page, idOf('cells') + ' .ads-card-grid:nth-of-type(3)');
    const inside = Math.abs(first.x - body.x) < 1 && Math.abs(third.y - first.y) < 1 && Math.abs(third.x + third.width - body.x - body.width) < 1;
    return [inside, `body ${body.x}, first ${first.x}, third ends at ${third.x + third.width}`];
  });

  await check('card: the actions of a stretched card stand at its bottom', async () => {
    const card = await rectOf(page, idOf('stretched'));
    const actions = await rectOf(page, idOf('stretched') + ' .ads-card-actions');
    const gap = card.y + card.height - actions.y - actions.height;
    return [Math.abs(gap - 1) < 1, `gap ${gap}`];
  });

  await check('card: a press on a tab changes the content', async () => {
    await page.click(idOf('tabs') + ' [role="tab"]:nth-child(2)');
    await settle(page);
    const text = await page.evaluate((s) => document.querySelector(s + ' [role="tabpanel"]').textContent.trim(), idOf('tabs'));
    return [text === 'content b', text];
  });

  await page.close();
}

async function overlayPage(context) {
  const page = await newPage(context, base + '/#overlay');
  await page.waitForSelector(idOf('open-a'));
  await settle(page);
  const active = () => page.evaluate(() => (document.activeElement && document.activeElement.getAttribute('data-testid')) || '');
  const marker = () => rectOf(page, idOf('marker'));

  await check('overlay: a layer locks the scroll, keeps the page where it was, puts the page out of reach and takes focus', async () => {
    const bar = await page.evaluate(() => window.innerWidth - document.documentElement.clientWidth);
    const before = await marker();
    await page.click(idOf('open-a'));
    await page.waitForSelector(idOf('box-a'));
    await settle(page);
    const during = await marker();
    const state = await page.evaluate(() => {
      const known = 'inert' in HTMLElement.prototype;
      // The page is what stands beside the layer in the body: where the engine knows `inert` it carries it, and where it does not
      // (the floor) it carries `aria-hidden`, and the Tab trap keeps the keyboard in.
      var outside = document.querySelector('[data-testid="page"]');
      var hidden = false;
      for (var node = outside; node && node !== document.body; node = node.parentElement) {
        if (node.hasAttribute('inert') && (known || node.getAttribute('aria-hidden') === 'true')) hidden = true;
      }
      return { known: known, hidden: hidden, body: document.body.style.overflow, html: document.documentElement.style.overflow };
    });
    const moved = Math.abs(during.x - before.x) + Math.abs(during.width - before.width);
    return [moved <= 1 && state.body === 'hidden' && state.html === 'hidden' && state.hidden && (await active()) === 'box-a', `scrollbar ${bar}px, moved ${moved}, inert known ${state.known}, page hidden ${state.hidden}, overflow ${state.body}/${state.html}, focus ${await active()}`];
  });

  await check('overlay: Tab on the last element goes to the first and Shift+Tab on the first goes to the last', async () => {
    await page.focus(idOf('last-a'));
    await page.keyboard.press('Tab');
    const first = await active();
    await page.keyboard.press('Shift+Tab');
    const last = await active();
    return [first === 'first-a' && last === 'last-a', `Tab -> ${first}, Shift+Tab -> ${last}`];
  });

  await check('overlay: Escape closes the list of a Select first and the layer second, and the page is given back with focus on its button', async () => {
    await page.click('[role="combobox"]');
    await settle(page);
    const listOpen = await page.evaluate(() => Boolean(document.querySelector('.ads-popup:not([hidden]) [role="listbox"]')));
    await page.keyboard.press('Escape');
    await settle(page);
    const listGone = await page.evaluate(() => !document.querySelector('.ads-popup:not([hidden]) [role="listbox"]'));
    const stillOpen = await page.evaluate(() => Boolean(document.querySelector('[data-testid="box-a"]')));
    await page.keyboard.press('Escape');
    await settle(page);
    const state = await page.evaluate(() => ({
      gone: !document.querySelector('[data-testid="box-a"]'),
      reachable: !document.querySelector('[data-testid="page"]').closest('[inert]'),
      body: document.body.style.overflow,
      html: document.documentElement.style.overflow
    }));
    const focus = await active();
    return [listOpen && listGone && stillOpen && state.gone && state.reachable && state.body === '' && state.html === '' && focus === 'open-a', `list open ${listOpen}, list gone ${listGone}, layer stayed ${stillOpen}, layer gone ${state.gone}, page reachable ${state.reachable}, overflow "${state.body}"/"${state.html}", focus ${focus}`];
  });

  await page.close();
}

async function drawerPage(context) {
  const page = await newPage(context, base + '/#drawer');
  await page.waitForSelector(idOf('open'));
  await settle(page);
  const lab = (patch) => page.evaluate((p) => window.__drawerLab.set(p), patch);
  const marker = () => rectOf(page, idOf('marker'));
  const closedNow = () => page.evaluate(() => { var layer = document.querySelector('.ads-drawer-root'); return !layer || layer.hasAttribute('hidden') || getComputedStyle(layer).display === 'none'; });

  await check('drawer: 378 px wide on the right edge, the full height, the header 57 px, the page stays where it was and is out of reach, focus goes to the panel', async () => {
    const before = await marker();
    await lab({ open: true });
    await page.waitForSelector('.ads-drawer-section');
    await page.waitForTimeout(700);
    const area = await rectOf(page, '.ads-drawer-root');
    const box = await rectOf(page, '.ads-drawer-section');
    const header = await rectOf(page, '.ads-drawer-header');
    const close = await rectOf(page, '.ads-drawer-close');
    const during = await marker();
    const state = await page.evaluate(() => {
      var known = 'inert' in HTMLElement.prototype;
      var hidden = false;
      for (var node = document.querySelector('[data-testid="page"]'); node && node !== document.body; node = node.parentElement) {
        if (node.hasAttribute('inert') && (known || node.getAttribute('aria-hidden') === 'true')) hidden = true;
      }
      var panel = document.querySelector('.ads-drawer-section');
      return { hidden: hidden, body: document.body.style.overflow, role: panel.getAttribute('role'), modal: panel.getAttribute('aria-modal'), focused: document.activeElement === panel };
    });
    const moved = Math.abs(during.x - before.x) + Math.abs(during.width - before.width);
    return [Math.abs(box.width - 378) <= 1 && Math.abs(box.height - area.height) <= 1 && Math.abs(box.x + box.width - (area.x + area.width)) <= 1 && Math.abs(header.height - 57) <= 1 && Math.abs(close.width - 24) <= 1 && Math.abs(close.x - (box.x + 24)) <= 1 && moved <= 1 && state.hidden && state.body === 'hidden' && state.role === 'dialog' && state.modal === 'true' && state.focused, `width ${box.width}, height ${box.height} of ${area.height}, header ${header.height}, close ${close.width} at ${close.x - box.x}, page moved ${moved}, page hidden ${state.hidden}, overflow ${state.body}, focused ${state.focused}`];
  });

  await check('drawer: the slide ends in place, and the enter animation is gone after it', async () => {
    const state = await page.evaluate(() => { var panel = document.querySelector('.ads-drawer-section'); return { motion: panel.getAttribute('data-motion'), transform: getComputedStyle(panel).transform }; });
    return [state.motion === null && (state.transform === 'none' || state.transform === 'matrix(1, 0, 0, 1, 0, 0)'), `motion ${state.motion}, transform ${state.transform}`];
  });

  await check('drawer: Tab on the last element goes to the first, Shift+Tab on the panel to the last, and Escape closes it and gives focus back', async () => {
    await page.focus('[data-testid="nested-opener"]');
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.trim()).slice(0, 12));
    await page.evaluate(() => document.querySelector('.ads-drawer-section').focus());
    await page.keyboard.press('Shift+Tab');
    const last = await page.evaluate(() => document.activeElement.textContent.trim().slice(0, 12));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(700);
    const free = await page.evaluate(() => document.body.style.overflow === '' && !document.querySelector('[data-testid="page"]').closest('[inert]'));
    return [first === 'Close' && last === 'Open nested' && (await closedNow()) && free, `Tab -> ${first}, Shift+Tab -> ${last}, closed ${await closedNow()}, page free ${free}`];
  });

  await check('drawer: a mask press closes it, but not one that started inside the panel', async () => {
    await lab({ open: true });
    await page.waitForTimeout(700);
    const closes = () => page.evaluate(() => window.__drawerLab.log().filter(function (entry) { return entry === 'close'; }).length);
    const before = await closes();
    const field = await rectOf(page, idOf('field'));
    await page.mouse.move(field.x + 5, field.y + 5);
    await page.mouse.down();
    await page.mouse.move(30, 30);
    await page.mouse.up();
    const stayed = (await closes()) === before;
    await page.mouse.click(30, 30);
    await page.waitForTimeout(700);
    const closed = (await closes()) === before + 1;
    return [stayed && closed, `stayed after a drag ${stayed}, closed by a press ${closed}`];
  });

  await check('drawer: each side is on its edge, 378 px thick', async () => {
    const sides = [];
    for (const side of ['top', 'bottom', 'left']) {
      await lab({ open: true, placement: side });
      await page.waitForTimeout(700);
      const area = await rectOf(page, '.ads-drawer-root');
      const box = await rectOf(page, '.ads-drawer-section');
      const ok = side === 'top' ? Math.abs(box.y - area.y) <= 1 && Math.abs(box.height - 378) <= 1 && Math.abs(box.width - area.width) <= 1 : side === 'bottom' ? Math.abs(box.y + box.height - (area.y + area.height)) <= 1 && Math.abs(box.height - 378) <= 1 : Math.abs(box.x - area.x) <= 1 && Math.abs(box.width - 378) <= 1 && Math.abs(box.height - area.height) <= 1;
      sides.push(`${side} ${ok}`);
      await lab({ open: false });
      await page.waitForTimeout(700);
    }
    await lab({ placement: 'right' });
    return [sides.every((entry) => /true$/.test(entry)), sides.join(', ')];
  });

  await check('drawer: with no mask the page works (a click reaches it, no lock, not out of reach) and the panel is not modal', async () => {
    await lab({ open: true, mask: false });
    await page.waitForTimeout(700);
    const clicks = () => page.evaluate(() => window.__drawerLab.clicks());
    const before = await clicks();
    await page.click(idOf('page-button'));
    const state = await page.evaluate(() => ({ body: document.body.style.overflow, inert: Boolean(document.querySelector('[data-testid="page"]').closest('[inert]')), modal: document.querySelector('.ads-drawer-section').getAttribute('aria-modal'), masks: document.querySelectorAll('.ads-drawer-mask').length }));
    await page.focus(idOf('field'));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(700);
    return [(await clicks()) === before + 1 && state.body === '' && !state.inert && state.modal === 'false' && state.masks === 0 && (await closedNow()), `click reached ${(await clicks()) - before}, overflow "${state.body}", inert ${state.inert}, aria-modal ${state.modal}, masks ${state.masks}`];
  });

  await check('drawer: the resize strip follows the pointer and the arrow keys, between 100 px and the layer', async () => {
    await lab({ open: true, mask: true, resizable: true });
    await page.waitForTimeout(700);
    const area = await rectOf(page, '.ads-drawer-root');
    const strip = await rectOf(page, '.ads-drawer-dragger');
    await page.mouse.move(strip.x + 4, strip.y + 300);
    await page.mouse.down();
    await page.mouse.move(area.x + area.width - 520, strip.y + 300);
    await page.mouse.up();
    const dragged = (await rectOf(page, '.ads-drawer-section')).width;
    await page.focus('.ads-drawer-dragger');
    await page.keyboard.press('ArrowLeft');
    const keyed = (await rectOf(page, '.ads-drawer-section')).width;
    await page.keyboard.press('Home');
    const least = (await rectOf(page, '.ads-drawer-section')).width;
    const now = await page.evaluate(() => document.querySelector('.ads-drawer-dragger').getAttribute('aria-valuenow'));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(700);
    return [Math.abs(dragged - 520) <= 1.5 && Math.abs(keyed - 530) <= 1.5 && Math.abs(least - 100) <= 1.5 && Number(now) === Math.round(least), `dragged ${dragged}, key ${keyed}, Home ${least}, aria-valuenow ${now}`];
  });

  await check('drawer: a nested Drawer of the same side moves the parent 180 px and a refusing push keeps it still', async () => {
    await lab({ open: true, resizable: false, size: 520 });
    await page.waitForTimeout(700);
    const parent = () => page.evaluate(() => document.querySelector('.ads-drawer-section').getBoundingClientRect().x);
    const home = await parent();
    await lab({ nestedOpen: true });
    await page.waitForTimeout(800);
    const pushed = await parent();
    await lab({ nestedOpen: false });
    await page.waitForTimeout(800);
    const back = await parent();
    await lab({ push: false, nestedOpen: true });
    await page.waitForTimeout(800);
    const still = await parent();
    await lab({ nestedOpen: false, open: false });
    await page.waitForTimeout(700);
    return [Math.abs(home - pushed - 180) <= 1.5 && Math.abs(back - home) <= 1.5 && Math.abs(still - home) <= 1.5, `home ${home}, pushed ${pushed}, back ${back}, with push false ${still}`];
  });

  await page.close();
}

async function modalPage(context) {
  const page = await newPage(context, base + '/#modal');
  await page.waitForSelector(idOf('open'));
  await settle(page);
  const lab = (patch) => page.evaluate((p) => window.__modalLab.set(p), patch);
  const active = () => page.evaluate(() => (document.activeElement && (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.trim().slice(0, 12))) || '');
  const marker = () => rectOf(page, idOf('marker'));

  await check('modal: 520 px wide, 100 px from the top, in the middle, the page stays where it was, is out of reach, and focus goes to the close button', async () => {
    const before = await marker();
    await lab({ open: true });
    await page.waitForSelector('.ads-modal');
    await settle(page);
    const box = await rectOf(page, '.ads-modal');
    const during = await marker();
    const state = await page.evaluate(() => {
      const known = 'inert' in HTMLElement.prototype;
      var outside = document.querySelector('[data-testid="page"]');
      var hidden = false;
      for (var node = outside; node && node !== document.body; node = node.parentElement) {
        if (node.hasAttribute('inert') && (known || node.getAttribute('aria-hidden') === 'true')) hidden = true;
      }
      return { hidden: hidden, body: document.body.style.overflow, modalRole: document.querySelector('.ads-modal').getAttribute('role'), modal: document.querySelector('.ads-modal').getAttribute('aria-modal') };
    });
    const middle = Math.abs(box.x + box.width / 2 - (await page.evaluate(() => document.documentElement.clientWidth)) / 2);
    const moved = Math.abs(during.x - before.x) + Math.abs(during.width - before.width);
    const focus = await active();
    return [Math.abs(box.width - 520) <= 1 && Math.abs(box.y - 100) <= 1 && middle <= 1.5 && moved <= 1 && state.hidden && state.body === 'hidden' && state.modalRole === 'dialog' && state.modal === 'true' && focus === 'Close', `width ${box.width}, top ${box.y}, off-centre ${middle}, page moved ${moved}, page hidden ${state.hidden}, overflow ${state.body}, focus ${focus}`];
  });

  await check('modal: the card, the title, the footer buttons and the close button are the sizes of the design', async () => {
    const title = await rectOf(page, '.ads-modal-title');
    const cancel = await rectOf(page, '[data-ads-modal-cancel]');
    const ok = await rectOf(page, '[data-ads-modal-ok]');
    const close = await rectOf(page, '.ads-modal-close');
    const box = await rectOf(page, '.ads-modal');
    // The gap is the `gap` of the footer, between the margin boxes: the WebKit 15.4 of Linux gives a `button` a margin of 2px of its own, which is
    // not ours to measure.
    const margins = await page.evaluate(() => ({ cancel: parseFloat(getComputedStyle(document.querySelector('[data-ads-modal-cancel]')).marginRight) || 0, ok: parseFloat(getComputedStyle(document.querySelector('[data-ads-modal-ok]')).marginLeft) || 0 }));
    const gap = ok.x - margins.ok - (cancel.x + cancel.width + margins.cancel);
    return [Math.abs(title.y - (box.y + 20)) <= 1 && Math.abs(title.height - 24) <= 1 && Math.abs(ok.height - 32) <= 1 && Math.abs(gap - 8) <= 1 && Math.abs(close.width - 32) <= 1 && Math.abs(close.x - (box.x + box.width - 44)) <= 1, `title ${title.y - box.y}/${title.height}, ok height ${ok.height}, gap ${gap} (button margins ${margins.cancel} and ${margins.ok}), close ${close.width} at ${box.x + box.width - close.x}`];
  });

  await check('modal: Tab on the last element goes to the first, Shift+Tab on the first to the last, and Escape closes it and gives focus back', async () => {
    await page.focus('[data-ads-modal-ok]');
    await page.keyboard.press('Tab');
    const first = await active();
    await page.keyboard.press('Shift+Tab');
    const last = await active();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(700);
    const hidden = await page.evaluate(() => { var layer = document.querySelector('.ads-modal-root'); return !layer || layer.hasAttribute('hidden') || getComputedStyle(layer).display === 'none'; });
    const free = await page.evaluate(() => document.body.style.overflow === '' && !document.querySelector('[data-testid="page"]').closest('[inert]'));
    return [first === 'Close' && last === 'OK' && hidden && free, `Tab -> ${first}, Shift+Tab -> ${last}, hidden ${hidden}, page free ${free}`];
  });

  await check('modal: a mask press closes it, but not one that started inside the dialog', async () => {
    await lab({ open: true });
    await page.waitForSelector('.ads-modal');
    await settle(page);
    const cancels = () => page.evaluate(() => window.__modalLab.log().filter(function (entry) { return entry === 'cancel'; }).length);
    const before = await cancels();
    const field = await rectOf(page, idOf('field'));
    await page.mouse.move(field.x + 5, field.y + 5);
    await page.mouse.down();
    await page.mouse.move(30, 30);
    await page.mouse.up();
    const stayed = (await cancels()) === before;
    await page.mouse.click(30, 30);
    await page.waitForTimeout(700);
    const closed = (await cancels()) === before + 1;
    return [stayed && closed, `stayed after a drag ${stayed}, closed by a press ${closed}`];
  });

  await check('modal: a confirm is an alert dialog 416 px wide with focus on OK, and await gives true for OK', async () => {
    await page.evaluate(() => { window.__result = undefined; window.__modalLab.modal.confirm({ title: 'Sure?', content: 'Really.' }).then(function (v) { window.__result = v; }); });
    await page.waitForSelector('[role="alertdialog"]');
    await settle(page);
    const box = await rectOf(page, '[role="alertdialog"]');
    const focus = await active();
    await page.click('[role="alertdialog"] [data-ads-modal-ok]');
    await page.waitForTimeout(700);
    const result = await page.evaluate(() => window.__result);
    return [Math.abs(box.width - 416) <= 1 && focus === 'OK' && result === true, `width ${box.width}, focus ${focus}, result ${result}`];
  });

  await page.close();
}

async function dropdownPage(context) {
  const page = await newPage(context, base + '/#dropdown');
  await page.waitForSelector('#main');
  await settle(page);
  // Two Dropdowns of the lab hold the same keys: only the open panel counts.
  const item = (key) => `.ads-dropdown:not([hidden]) [data-ads-key="${key}"]`;
  const MENU = '.ads-dropdown:not([hidden]) ul.ads-menu-root';
  const lab = (patch) => page.evaluate((p) => window.__dropdownLab.set(p), patch).then(() => settle(page));
  const near = (a, b, tolerance) => Math.abs(a - b) <= tolerance;
  const active = () => page.evaluate(() => (document.activeElement && (document.activeElement.getAttribute('data-ads-key') || document.activeElement.id)) || '');
  const closed = async () => (await rectOf(page, MENU)) === null;
  const close = async () => {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
  };

  await check('dropdown: Enter opens the panel 4px below the trigger with 32px items and a focus ring on the first; Escape returns', async () => {
    await page.focus('#main');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(600);
    const trigger = await rectOf(page, '#main');
    const menu = await rectOf(page, MENU);
    const first = await rectOf(page, item('edit'));
    const ring = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
    const focused = await active();
    const expanded = await attributeOf(page, '#main', 'aria-expanded');
    await close();
    const back = await active();
    return [
      menu !== null && near(menu.y - trigger.bottom, 4, 1) && near(first.height, 32, 0.5) && focused === 'edit' && ring === 'solid' && expanded === 'true' && back === 'main' && (await closed()),
      `gap ${menu && menu.y - trigger.bottom}, item ${first && first.height}, focus ${focused}, ring ${ring}, expanded ${expanded}, back ${back}`
    ];
  });

  await check('dropdown: Tab from the menu closes it and goes to what follows the trigger', async () => {
    await page.focus('#main');
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(600);
    await page.keyboard.press('Tab');
    await page.waitForTimeout(500);
    const now = await active();
    return [now === 'next' && (await closed()), `focus ${now}`];
  });

  await check('dropdown: the pointer opens a hover panel, a submenu keeps it open, and leaving closes it', async () => {
    await lab({ trigger: ['hover'] });
    const trigger = await rectOf(page, '#main');
    await page.mouse.move(trigger.x + 10, trigger.y + 10, { steps: 5 });
    await page.waitForTimeout(600);
    const share = await rectOf(page, item('share'));
    if (!share) return 'the panel did not open on hover';
    await page.mouse.move(share.x + 20, share.y + 10, { steps: 8 });
    await page.waitForTimeout(600);
    const link = await rectOf(page, '.ads-popup:not([hidden]) [data-ads-key="link"]');
    if (!link) return 'the submenu did not open';
    await page.mouse.move(link.x + 20, link.y + 10, { steps: 8 });
    await page.waitForTimeout(600);
    const stayed = !(await closed());
    await page.mouse.move(950, 750, { steps: 8 });
    await page.waitForTimeout(700);
    const gone = await closed();
    await lab({ trigger: ['click'] });
    return [stayed && gone, `stayed over the submenu ${stayed}, closed after leaving ${gone}`];
  });

  await check('dropdown: a right click opens a context menu at the pointer', async () => {
    const area = await rectOf(page, '#area');
    await page.mouse.click(area.x + 40, area.y + 30, { button: 'right' });
    await page.waitForTimeout(600);
    const menu = await rectOf(page, MENU);
    await close();
    return [menu !== null && near(menu.x, area.x + 40, 1) && near(menu.y, area.y + 34, 1), menu ? `at ${menu.x - area.x}, ${menu.y - area.y}` : 'not opened'];
  });

  await check('dropdown: near the right edge the panel aligns with the right edge of the trigger', async () => {
    // The trigger stands alone: an old engine does not shrink two buttons beside the edge, the page grows wider than the
    // window and scrolls, and the trigger is then no longer near the edge.
    await lab({ left: 900, alone: true });
    await page.click('#main');
    await page.waitForTimeout(600);
    const trigger = await rectOf(page, '#main');
    const menu = await rectOf(page, MENU);
    const scrolled = await page.evaluate(() => window.scrollX);
    await close();
    await lab({ left: 100, alone: false });
    if (menu === null) return 'not opened';
    // Aligned with the left edge of the trigger, the panel would stick out of the window.
    const needed = trigger.x + menu.width > VIEWPORT.width;
    return [needed && scrolled === 0 && near(menu.right, trigger.right, 1), `menu right ${menu.right}, trigger ${trigger.x}-${trigger.right}, menu width ${menu.width}, scrolled ${scrolled}`];
  });

  await check('dropdown: a tall menu stays in the window and scrolls to its last item', async () => {
    await lab({ many: 40, top: 250 });
    await page.click('#main');
    await page.waitForTimeout(600);
    await page.keyboard.press('End');
    await page.waitForTimeout(300);
    const menu = await rectOf(page, MENU);
    const last = await rectOf(page, item('x39'));
    const inside = menu !== null && menu.y >= 0 && menu.bottom <= VIEWPORT.height;
    await close();
    await lab({ many: 0, top: 100 });
    const shown = last !== null && last.height > 0 && last.bottom <= menu.bottom + 1;
    return [inside && shown, menu ? `menu ${Math.round(menu.y)}-${Math.round(menu.bottom)}, last item ${last && Math.round(last.y)}-${last && Math.round(last.bottom)}` : 'not opened'];
  });

  await page.close();
}

async function paginationPage(context) {
  const page = await newPage(context, base + '/#pagination');
  await page.waitForSelector('.ads-pagination');
  await settle(page);
  const lab = (patch) => page.evaluate((p) => window.__paginationLab.set(p), patch);
  const read = () =>
    page.evaluate(() =>
      Array.from(document.querySelectorAll('.ads-pagination-list > li'))
        .filter((li) => getComputedStyle(li).display !== 'none')
        .map((li) => (li.classList.contains('ads-pagination-jump') ? '..' : li.classList.contains('ads-pagination-options') ? 'options' : li.textContent.trim() || '-'))
        .join(' ')
    );

  await check('pagination: items of 32px 8px apart, the current one framed, the size changer as wide as its text, the ellipsis of a jump', async () => {
    await lab({ current: 10 });
    await page.waitForTimeout(300);
    const found = await page.evaluate(() => {
      var buttons = document.querySelectorAll('.ads-pagination-list button');
      var first = buttons[0].getBoundingClientRect();
      var second = buttons[1].getBoundingClientRect();
      var current = getComputedStyle(document.querySelector('[aria-current="page"]'));
      var select = document.querySelector('.ads-pagination-size-changer .ads-select').getBoundingClientRect();
      var jump = document.querySelector('.ads-pagination-jump');
      return {
        width: first.width,
        height: first.height,
        gap: second.left - first.right,
        border: current.borderTopColor,
        weight: current.fontWeight,
        select: select.width,
        ellipsis: getComputedStyle(jump.querySelector('.ads-pagination-ellipsis')).opacity,
        arrow: getComputedStyle(jump.querySelector('.ads-pagination-fold-arrow')).opacity
      };
    });
    return [
      Math.abs(found.width - 32) <= 1 && Math.abs(found.height - 32) <= 1 && Math.abs(found.gap - 8) <= 1 && found.border === 'rgb(22, 119, 255)' && found.weight === '600' && found.select > 70 && found.select < 160 && found.ellipsis === '1' && found.arrow === '0',
      JSON.stringify(found)
    ];
  });

  await check('pagination: the list folds around the current page, and a press on a jump moves 5 pages and keeps focus', async () => {
    await lab({ current: 10 });
    const before = await read();
    await page.focus('.ads-pagination-jump-next button');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    const after = await read();
    const focused = await page.evaluate(() => document.activeElement.getAttribute('aria-label'));
    return [before === '- 1 .. 9 10 11 .. 50 - options' && after === '- 1 .. 14 15 16 .. 50 - options' && focused === 'Next 5 Pages', `${before} | ${after} | ${focused}`];
  });

  await check('pagination: focus moves to the current page when the pressed control goes away', async () => {
    await lab({ current: 2 });
    await page.focus('.ads-pagination-prev button');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    const focused = await page.evaluate(() => document.activeElement.getAttribute('aria-label'));
    return [focused === 'Page 1', String(focused)];
  });

  await check('pagination: a narrow window hides the neighbors of the jumps, and then the options', async () => {
    await lab({ current: 10 });
    await page.setViewportSize({ width: 800, height: 700 });
    const middle = await read();
    await page.setViewportSize({ width: 500, height: 700 });
    const narrow = await read();
    await page.setViewportSize({ width: 1000, height: 800 });
    return [middle === '- 1 .. 10 .. 50 - options' && narrow === '- 1 .. 10 .. 50 -', `${middle} | ${narrow}`];
  });

  await page.screenshot({ path: path.join(outDir, `${engine}-pagination.png`) });
  await page.close();
}

async function spacePage(context) {
  const page = await newPage(context, base + '/#space');
  await page.waitForSelector(idOf('mixed'));
  await settle(page);

  await check('space: the gaps of the three sizes are 8, 16 and 24px', async () => {
    const gaps = await page.evaluate(() =>
      ['small', 'medium', 'large'].map((size) => {
        const buttons = document.querySelectorAll('[data-testid="gap-' + size + '"] .ads-btn');
        return Math.round(buttons[1].getBoundingClientRect().left - buttons[0].getBoundingClientRect().right);
      })
    );
    return [gaps.join(' ') === '8 16 24', gaps.join(' ')];
  });

  await check('space compact: only the outer corners are round, and neighbors share a border, also through a wrapper', async () => {
    const found = await page.evaluate(() =>
      ['mixed', 'wrapped'].map((block) => {
        const parts = Array.from(document.querySelectorAll('[data-testid="' + block + '"] .ads-btn, [data-testid="' + block + '"] .ads-input, [data-testid="' + block + '"] .ads-select, [data-testid="' + block + '"] .ads-space-addon'));
        const corners = parts.map((part) => {
          const style = getComputedStyle(part);
          return parseFloat(style.borderTopLeftRadius) + '/' + parseFloat(style.borderTopRightRadius);
        });
        const apart = parts.filter((part, index) => {
          if (index === 0 || part.matches('.ads-input-search-button')) return false;
          return Math.abs(part.getBoundingClientRect().left - (parts[index - 1].getBoundingClientRect().right - 1)) > 0.5;
        }).length;
        const last = corners.length - 1;
        const outer = corners[0] === '6/0' && corners[last] === '0/6' && corners.slice(1, last).every((value) => value === '0/0');
        return { ok: outer && apart === 0, detail: block + ': ' + corners.join(' ') + ', apart ' + apart };
      })
    );
    return [found.every((block) => block.ok), found.map((block) => block.detail).join('; ')];
  });

  await page.screenshot({ path: path.join(outDir, `${engine}-space.png`) });
  await page.close();
}

async function datePickerPage(context) {
  const page = await newPage(context, base + '/#date-picker');
  await page.waitForSelector(idOf('basic'));
  await settle(page);
  const DIALOG = `${PANEL} [role="dialog"]`;
  const cell = (name) => `${DIALOG} .ads-picker-cell-in-view[aria-label="${name}"]`;
  const rootOf = (id) => rectOf(page, idOf(id), '.ads-picker');
  const near = (a, b, tolerance) => Math.abs(a - b) <= tolerance;
  const closed = async () => (await rectOf(page, DIALOG)) === null;
  const focused = () => page.evaluate(() => (document.activeElement && (document.activeElement.getAttribute('aria-label') || document.activeElement.getAttribute('data-testid'))) || '');

  await check('date picker: the field is 32px high; the panel opens 4px below it with cells of 36px; a choice fills the field', async () => {
    const field = await rootOf('basic');
    await page.click(idOf('basic'));
    await page.waitForTimeout(600);
    const panel = await rectOf(page, DIALOG);
    const day = await rectOf(page, cell('December 24, 2026'));
    await page.click(cell('December 24, 2026'));
    await page.waitForTimeout(600);
    const value = await textOf(page, idOf('value'));
    const gone = await closed();
    return [
      near(field.height, 32, 0.5) && panel !== null && near(panel.y - field.bottom, 4, 1) && near(day.width, 36, 1) && value === '2026-12-24' && gone,
      `field ${field.height}, gap ${panel && panel.y - field.bottom}, cell ${day && day.width}, value ${value}, closed ${gone}`
    ];
  });

  await check('date picker: Arrow Down enters the calendar, the arrows walk it, Enter chooses and the focus returns', async () => {
    await page.focus(idOf('basic'));
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(600);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    const inGrid = await focused();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(600);
    const back = await focused();
    const value = await textOf(page, idOf('value'));
    return [inGrid === 'December 25, 2026' && back === 'Day' && value === '2026-12-25' && (await closed()), `grid ${inGrid}, back ${back}, value ${value}`];
  });

  await check('date picker: a range takes two ends on two calendars side by side', async () => {
    const start = '[data-testid="stay"] input';
    await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'start' }), idOf('stay'));
    await page.click(start);
    await page.waitForTimeout(600);
    const calendars = await page.evaluate(
      (sel) => Array.from(document.querySelectorAll(`${sel} [role="grid"]`)).map((grid) => Math.round(grid.getBoundingClientRect().left)),
      DIALOG
    );
    await page.click(cell('December 28, 2026'));
    await page.waitForTimeout(200);
    await page.click(cell('January 5, 2027'));
    await page.waitForTimeout(600);
    const value = await textOf(page, idOf('stay-value'));
    return [
      calendars.length === 2 && calendars[1] > calendars[0] + 250 && value === '2026-12-28 / 2027-1-5' && (await closed()),
      `calendars at ${calendars.join(' ')}, value ${value}`
    ];
  });

  await check('date picker: the columns of a time show the chosen numbers at their tops, and OK stays in the window', async () => {
    await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'start' }), idOf('moment'));
    await page.click(idOf('moment'));
    await page.waitForTimeout(700);
    const tops = await page.evaluate(
      (sel) =>
        Array.from(document.querySelectorAll(`${sel} [role="listbox"]`)).map((list) => {
          const chosen = list.querySelector('[aria-selected="true"]');
          return chosen ? Math.round(chosen.getBoundingClientRect().top - list.getBoundingClientRect().top) : null;
        }),
      DIALOG
    );
    const ok = await rectOf(page, `${DIALOG} .ads-picker-ok`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    return [tops.length === 3 && tops.every((top) => top !== null && top >= 0 && top <= 6) && ok !== null && ok.bottom <= VIEWPORT.height, `tops ${tops.join(' ')}, ok ${ok && ok.bottom}`];
  });

  await check('date picker: in a compact block only the outer corners are round and the borders are shared', async () => {
    const found = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[data-testid="compact"] .ads-select, [data-testid="compact"] .ads-picker, [data-testid="compact"] .ads-btn')).map((part) => {
        const style = getComputedStyle(part);
        const box = part.getBoundingClientRect();
        return { corners: parseFloat(style.borderTopLeftRadius) + '/' + parseFloat(style.borderTopRightRadius), left: box.left, right: box.right };
      })
    );
    const corners = found.map((part) => part.corners).join(' ');
    const shared = found.length === 3 && near(found[1].left, found[0].right - 1, 0.5) && near(found[2].left, found[1].right - 1, 0.5);
    return [corners === '6/0 0/0 0/6' && shared, `${corners}, shared ${shared}`];
  });

  await page.screenshot({ path: path.join(outDir, `${engine}-date-picker.png`) });
  await page.close();
}

async function timePickerPage(context) {
  const page = await newPage(context, base + '/#time-picker');
  await page.waitForSelector(idOf('basic'));
  await settle(page);
  const DIALOG = `${PANEL} [role="dialog"]`;
  const column = (name) => `${DIALOG} [role="listbox"][aria-label="${name}"]`;
  const option = (name, text) => `${column(name)} [data-ads-value="${Number(text)}"]`;
  const near = (a, b, tolerance) => Math.abs(a - b) <= tolerance;
  const closed = async () => (await rectOf(page, DIALOG)) === null;
  const focused = () => page.evaluate(() => (document.activeElement && (document.activeElement.getAttribute('data-testid') || document.activeElement.textContent.trim())) || '');

  await check('time picker: the field is 32px high; the panel opens 4px below it with columns of 56 by 224px; OK takes a choice', async () => {
    const field = await rectOf(page, idOf('basic'), '.ads-picker');
    await page.click(idOf('basic'));
    await page.waitForTimeout(600);
    const panel = await rectOf(page, DIALOG);
    const hours = await rectOf(page, column('Hour'));
    await page.click(option('Hour', '03'));
    await page.click(`${DIALOG} .ads-picker-ok`);
    await page.waitForTimeout(600);
    const value = await textOf(page, idOf('value'));
    const gone = await closed();
    return [
      near(field.height, 32, 0.5) && panel !== null && near(panel.y - field.bottom, 4, 1) && near(hours.width, 56, 1) && near(hours.height, 224, 1) && value === '03:00:00' && gone,
      `field ${field.height}, gap ${panel && panel.y - field.bottom}, column ${hours && hours.width}x${hours && hours.height}, value ${value}, closed ${gone}`
    ];
  });

  await check('time picker: Arrow Down enters the columns, Enter twice chooses and the focus returns', async () => {
    await page.focus(idOf('basic'));
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(600);
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(200);
    const inColumn = await focused();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(600);
    const back = await focused();
    const value = await textOf(page, idOf('value'));
    return [inColumn === '04' && back === 'basic' && value === '04:00:00' && (await closed()), `column ${inColumn}, back ${back}, value ${value}`];
  });

  await check('time picker: a column the user scrolled chooses the number at its top (changeOnScroll)', async () => {
    await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'start' }), idOf('scroll'));
    await page.click(idOf('scroll'));
    await page.waitForTimeout(600);
    // The wheel of the old drivers differs: the event and the scroll are made by hand.
    await page.evaluate((sel) => {
      const list = document.querySelector(sel);
      list.dispatchEvent(new WheelEvent('wheel', { bubbles: true }));
      list.scrollTop = 5 * 28 + 3;
    }, column('Hour'));
    await page.waitForTimeout(700);
    const value = await textOf(page, idOf('scroll-value'));
    const top = await page.evaluate((sel) => Math.round(document.querySelector(sel).scrollTop), column('Hour'));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    return [value === '05:00:00' && near(top, 140, 1), `value ${value}, scrollTop ${top}`];
  });

  await check('time picker: a range takes the start, then the end', async () => {
    const start = '[data-testid="shift"] input';
    await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: 'start' }), idOf('shift'));
    await page.click(start);
    await page.waitForTimeout(600);
    await page.click(option('Hour', '02'));
    await page.click(`${DIALOG} .ads-picker-ok`);
    await page.waitForTimeout(300);
    await page.click(option('Hour', '06'));
    await page.click(`${DIALOG} .ads-picker-ok`);
    await page.waitForTimeout(600);
    const value = await textOf(page, idOf('shift-value'));
    return [value === '02:00:00 / 06:00:00' && (await closed()), `value ${value}`];
  });

  await page.screenshot({ path: path.join(outDir, `${engine}-time-picker.png`) });
  await page.close();
}

async function tagPage(context) {
  const page = await newPage(context, base + '/#tag');
  await page.waitForSelector(idOf('closable'));

  await check('tag: a press on the cross takes the tag away and is told once', async () => {
    await page.click(idOf('closable') + ' .ads-tag-close');
    await settle(page);
    const left = await page.evaluate((sel) => document.querySelectorAll(sel).length, idOf('closable'));
    const closes = await textOf(page, idOf('closes'));
    return [left === 0 && closes === '1', `${left} left, onclose ${closes}`];
  });

  await check('tag: a CheckableTag turns on by a click and off by Space, and its neighbours do not move', async () => {
    const places = async () => [(await rectOf(page, idOf('before'))).x, (await rectOf(page, idOf('after'))).x].join(' ');
    const pressed = () => attributeOf(page, idOf('sad'), 'aria-pressed');
    const start = [await pressed(), await places()];
    await page.click(idOf('sad'));
    await settle(page);
    const on = [await pressed(), await places()];
    await page.keyboard.press('Space');
    await settle(page);
    const off = [await pressed(), await places()];
    const ok = start[0] === 'false' && on[0] === 'true' && off[0] === 'false' && start[1] === on[1] && on[1] === off[1];
    return [ok, [start, on, off].map((step) => step.join(' at ')).join(' -> ')];
  });

  await page.close();
}

async function badgePage(context) {
  const page = await newPage(context, base + '/#badge');
  await page.waitForSelector(idOf('five'));
  await settle(page);

  await check('badge: the number is 20px high and its middle is on the top right corner of the content, left in right to left', async () => {
    const away = async (id, side) => {
      const mark = await rectOf(page, `${idOf(id)} .ads-badge-indicator`);
      const box = await rectOf(page, `${idOf(id)} .box`);
      return { height: mark.height, x: mark.x + mark.width / 2 - box[side], y: mark.y + mark.height / 2 - box.y };
    };
    const ltr = await away('five', 'right');
    const rtl = await away('rtl-over', 'x');
    const ok = [ltr, rtl].every((one) => Math.abs(one.height - 20) <= 0.5 && Math.abs(one.x) <= 1 && Math.abs(one.y) <= 1);
    return [ok, JSON.stringify({ ltr, rtl })];
  });

  await check('badge: a new number is shown and moves nothing; zero takes the number away', async () => {
    const button = (n) => `${idOf('after')} ~ button:nth-of-type(${n})`;
    const mark = `${idOf('change')} .ads-badge-indicator`;
    const before = await rectOf(page, idOf('after'));
    await page.click(button(1));
    await settle(page);
    const text = await textOf(page, mark);
    await page.click(button(3));
    await settle(page);
    const left = await page.evaluate((sel) => document.querySelectorAll(sel).length, mark);
    const after = await rectOf(page, idOf('after'));
    return [text === '6' && left === 0 && before.x === after.x && before.y === after.y, `"${text}", then ${left} left, neighbour ${before.x} -> ${after.x}`];
  });

  await page.close();
}

async function configProviderPage(context) {
  const page = await newPage(context, base + '/#config-provider');
  await page.waitForFunction(() => Boolean(window.__configLab));
  const show = (scene) => page.evaluate((next) => window.__configLab.set(next), scene);

  await check('config provider: the wrapper has no box: the items of a row and of a grid stand where they stand without it', async () => {
    const places = async () => JSON.stringify([await rectOf(page, idOf('a')), await rectOf(page, idOf('b')), await rectOf(page, idOf('anchor'))]);
    const seen = [];
    for (const layout of ['flex', 'grid']) {
      await show({ provider: false, layout });
      const without = await places();
      await show({ provider: true, layout, props: { componentSize: 'large' } });
      seen.push(`${layout} ${without === (await places()) ? 'same' : 'moved'}`);
    }
    return [seen.join() === 'flex same,grid same', seen.join(', ')];
  });

  await check('config provider: the size, the direction and the dark palette reach a button, and go when they are taken away', async () => {
    const read = () =>
      page.evaluate((sel) => {
        const button = document.querySelector(sel);
        const page = document.querySelector('[data-testid="derived"]');
        return [button.getBoundingClientRect().height, getComputedStyle(button).direction, getComputedStyle(page).backgroundColor];
      }, idOf('primary'));
    await show({ props: {} });
    await settle(page);
    const plain = await read();
    await show({ props: { componentSize: 'large', direction: 'rtl', theme: { algorithm: 'dark' } } });
    await settle(page);
    const set = await read();
    await show({ props: {} });
    await settle(page);
    const back = await read();
    const ok = plain[0] === 32 && plain[1] === 'ltr' && set[0] === 40 && set[1] === 'rtl' && set[2] !== plain[2] && back.join() === plain.join();
    return [ok, [plain, set, back].map((one) => one.join(' ')).join(' -> ')];
  });

  await page.close();
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await playwright[engine].launch();
  const version = browser.version();
  const context = await browser.newContext({ viewport: VIEWPORT });
  const userAgent = await (async () => {
    const page = await context.newPage();
    const value = await page.evaluate(() => navigator.userAgent);
    await page.close();
    return value;
  })();
  try {
    await homePage(context);
    await selectPage(context);
    await tooltipPage(context);
    await popoverPage(context);
    await popconfirmPage(context);
    await radioPage(context);
    await gridPage(context);
    await messagePage(context);
    await notificationPage(context);
    await spinPage(context);
    await emptyPage(context);
    await dividerPage(context);
    await alertPage(context);
    await virtualListPage(context);
    await treePage(context);
    await tablePage(context);
    await typographyPage(context);
    await iconPage(context);
    await menuPage(context);
    await tabsPage(context);
    await cardPage(context);
    await dropdownPage(context);
    await overlayPage(context);
    await modalPage(context);
    await drawerPage(context);
    await formPage(context);
    await spacePage(context);
    await datePickerPage(context);
    await timePickerPage(context);
    await paginationPage(context);
    await tagPage(context);
    await badgePage(context);
    await configProviderPage(context);
  } catch (error) {
    record('run', false, `threw: ${String(error && error.message ? error.message : error).split('\n')[0]}`);
  }
  record('no page errors and no console errors on any page', errors.length === 0, errors.slice(0, 3).join(' || '));
  await browser.close();
  const summary = { engine, version, userAgent, playwright: require('playwright/package.json').version, results };
  fs.writeFileSync(path.join(outDir, `${engine}.json`), JSON.stringify(summary, null, 2));
  for (const result of results) console.log(`${result.ok ? 'PASS' : 'FAIL'}  ${result.name}${result.detail ? `  [${result.detail}]` : ''}`);
  console.log(`${engine} ${version} (Playwright ${summary.playwright}): ${results.filter((r) => r.ok).length}/${results.length} passed`);
  process.exit(results.every((result) => result.ok) ? 0 : 1);
})().catch((error) => {
  console.error('smoke crashed:', error);
  process.exit(2);
});
