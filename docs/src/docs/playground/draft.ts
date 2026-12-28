import { APP } from './compile-files';
import type { PlaygroundExample } from './sources';

export const resolutions = new Map([[320, 640], [390, 844], [768, 1024], [1024, 768], [1100, 800], [1440, 900]]);
export const scales = [0.5, 0.75, 1, 1.25];
const prefix = 'ads:playground:v1:';
const last = prefix + 'last';

export interface Draft {
  files: Record<string, string>;
  active: string;
  width: number;
  rotated: boolean;
  scale: number;
  auto: boolean;
  rtl: boolean;
  split: number;
}

export function lastProject() {
  try {
    return sessionStorage.getItem(last);
  } catch {
    return null;
  }
}

export function validFiles(files: unknown): files is Draft['files'] {
  return !!files && typeof files === 'object' && Object.hasOwn(files, APP) &&
    Object.entries(files).every(([name, text]) =>
      name.length <= 255 && /^[\w.-]+\.svelte$/.test(name) && typeof text === 'string');
}

export function restore(example: PlaygroundExample, shared = '', active = APP): Draft {
  const defaults: Draft = {
    files: { ...example.files }, active, width: 0, rotated: false, scale: 0, auto: true, rtl: false, split: 49
  };
  try {
    const raw = sessionStorage.getItem(prefix + (shared || example.id));
    if (!raw) return defaults;
    const data: Draft = JSON.parse(raw);
    if (validFiles(data.files)) defaults.files = data.files;
    if (typeof data.active === 'string' && Object.hasOwn(defaults.files, data.active)) defaults.active = data.active;
    else if (!Object.hasOwn(defaults.files, defaults.active)) defaults.active = APP;
    if (resolutions.has(data.width)) defaults.width = data.width;
    if (scales.includes(data.scale)) defaults.scale = data.scale;
    if (Number.isFinite(data.split) && data.split >= 30 && data.split <= 68) defaults.split = data.split;
    defaults.rotated = data.rotated === true;
    defaults.auto = data.auto !== false;
    defaults.rtl = data.rtl === true;
  } catch {
    // A broken draft or disabled storage must not stop the editor.
  }
  return defaults;
}

export function saveDraft(id: string, draft: Draft, changed: boolean, shared = '') {
  try {
    // Unedited examples should follow the site when a new version ships.
    sessionStorage.setItem(prefix + (shared || id), JSON.stringify({ ...draft, files: changed ? draft.files : undefined }));
    // A shared copy has its own draft and never replaces the last project of this tab.
    if (!shared) sessionStorage.setItem(last, id);
    return true;
  } catch {
    return false;
  }
}
