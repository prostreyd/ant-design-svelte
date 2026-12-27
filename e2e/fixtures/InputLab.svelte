<script lang="ts">
  /* Input fields with less room than their parts ask for, with a status, and in a right-to-left page (`/#input`). */
  import { Input, InputOTP, InputPassword, InputSearch, InputTextArea, SpaceCompact } from '$lib';

  const LONG = 'A very long text that does not fit in the field of any phone and goes on and on';
  const HINT = 'First line\nSecond line\nThird line';
  const LINES = Array.from({ length: 30 }, (_, i) => `Line ${i + 1}`).join('\n');
  // Wraps into one more line beside a clear button.
  const WRAPPED = 'aaaaaaa bbbbbbb ccccccc';
  let changed = $state(false);
</script>

{#snippet longIcon()}{LONG}{/snippet}

<div class="narrow" data-testid="long">
  <Input aria-label="prefix" value="text" prefix={LONG} />
  <Input aria-label="suffix" value="text" suffix={LONG} />
  <Input aria-label="both" value="text" prefix={LONG} suffix={LONG} showCount />
  <Input aria-label="addonBefore" value="text" addonBefore={LONG} />
  <Input aria-label="addonAfter" value="text" addonAfter={LONG} />
  <Input aria-label="both addons" value="text" addonBefore={LONG} addonAfter={LONG} />
  <Input aria-label="count" value="text" showCount={{ formatter: () => LONG }} />
  <Input aria-label="clear icon" value="text" allowClear={{ clearIcon: LONG }} />
  <InputPassword aria-label="password suffix" value="text" suffix={LONG} />
  <InputPassword aria-label="password icon" value="text" iconRender={longIcon} />
  <InputSearch aria-label="search button" value="text" enterButton={LONG} />
  <InputSearch aria-label="search button icon" value="text" enterButton searchIcon={LONG} />
  <InputSearch aria-label="search icon" value="text" searchIcon={LONG} />
  <InputSearch aria-label="search suffix" value="text" suffix={LONG} />
  <InputTextArea aria-label="area count" value="text" showCount={{ formatter: () => LONG }} />
  <InputTextArea aria-label="area clear" value="text" allowClear={{ clearIcon: LONG }} />
</div>

<!-- Short parts in a field with little room: the input gives up its room first, the parts stay whole. -->
<div class="tight" data-testid="short">
  <Input aria-label="short parts" value="a long value that does not fit" prefix="$" suffix="USD" showCount />
  <Input aria-label="short addons" value="a long value that does not fit" addonBefore="kg" addonAfter=".com" />
  <InputSearch aria-label="short button" value="a long value that does not fit" enterButton="Find" />
  <InputPassword aria-label="short suffix" value="a long value that does not fit" suffix="kg" />
</div>

<div class="narrow">
  <InputOTP data-testid="otp-long-separator" aria-label="Long separator" separator={LONG} value="123456" />
  <div style="width: 231px"><InputOTP data-testid="otp-short-separator" aria-label="Short separator" separator="-" value="123456" /></div>
  <InputOTP data-testid="otp-many" aria-label="Many cells" length={12} separator={LONG} value="123456789012" />
  <div data-testid="otp-row" style="display: flex; gap: 8px; width: 232px">
    <span>Code</span>
    <InputOTP data-testid="otp-in-row" aria-label="In a row" value="123456" size="large" />
  </div>
</div>

<div class="narrow">
  <InputTextArea data-testid="area-disabled" aria-label="Disabled area" disabled value="text" />
  <InputSearch data-testid="search-status" aria-label="Search with a status" status="error" enterButton />
</div>

<div class="narrow" dir="rtl">
  <Input data-testid="rtl-count" aria-label="Right to left" value="abc" showCount maxlength={20} />
  <InputTextArea data-testid="rtl-area-count" aria-label="Right to left area" value="abc" showCount maxlength={20} />
</div>

<!-- A search field between an addon and its button: with plenty of room, with little of it, and with long texts. -->
{#each [['wide', 'https://', 'Find it'], ['snug', 'www.', 'Find it'], ['narrow', LONG, LONG]] as [place, addon, button] (place)}
  <div class={place} data-testid="search-{place}">
    <InputSearch aria-label="{place} search" addonBefore={addon} enterButton={button} />
  </div>
{/each}

<div class="narrow" data-testid="search-disabled">
  <InputSearch aria-label="disabled search" disabled enterButton value="text" />
  <InputSearch aria-label="disabled search with a text" disabled enterButton="Find it" value="text" />
  <InputSearch aria-label="disabled search with an addon" disabled addonBefore="www." enterButton value="text" />
  <InputSearch aria-label="disabled underlined search" disabled variant="underlined" enterButton value="text" />
</div>

<!-- One under another in a compact block: the lower field lies on the border of the search field. -->
<SpaceCompact vertical data-testid="search-compact">
  <InputSearch aria-label="compact search" addonBefore="www." enterButton status="error" />
  <Input aria-label="under the search" />
</SpaceCompact>
<SpaceCompact vertical data-testid="search-compact-plain">
  <InputSearch aria-label="plain compact search" addonBefore="www." enterButton />
  <Input aria-label="under the search" />
</SpaceCompact>

<!-- The same three lines as the hint of an empty field and as its text. -->
{#each ['small', 'medium', 'large'] as const as size (size)}
  <div class="narrow">
    <InputTextArea data-testid="hint-{size}" aria-label="Hint, {size}" autoSize {size} placeholder={HINT} />
    <InputTextArea data-testid="same-{size}" aria-label="Same text, {size}" autoSize {size} value={HINT} />
  </div>
{/each}

<div class="narrow"><InputTextArea data-testid="one-line" aria-label="One line" autoSize /></div>

<!-- Styles of the application that the measurement of the height has to leave alone. -->
<div class="narrow" style="--room: 20px">
  <InputTextArea data-testid="own-padding" aria-label="Own padding" autoSize styles={{ textarea: { padding: 'var(--room)' } }} />
  <InputTextArea data-testid="own-flex" aria-label="Own flex" autoSize showCount styles={{ textarea: { flex: '1 1 auto' } }} />
  <InputTextArea data-testid="own-height" aria-label="Own height" autoSize styles={{ textarea: { height: '100px' } }} />
</div>

<!-- The hint and the clear button of a field that is there already change. -->
<button type="button" data-testid="change-fields" onclick={() => (changed = !changed)}>Change the fields</button>
<div style="width: 200px">
  <InputTextArea data-testid="later-hint" aria-label="Later hint" autoSize placeholder={changed ? HINT : 'First line'} />
  <InputTextArea data-testid="later-hint-same" aria-label="Later hint, from the start" autoSize placeholder={HINT} />
  <InputTextArea data-testid="later-clear" aria-label="Later clear button" autoSize allowClear={changed} value={WRAPPED} />
  <InputTextArea data-testid="later-clear-same" aria-label="Later clear button, from the start" autoSize allowClear value={WRAPPED} />
</div>

<!-- Text areas whose text is higher than they are: the scrollbar takes its place at the end of the box. -->
<div class="narrow">
  <InputTextArea data-testid="scroll-outlined" aria-label="Scrolled" allowClear rows={3} value={LINES} />
  <InputTextArea data-testid="scroll-underlined" aria-label="Scrolled, underlined" allowClear variant="underlined" rows={3} value={LINES} />
  <InputTextArea data-testid="scroll-auto" aria-label="Scrolled past the limit" allowClear autoSize={{ maxRows: 3 }} value={LINES} />
  <InputTextArea data-testid="scroll-later" aria-label="Scrolled later" allowClear rows={3} value="text" />
  <!-- The box around the field scrolls, not the field. -->
  <div data-testid="scroll-around" style="height: 200px; overflow: auto">
    <InputTextArea data-testid="grown-inside" aria-label="Grown inside" autoSize showCount value={LINES} />
  </div>
  <div dir="rtl"><InputTextArea data-testid="scroll-rtl" aria-label="Scrolled, right to left" allowClear rows={3} value={LINES} /></div>
</div>

<!-- A label outside of a one-time code. -->
<label for="lab-labelled-code">Code from the message</label>
<InputOTP id="lab-labelled-code" length={4} value="12" />

<!-- Buttons at the end of a field, side by side and alone. -->
{#snippet unit()}kg{/snippet}
<div class="narrow" data-testid="buttons">
  {#each ['small', 'medium', 'large'] as const as size (size)}
    <InputPassword aria-label="password, {size}" allowClear {size} value="secret" />
    <InputSearch aria-label="search, {size}" allowClear {size} value="words" />
  {/each}
  <InputPassword aria-label="password alone" value="secret" />
  <Input aria-label="clear alone" allowClear value="words" />
  <InputTextArea aria-label="area clear" allowClear value="words" />
  <InputPassword aria-label="password after a text" allowClear suffix={unit} value="secret" />
  <InputSearch aria-label="search after a text" allowClear suffix={unit} value="words" />
  <div dir="rtl"><InputPassword aria-label="password, right to left" allowClear value="secret" /></div>
</div>

<!-- Underlined fields between addons, in every size and state. -->
<div class="narrow" data-testid="underlined-addons">
  <Input aria-label="underlined plain" variant="underlined" value="text" />
  {#each ['small', 'medium', 'large'] as const as size (size)}
    <Input aria-label="underlined {size}" variant="underlined" {size} addonBefore="https://" addonAfter=".com" value="text" />
  {/each}
  <Input aria-label="underlined error" variant="underlined" status="error" addonBefore="https://" addonAfter=".com" value="text" />
  <Input aria-label="underlined disabled" variant="underlined" disabled addonBefore="https://" addonAfter=".com" value="text" />
</div>

<!-- Last on the page, higher than the window: the page itself scrolls around it. -->
<div class="narrow"><InputTextArea data-testid="grown-on-page" aria-label="Grown on the page" autoSize value={[LINES, LINES, LINES].join('\n')} /></div>

<style>
  .narrow,
  .tight,
  .snug,
  .wide {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    width: 260px;
    margin: 12px;
  }

  .tight {
    width: 140px;
  }

  .snug {
    width: 190px;
  }

  .wide {
    width: 400px;
  }
</style>
