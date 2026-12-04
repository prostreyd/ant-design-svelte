// Empty with a real screen reader (Orca with Firefox through Guidepup), on the Empty lab of the e2e fixtures (`/#empty`).
// What is asserted is what Orca says when its caret reads the page (specs/empty.md, A1 to A4): with a text the picture says
// nothing and the text is read once; with no text the picture is read as "No data" and "image"; `imageAlt` is its name; an
// action under the text is read as a button.
//
// What this does NOT show: how NVDA, JAWS, VoiceOver or a phone screen reader read an Empty. That an Empty which appears
// while the person watches announces nothing is not tested: the component has no live region.
import { orcaKeyCodeCommands } from '@guidepup/guidepup';
import { orcaTest as test } from '@guidepup/playwright';
import { expect } from '@playwright/test';
import { BASE, joined, open, settle, toWebContent } from './helpers';
import { cleanSpoken } from './spoken';

test.use({ orcaStartOptions: { capture: true } });
test.setTimeout(240_000);

type Orca = {
  spokenPhraseLog(): Promise<string[]>;
  clearSpokenPhraseLog(): Promise<void>;
  perform(command: unknown, options?: unknown): Promise<unknown>;
};

test('Empty: Orca reads the text once, names the picture when there is no text, takes imageAlt, and reads the action', async ({ page, orca }) => {
  const o = orca as unknown as Orca;
  /** A fresh page of the lab in one state. Orca keeps what it has read of a page, so each state has its own. */
  const load = async (state: Record<string, unknown>): Promise<void> => {
    await open(page, `${BASE}/#empty`);
    await page.reload();
    await page.locator('[data-testid="before"]').waitFor();
    await page.evaluate(
      (next) => (window as unknown as { __emptyLab: { set(value: unknown): void } }).__emptyLab.set(next),
      { bare: true, ...state }
    );
    await settle(page);
    await toWebContent(page, orca);
  };

  /** What Orca says for one move of the caret, with the log cleared before it. */
  const say = async (command: unknown): Promise<string> => {
    await o.clearSpokenPhraseLog();
    await o.perform(command, { capture: true });
    return cleanSpoken(joined(await o.spokenPhraseLog()));
  };
  /** The page from its start down to "After", as one text; a line that is said again is counted once. */
  const readPage = async (): Promise<string> => {
    const heard = [await say(orcaKeyCodeCommands.CaretNavigator.StartOfFile)];
    for (let i = 0; i < 6 && !heard.join(' ').includes('After'); i++) {
      heard.push(await say(orcaKeyCodeCommands.CaretNavigator.NextLine));
    }
    return [...new Set(heard)].join('. ');
  };

  // With a text: the picture is decorative, so "No data" is read once and no "image" with it.
  await load({ props: {} });
  const plain = await readPage();
  expect(plain).toBe('Before. No data. After');

  // The simple picture the same way, with a text of one's own.
  await load({ props: { image: 'simple', description: 'No tasks yet' } });
  expect(await readPage()).toBe('Before. No tasks yet. After');

  // With no text the picture is the only thing that says there is nothing: it is read as its name and "image".
  await load({ props: { description: false } });
  expect(await readPage()).toBe('Before. No data. image. After');

  // imageAlt is that name, and also names the picture beside a text.
  await load({ props: { description: false, imageAlt: 'Empty inbox' } });
  expect(await readPage()).toBe('Before. Empty inbox. image. After');

  // The action under the text is a button with its own name.
  await load({ props: {}, footer: 'button' });
  expect(await readPage()).toBe('Before. No data. Create. button. After');
});
