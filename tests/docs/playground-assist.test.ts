// The help of the playground editor (docs/src/docs/playground/): reading the markup, and the API of every component.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { apiOf, COMPONENT_API, componentOf, namesOf, valuesOf } from '../../docs/src/docs/playground/api';
import { openTags, placeAt, propertyOf } from '../../docs/src/docs/playground/markup';

const root = join(import.meta.dirname, '..', '..');
/** HTML attributes the components pass on to their element, not listed in their tables one by one. */
const NATIVE = /^(aria-|data-)|^(id|style|class|role|tabindex|title|for|placeholder|name|required|autofocus|autocomplete|inputmode|rows|href|target)$/;
const at = (text: string, marker = '|') => ({ text: text.replace(marker, ''), pos: text.indexOf(marker) });

describe('placeAt', () => {
  it('finds the tag name, an attribute, its value and the space between attributes', () => {
    const tag = (s: string) => {
      const { text, pos } = at(s);
      return placeAt(text, pos);
    };
    expect(tag('<Sel|ect mode="tags" />')).toMatchObject({ kind: 'tag', tag: { name: 'Select' } });
    expect(tag('<Select mo|de="tags" />')).toMatchObject({ kind: 'attribute', attribute: { name: 'mode' } });
    expect(tag('<Select mode="ta|gs" />')).toMatchObject({ kind: 'value', attribute: { name: 'mode' } });
    expect(tag('<Select mode="tags" | />')).toMatchObject({ kind: 'space', tag: { name: 'Select' } });
    expect(tag('<p>te|xt</p>')).toBeNull();
    expect(tag('<p>text</|p>')).toBeNull();
  });

  it('reads Svelte values: braces with strings, templates, arrows and > inside', () => {
    const { text, pos } = at("<Select onchange={(v, o) => (last = `${v > 1 ? '}' : \"{\"}`)} pla|ceholder=\"x\" />");
    expect(placeAt(text, pos)).toMatchObject({ kind: 'attribute', attribute: { name: 'placeholder' } });
    const tags = openTags('<A x={a > b} /><B {...rest} {short} y="1" />');
    expect(tags.map((tag) => tag.name)).toEqual(['A', 'B']);
    expect(tags[1].attributes.map((attribute) => attribute.name)).toEqual(['y']);
  });

  it('reads directives and leaves script, style, comments and expressions in text alone', () => {
    const { text, pos } = at('<script>const a = "<Button x>";</script>\n<!-- <Tag b> -->\n{a < b}\n<Input bind:va|lue={v} />\n<style>.x > p { }</style>');
    expect(openTags(text).map((tag) => tag.name)).toEqual(['script', 'Input', 'style']);
    const place = placeAt(text, pos);
    expect(place).toMatchObject({ kind: 'attribute', attribute: { name: 'bind:value' } });
    expect(propertyOf('bind:value')).toBe('value');
    expect(propertyOf('class:active')).toBeNull();
    expect(propertyOf('onclick')).toBe('onclick');
  });

  it('follows a tag still being typed, up to the next tag', () => {
    const { text, pos } = at('<Button typ|\n<Tag />');
    expect(placeAt(text, pos)).toMatchObject({ kind: 'attribute', tag: { name: 'Button' }, attribute: { name: 'typ' } });
    const end = at('<Button |');
    expect(placeAt(end.text, end.pos)).toMatchObject({ kind: 'space', tag: { name: 'Button' } });
  });
});

