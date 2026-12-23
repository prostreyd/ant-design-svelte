<script lang="ts">
  /* Labels and texts in less room than they ask for (`/#labels-tight`): nothing may go past its box. */
  import {
    Button,
    Checkbox,
    CheckboxGroup,
    Drawer,
    notification,
    Pagination,
    Radio,
    RadioButton,
    RadioGroup,
    Space,
    SpaceCompact,
    SpaceItem,
    Spin,
    TimePicker,
    TypographyParagraph
  } from '$lib';

  const LONG = 'A very long text that does not fit on any phone and goes on, word after word, to the next line';
  const WORD = 'W'.repeat(60);
  let open = $state(false);
</script>

{#snippet total()}{LONG}{/snippet}
{#snippet number()}{LONG}{/snippet}
{#snippet mark()}<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" /></svg>{/snippet}

<div class="narrow" data-testid="boxes">
  <div data-testid="checkbox"><Checkbox>{WORD}</Checkbox></div>
  <div data-testid="checkbox-group"><CheckboxGroup aria-label="Boxes" options={[WORD, 'Two']} /></div>
  <div data-testid="radio"><Radio>{WORD}</Radio></div>
  <div data-testid="radio-group"><RadioGroup aria-label="Choices" options={[WORD, 'Two']} /></div>
  <div data-testid="radio-button"><RadioGroup aria-label="Buttons" optionType="button" options={[WORD, LONG]} /></div>
  <div data-testid="space-vertical">
    <Space vertical><SpaceItem>{LONG}</SpaceItem><Button>{LONG}</Button></Space>
  </div>
  <div data-testid="space-wrap"><Space wrap><Button>{LONG}</Button><Button>Two</Button></Space></div>
  <div data-testid="compact"><SpaceCompact style="padding: 8px; width: 100%"><Button>One</Button><Button>Two</Button></SpaceCompact></div>
  <div data-testid="symbol">
    <TypographyParagraph ellipsis={{ rows: 2, expandable: true, symbol: LONG }}>{LONG} {LONG} {LONG}</TypographyParagraph>
  </div>
  <div data-testid="spin"><Spin aria-label="Loading" description={WORD} /></div>
  <div data-testid="total"><Pagination aria-label="Pages" total={10} showTotal={total} /></div>
</div>

<!-- Beside a long text the group is as narrow as its longest button, and no word breaks. -->
<div data-testid="radio-row" style="display: flex; gap: 8px; width: 300px">
  <RadioGroup aria-label="In a row" optionType="button" options={['Apple', 'Pear', 'Orange']} />
  <span>{LONG} {LONG}</span>
</div>

<Button data-testid="circle" shape="circle" loading icon={mark} aria-label="Loading circle" />

<div data-testid="forced"><RadioGroup aria-label="Forced" value="a"><RadioButton value="a">One</RadioButton><RadioButton value="b">Two</RadioButton></RadioGroup></div>

<TimePicker aria-label="Long numbers" cellRender={number} />

<Button data-testid="open-drawer" onclick={() => (open = true)}>Open</Button>
<Drawer bind:open title="A drawer" extra={LONG} footer={WORD}>Contents</Drawer>

<Button data-testid="notify" onclick={() => notification.open({ title: 'Saved', actions: WORD, duration: 0 })}>Notify</Button>

<style>
  .narrow {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    width: 270px;
    margin: 8px;
  }
</style>
