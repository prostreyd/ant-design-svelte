// Space with a real screen reader (Orca with Firefox through Guidepup), on the Space lab of the e2e fixtures (`/#space`). The
// components are layout, so what is asserted is that the layout changes nothing Orca says: the controls of a compact block keep
// their names and roles and are reached in the order of the page, the text of a `SpaceAddon` is read before the control it
// stands in front of, and the items of a Space with a separator are read in their order (specs/space.md, SP6, C8, A1).
//
// What this does NOT show: how Orca says the separator itself (it is the consumer's text), nor how NVDA, JAWS or VoiceOver read
// the page.
import { orcaKeyCodeCommands } from '@guidepup/guidepup';
import { orcaTest as test } from '@guidepup/playwright';
import { expect } from '@playwright/test';
import { BASE, joined, open, settle, toWebContent } from './helpers';
import { cleanSpoken } from './spoken';

test.use({ orcaStartOptions: { capture: true } });
test.setTimeout(480_000);

type Orca = {
  perform(command: unknown, options?: unknown): Promise<unknown>;
  lastSpokenPhrase(): Promise<string>;
  clearSpokenPhraseLog(): Promise<void>;
  press(key: string): Promise<void>;
};

test('Space: Orca reads the controls of a compact block with their names in the order of the page, the text of an addon, and the items of a separated row', async ({ page, orca }) => {
  const o = orca as unknown as Orca;
  await open(page, `${BASE}/#space`);
  await page.locator('[data-testid="mixed"]').waitFor();
  await toWebContent(page, orca);

  // The Tab walk through a joined block: each control says its own name and role.
  await page.getByRole('textbox', { name: 'Site' }).focus();
  await settle(page);
  await orca.clearSpokenPhraseLog();
  const walked: string[] = [];
  for (let step = 0; step < 4; step++) {
    await o.press('Tab');
    await settle(page, 700);
    walked.push(cleanSpoken(await o.lastSpokenPhrase()));
  }
  expect(walked[0], joined(walked)).toMatch(/^Zone\..*combo box/);
  expect(walked[1], joined(walked)).toMatch(/^Find\. entry/);
  expect(walked[2], joined(walked)).toMatch(/^Go\. button/);
  expect(walked[3], joined(walked)).toMatch(/^Last\. button/);
  await expect(page.getByTestId('mixed').getByRole('button', { name: 'Last' })).toBeFocused();

  // Reading the page line by line: the separated row in its order, then the addon before its field.
  await toWebContent(page, orca);
  const heard: string[] = [];
  const at = (matcher: RegExp) => heard.findIndex((said) => matcher.test(said));
  for (let line = 0; line < 60 && !(at(/https/) >= 0 && at(/Site\./) >= 0); line++) {
    await o.perform(orcaKeyCodeCommands.CaretNavigator.NextLine, { capture: true });
    heard.push(cleanSpoken(await o.lastSpokenPhrase()));
  }
  const read = joined(heard);
  // The links lead to this page, so Orca calls them visited.
  const link = (name: string) => at(new RegExp(`^${name}\\. (visited )?link`));
  expect(link('One'), read).toBeGreaterThanOrEqual(0);
  expect(link('Two'), read).toBeGreaterThan(link('One'));
  expect(link('Three'), read).toBeGreaterThan(link('Two'));
  expect(at(/https/), read).toBeGreaterThanOrEqual(0);
  expect(at(/Site\./), read).toBeGreaterThanOrEqual(at(/https/));
});
