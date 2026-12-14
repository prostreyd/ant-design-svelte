// The help of the playground editor, from the API tables of the site: a tip for a component and for each of its properties
// (on hover, or with Ctrl+Shift+Space at the cursor), and the properties of a component and their values as completions.
import {
  acceptCompletion,
  autocompletion,
  type Completion,
  type CompletionContext,
  type CompletionResult,
  type CompletionSource
} from '@codemirror/autocomplete';
import { htmlCompletionSource } from '@codemirror/lang-html';
import { Prec, StateEffect, StateField, type Extension } from '@codemirror/state';
import { hoverTooltip, keymap, showTooltip, ViewPlugin, type Tooltip } from '@codemirror/view';
import type { Lang } from '../i18n';
import { apiOf, componentOf, loadedApiOf, valuesOf, type ComponentApi, type Prop } from './api';
import { openTags, placeAt, propertyOf, type Place } from './markup';

export interface AssistOptions {
  lang: Lang;
  /** The address of the API section of a component page, e.g. for `select`. */
  pageHref: (page: string) => string;
  labels: {
    default: string;
    docs: (component: string) => string;
    props: (count: number) => string;
    /** The heading of the properties of a component in the list. */
    propsSection: (component: string) => string;
    /** The heading of the attributes of HTML at the end of the list. */
    htmlSection: string;
  };
}

/** The tip for a place of the text: its range and how to draw it; null where there is nothing to say. */
async function tipAt(
  text: string,
  pos: number,
  options: AssistOptions
): Promise<{ from: number; to: number; dom: () => HTMLElement } | null> {
  const place = placeAt(text, pos);
  if (!place) return null;
  if (place.kind === 'tag') {
    const api = await apiOf(place.tag.name, options.lang);
    if (!api) return null;
    return {
      from: place.tag.nameFrom,
      to: place.tag.nameTo,
      dom: () => componentTip(place.tag.name, api, options)
    };
  }
  if (place.kind !== 'attribute') return null;
  const name = propertyOf(place.attribute.name);
  if (!name) return null;
  const api = await apiOf(place.tag.name, options.lang);
  const prop = api?.props.find((item) => item.name === name);
  if (!api || !prop) return null;
  return {
    from: place.attribute.from,
    to: place.attribute.to,
    dom: () => propTip(prop, api, options)
  };
}

function element(tag: string, className: string, html?: string): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  // The descriptions are the trusted HTML of the API tables of this site.
  if (html !== undefined) node.innerHTML = html;
  return node;
}

function link(api: ComponentApi, options: AssistOptions): HTMLElement {
  const anchor = element('a', 'pl-tip-link') as HTMLAnchorElement;
  anchor.href = options.pageHref(api.page);
  anchor.target = '_blank';
  anchor.rel = 'noopener';
  anchor.textContent = options.labels.docs(api.name);
  return anchor;
}

function componentTip(tag: string, api: ComponentApi, options: AssistOptions): HTMLElement {
  const root = element('div', 'pl-tip');
  const head = element('div', 'pl-tip-head');
  const name = element('code', 'pl-tip-name');
  name.textContent = tag === api.name ? tag : `${tag} (${api.name})`;
  head.append(name);
  root.append(head);
  if (api.props.length) {
    const count = element('p', 'pl-tip-text');
    count.textContent = options.labels.props(api.props.length);
    root.append(count);
  }
  root.append(link(api, options));
  return root;
}

function propTip(prop: Prop, api: ComponentApi, options: AssistOptions): HTMLElement {
  const root = element('div', 'pl-tip');
  const head = element('div', 'pl-tip-head');
  const name = element('code', 'pl-tip-name');
  name.textContent = prop.name;
  head.append(name);
  if (prop.type) {
    const type = element('code', 'pl-tip-type');
    type.textContent = prop.type;
    head.append(type);
  }
  root.append(head, element('p', 'pl-tip-text', prop.description));
  if (prop.default && prop.default !== '—') {
    const line = element('p', 'pl-tip-default');
    line.textContent = `${options.labels.default}: `;
    const value = element('code', '');
    value.textContent = prop.default;
    line.append(value);
    root.append(line);
  }
  root.append(link(api, options));
  return root;
}

