import { afterEach, describe, expect, it, vi } from 'vitest';
import { lastProject, restore, saveDraft } from '../../docs/src/docs/playground/draft';
import type { PlaygroundExample } from '../../docs/src/docs/playground/sources';

const example: PlaygroundExample = {
  id: 'button/types', component: 'button', slug: 'types', title: { en: 'Types', ru: 'Типы', zh: '类型' },
  column: false, files: { 'App.svelte': '<p>Original</p>' }
};

describe('playground drafts', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
    localStorage.clear();
  });

  it('isolates the last project, files and settings by tab and ignores old persistent drafts', () => {
    const old = 'ads:playground:v1:';
    localStorage.setItem(old + 'last', 'badge/basic');
    localStorage.setItem(old + example.id, JSON.stringify({ files: { 'App.svelte': 'old draft' }, width: 768 }));
    expect(lastProject()).toBeNull();
    const initial = restore(example);
    expect(initial.files).toEqual(example.files);
    expect(initial.width).toBe(0);
    const edited = { ...initial, files: { 'App.svelte': 'session draft' }, width: 390, auto: false };
    expect(saveDraft(example.id, edited, true)).toBe(true);
    expect(restore(example)).toEqual(edited);
    sessionStorage.clear();
    expect(lastProject()).toBeNull();
    expect(restore(example)).toEqual(initial);
    expect(localStorage.getItem(old + example.id)).toContain('old draft');
  });

  it('keeps even invalid or empty text and the active file when reopening a draft', () => {
    const draft = restore(example);
    draft.files = { 'App.svelte': '<div', 'More.svelte': '' };
    draft.active = 'More.svelte';
    draft.auto = false;
    expect(saveDraft(example.id, draft, true)).toBe(true);
    expect(lastProject()).toBe(example.id);
    expect(restore(example)).toEqual(draft);
    expect(restore({ ...example, id: 'button/block' }).files).toEqual(example.files);
  });

  it('remembers the active file even before any edits', () => {
    const site = { ...example, files: { ...example.files, 'nested.svelte': '<p>Child</p>' } };
    const draft = restore(site);
    draft.active = 'nested.svelte';
    saveDraft(site.id, draft, false);
    expect(restore(site).active).toBe('nested.svelte');
    expect(restore(example).active).toBe('App.svelte');
  });

  it('keeps each shared copy separate and falls back to App when its initial tab no longer exists', () => {
    const source = { ...example, files: { ...example.files, 'Part.svelte': 'shared' } };
    saveDraft(example.id, restore(example), false);
    const key = '#share=v1.first';
    const edited = restore(source, key, 'Part.svelte');
    expect(edited.active).toBe('Part.svelte');
    edited.files = { 'App.svelte': 'my copy' };
    saveDraft('shared/snapshot', edited, true, key);
    expect(restore(source, key, 'Part.svelte')).toMatchObject({ active: 'App.svelte', files: edited.files });
    expect(restore(source, '#share=v1.second', 'Part.svelte').files).toEqual(source.files);
    expect(restore(example).files).toEqual(example.files);
    expect(lastProject()).toBe(example.id);
  });

  it('retains view settings but picks up updated example sources after reset', () => {
    const draft = restore(example);
    draft.width = 390;
    draft.rotated = true;
    draft.scale = 0.75;
    expect(saveDraft(example.id, draft, false)).toBe(true);
    const files = { 'App.svelte': '<p>New</p>' };
    expect(restore({ ...example, files })).toEqual({ ...draft, files });
  });

  it('recovers from a corrupt draft or invalid paths without accepting arbitrary archive entries', () => {
    const read = vi.spyOn(Storage.prototype, 'getItem');
    for (const raw of ['{', 'null', '{"files":{"App.svelte":"","../bad.svelte":"x"},"width":88}']) {
      read.mockReturnValue(raw);
      expect(restore(example)).toMatchObject({ width: 0, files: example.files, active: 'App.svelte' });
    }
  });

  it('reports unavailable storage and still opens the example', () => {
    const unavailable = () => { throw new Error('storage blocked'); };
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(unavailable);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(unavailable);
    expect(lastProject()).toBeNull();
    const draft = restore(example);
    expect(draft.files).toEqual(example.files);
    expect(saveDraft(example.id, draft, true)).toBe(false);
  });
});