describe('the API of the components', () => {
  it('lists every component the library exports', () => {
    const index = readFileSync(join(root, 'src/lib/index.ts'), 'utf8');
    const exported = [...index.matchAll(/default as ([A-Z]\w*)/g)].map((match) => match[1]);
    expect(exported.length).toBeGreaterThan(40);
    expect(exported.filter((name) => !(name in COMPONENT_API))).toEqual([]);
    expect(Object.keys(COMPONENT_API).filter((name) => !exported.includes(name))).toEqual([]);
  });

  it('points every component at a table that exists and has rows', async () => {
    const missing: string[] = [];
    for (const [component, sources] of Object.entries(COMPONENT_API)) {
      const api = await apiOf(component, 'en');
      const described = sources.some((source) => source.table);
      if (described && !api?.props.length) missing.push(component);
    }
    expect(missing).toEqual([]);
  });

  it('gives a property its type, its default and its description in the language asked for', async () => {
    const en = await apiOf('Button', 'en');
    const ru = await apiOf('Button', 'ru');
    const type = en!.props.find((prop) => prop.name === 'type')!;
    expect(type).toMatchObject({ type: "'primary' | 'default' | 'dashed' | 'text' | 'link'", default: "'default'" });
    expect(type.description).toBe('A short name for a pair of <code>color</code> and <code>variant</code>.');
    expect(ru!.props.find((prop) => prop.name === 'type')!.description).toBe('Короткая запись пары <code>color</code> и <code>variant</code>.');
    // A row of several names gives each its own entry; a group of native attributes gives none.
    expect(en!.props.map((prop) => prop.name)).toEqual(expect.arrayContaining(['target', 'rel', 'download', 'form', 'name', 'value']));
    expect(en!.props.some((prop) => prop.name.includes(' '))).toBe(false);
    // ...and its own part of the type when the row gives one per name.
    const byName = (name: string) => en!.props.find((prop) => prop.name === name)!;
    expect([byName('target').type, byName('rel').type, byName('download').type]).toEqual(['string', 'string', 'string | boolean']);
  });

  it('takes the properties of the base component too, its own first', async () => {
    const range = await apiOf('DateRangePicker', 'en');
    const names = range!.props.map((prop) => prop.name);
    expect(names).toContain('picker');
    expect(new Set(names).size).toBe(names.length);
  });

  it('treats an icon component as Icon, and anything else as no component', async () => {
    expect(componentOf('SearchOutlined')).toBe('Icon');
    expect(componentOf('StarFilled')).toBe('Icon');
    expect(componentOf('div')).toBeNull();
    expect(componentOf('Panda')).toBeNull();
    expect((await apiOf('SearchOutlined', 'en'))!.page).toBe('icon');
    expect(await apiOf('div', 'en')).toBeNull();
  });

  it('splits the names of a row and drops methods and groups', () => {
    expect(namesOf('target / rel / download')).toEqual(['target', 'rel', 'download']);
    expect(namesOf('class, style')).toEqual(['class', 'style']);
    expect(namesOf('native attributes')).toEqual([]);
    expect(namesOf('getFieldValue(name)')).toEqual([]);
  });

  it('describes nearly every property the examples of the site set on a component', async () => {
    const examples = join(root, 'docs/src/docs/examples');
    const used = new Map<string, Set<string>>();
    for (const page of readdirSync(examples)) {
      for (const file of readdirSync(join(examples, page)).filter((name) => name.endsWith('.svelte'))) {
        for (const tag of openTags(readFileSync(join(examples, page, file), 'utf8'))) {
          if (!componentOf(tag.name)) continue;
          for (const attribute of tag.attributes) {
            const name = propertyOf(attribute.name);
            if (name) used.set(`${tag.name}`, (used.get(tag.name) ?? new Set()).add(name));
          }
        }
      }
    }
    let total = 0;
    const unknown: string[] = [];
    for (const [tag, names] of used) {
      const api = await apiOf(tag, 'en');
      for (const name of names) {
        total++;
        // Native attributes and events go on to the element (a row "native attributes" stands for them), and bind:this is Svelte's.
        if (name === 'this' || NATIVE.test(name) || /^on[a-z]+$/.test(name)) continue;
        // A part described on its page without a table of properties.
        if (!COMPONENT_API[tag]?.some((source) => source.table) && componentOf(tag) === tag) continue;
        if (!api!.props.some((prop) => prop.name === name)) unknown.push(`${tag} ${name}`);
      }
    }
    expect(total).toBeGreaterThan(300);
    expect(unknown).toEqual([]);
  });
});

describe('valuesOf', () => {
  it('offers the string literals of a type, in its order', () => {
    expect(valuesOf("'large' | 'medium' | 'middle' | 'small'").map((choice) => choice.value)).toEqual(['large', 'medium', 'middle', 'small']);
    expect(valuesOf("'primary' | 'default'").every((choice) => choice.kind === 'string')).toBe(true);
  });

  it('offers true and false for a boolean, also beside other kinds', () => {
    expect(valuesOf('boolean')).toEqual([
      { kind: 'boolean', value: 'true' },
      { kind: 'boolean', value: 'false' }
    ]);
    expect(valuesOf("boolean | 'auto'").map((choice) => choice.value)).toEqual(['true', 'false', 'auto']);
  });

  it('offers nothing for a type without a set of values', () => {
    for (const type of ['string', 'number', 'Snippet', '(event: MouseEvent) => void', 'SelectValue[]', '']) expect(valuesOf(type), type).toEqual([]);
  });

  it('does not split a | inside a function, a generic, an object or a string', () => {
    expect(valuesOf("(value: 'a' | 'b') => void")).toEqual([]);
    expect(valuesOf("Partial<Record<'root' | 'prefix', string>>")).toEqual([]);
    expect(valuesOf("{ mode: 'a' | 'b' } | 'off'").map((choice) => choice.value)).toEqual(['off']);
    expect(valuesOf("'a | b' | 'c'").map((choice) => choice.value)).toEqual(['a | b', 'c']);
  });

  it('finds values for many properties of the library', async () => {
    const button = await apiOf('Button', 'en');
    const size = button!.props.find((prop) => prop.name === 'size')!;
    expect(valuesOf(size.type).map((choice) => choice.value)).toEqual(['large', 'medium', 'middle', 'small']);
    const danger = button!.props.find((prop) => prop.name === 'danger')!;
    expect(valuesOf(danger.type).map((choice) => choice.value)).toEqual(['true', 'false']);
  });
});