/** The tip shown with the keyboard at the cursor, until the cursor moves, the text changes or Escape is pressed. */
const setKeyTip = StateEffect.define<Tooltip | null>();
const keyTip = StateField.define<Tooltip | null>({
  create: () => null,
  update(value, transaction) {
    for (const effect of transaction.effects) if (effect.is(setKeyTip)) return effect.value;
    return transaction.docChanged || transaction.selection ? null : value;
  },
  provide: (field) => showTooltip.from(field)
});

/** The description of a property, beside its entry in the list. */
function info(prop: Prop, options: AssistOptions): () => HTMLElement {
  return () => {
    const node = element('div', 'pl-tip pl-tip-info', prop.description);
    if (prop.default && prop.default !== '—') {
      const line = element('p', 'pl-tip-default');
      line.textContent = `${options.labels.default}: ${prop.default}`;
      node.append(line);
    }
    return node;
  };
}

/** The API of a tag at once when it is loaded (the plugin of `assist` loads those of the text ahead), else when it loads. */
function withApi<T>(tag: string, lang: Lang, then: (api: ComponentApi | null) => T): T | Promise<T> {
  const ready = loadedApiOf(tag, lang);
  return ready === undefined ? apiOf(tag, lang).then(then) : then(ready);
}

/**
 * In the tag of a component: its properties first, then, in a section of their own at the end, the attributes of HTML (the
 * component passes them on to its element). Those set already are left out.
 */
function propertyNames(
  context: CompletionContext,
  place: Place,
  api: ComponentApi,
  options: AssistOptions
): CompletionResult | null {
  const word = context.matchBefore(/[\w:-]*/);
  if (!word || (word.from === word.to && !context.explicit)) return null;
  const bind = word.text.startsWith('bind:');
  const written = new Set(
    place.tag.attributes.filter((attribute) => attribute.from !== word.from).map((attribute) => propertyOf(attribute.name))
  );
  const own: Completion[] = api.props
    .filter((prop) => !written.has(prop.name))
    .map((prop) => ({
      label: prop.name,
      type: /^on[a-z]/.test(prop.name) ? 'function' : 'property',
      detail: prop.type,
      info: info(prop, options),
      section: { name: options.labels.propsSection(api.name), rank: 0 }
    }));
  // The attributes HTML offers for this place, minus those that are properties of the component or set already.
  const html = bind ? null : (htmlCompletionSource(context) as CompletionResult | null);
  const names = new Set(api.props.map((prop) => prop.name));
  const native: Completion[] = (html?.options ?? [])
    .filter((option) => !names.has(option.label) && !written.has(option.label))
    .map((option) => ({ ...option, boost: -50, section: { name: options.labels.htmlSection, rank: 1 } }));
  return { from: bind ? word.from + 5 : word.from, options: [...own, ...native], validFor: /^[\w-]*$/ };
}

/**
 * The values of a property with a set of them: its string literals, `true` and `false` for a boolean. Right after `=` the
 * value is written whole (`"large"`, `{true}`); inside quotes or braces only what goes between them.
 */
function propertyValues(
  context: CompletionContext,
  place: Place & { kind: 'value' },
  api: ComponentApi
): CompletionResult | null {
  const name = propertyOf(place.attribute.name);
  const prop = name ? api.props.find((item) => item.name === name) : undefined;
  const choices = prop ? valuesOf(prop.type) : [];
  if (!choices.length || !place.attribute.value) return null;
  const { from: valueFrom } = place.attribute.value;
  const text = context.state.sliceDoc(valueFrom, context.pos);
  const opener = text[0];
  const typed = opener === '"' || opener === "'" || opener === '{' ? text.slice(1) : text;
  if (!/^[\w-]*$/.test(typed)) return null;
  const strings = choices.filter((choice) => choice.kind === 'string');
  const booleans = choices.filter((choice) => choice.kind === 'boolean');
  // In the order of the type, and true before false (a boost keeps an order the list would otherwise make alphabetical).
  const rank = (value: string) => (value === 'true' ? 1 : value === 'false' ? 0 : -choices.findIndex((choice) => choice.value === value));
  const option = (label: string, apply: string, type: string, value: string): Completion => ({
    label,
    apply,
    type,
    boost: Math.max(-99, rank(value))
  });
  let options: Completion[];
  if (opener === '"' || opener === "'") options = strings.map((choice) => option(choice.value, choice.value, 'enum', choice.value));
  else if (opener === '{') {
    options = [
      ...strings.map((choice) => option(`'${choice.value}'`, `'${choice.value}'`, 'enum', choice.value)),
      ...booleans.map((choice) => option(choice.value, choice.value, 'keyword', choice.value))
    ];
  } else {
    // Nothing after = yet: the whole value, in the form Svelte wants for its kind.
    options = [
      ...strings.map((choice) => option(choice.value, `"${choice.value}"`, 'enum', choice.value)),
      ...booleans.map((choice) => option(choice.value, `{${choice.value}}`, 'keyword', choice.value))
    ];
  }
  if (!options.length) return null;
  return { from: opener === '"' || opener === "'" || opener === '{' ? valueFrom + 1 : valueFrom, options, validFor: /^[\w'-]*$/ };
}

/**
 * The completions of the editor. In the tag of a component of the library: its properties and their values. Anywhere else:
 * what the languages of the place offer (tags and attributes of HTML, JavaScript in the script).
 */
function completions(options: AssistOptions) {
  return (context: CompletionContext): CompletionResult | null | Promise<CompletionResult | null> => {
    const place = placeAt(context.state.doc.toString(), context.pos);
    if (
      place &&
      (place.kind === 'attribute' || place.kind === 'space' || place.kind === 'value') &&
      componentOf(place.tag.name)
    ) {
      return withApi(place.tag.name, options.lang, (api) => {
        if (!api) return null;
        return place.kind === 'value' ? propertyValues(context, place, api) : propertyNames(context, place, api, options);
      });
    }
    return fromLanguages(context);
  };
}

/** The completions the languages of the place offer, as one result: those starting furthest right, joined. */
async function fromLanguages(context: CompletionContext): Promise<CompletionResult | null> {
  const sources = context.state.languageDataAt<CompletionSource>('autocomplete', context.pos);
  const results = (await Promise.all(sources.map((source) => source(context)))).filter(
    (result): result is CompletionResult => !!result
  );
  if (!results.length) return null;
  const from = Math.max(...results.map((result) => result.from));
  const kept = results.filter((result) => result.from === from);
  if (kept.length === 1) return kept[0];
  return { from, options: kept.flatMap((result) => result.options) };
}

/** The extensions of the help: hover tips, the keyboard tip and the completions. */
export function assist(options: AssistOptions): Extension {
  const source = completions(options);
  return [
    hoverTooltip(async (view, pos) => {
      const tip = await tipAt(view.state.doc.toString(), pos, options);
      return (
        tip && {
          pos: tip.from,
          end: tip.to,
          above: true,
          create: () => ({ dom: tip.dom() })
        }
      );
    }),
    keyTip,
    // The APIs of the components of the text, loaded ahead: the help then answers at once.
    ViewPlugin.define((view) => {
      const preload = () => {
        for (const tag of openTags(view.state.doc.toString())) void apiOf(tag.name, options.lang);
      };
      preload();
      return { update: (update) => update.docChanged && preload() };
    }),
    keymap.of([
      {
        key: 'Ctrl-Shift-Space',
        run: (view) => {
          const pos = view.state.selection.main.head;
          tipAt(view.state.doc.toString(), pos, options).then((tip) => {
            if (view.state.selection.main.head !== pos) return;
            // Wrapped like a hover tip, so the two look and are found the same way.
            const create = () => {
              const dom = document.createElement('div');
              dom.className = 'cm-tooltip-key';
              dom.append(tip!.dom());
              return { dom };
            };
            view.dispatch({ effects: setKeyTip.of(tip && { pos: tip.from, above: true, create }) });
          });
          return true;
        }
      },
      {
        key: 'Escape',
        run: (view) => {
          if (!view.state.field(keyTip)) return false;
          view.dispatch({ effects: setKeyTip.of(null) });
          return true;
        }
      }
    ]),
    // Our source in place of those of the languages (it asks them itself outside the tags of components). One function for the
    // whole life of the editor: CodeMirror knows a source by its identity. No delay: the list opens as a key is typed, and Tab
    // or Enter accepts an entry at once.
    autocompletion({ override: [source], interactionDelay: 0, activateOnTypingDelay: 0 }),
    // Tab accepts the entry while the list is open; with no list it does nothing here, and the focus leaves the editor as before.
    Prec.high(keymap.of([{ key: 'Tab', run: acceptCompletion }]))
  ];
}
