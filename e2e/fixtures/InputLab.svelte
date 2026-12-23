<script lang="ts">
  /* Input fields with less room than their parts ask for, with a status, and in a right-to-left page (`/#input`). */
  import { Input, InputOTP, InputPassword, InputSearch, InputTextArea } from '$lib';

  const LONG = 'A very long text that does not fit in the field of any phone and goes on and on';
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

<style>
  .narrow,
  .tight {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    width: 260px;
    margin: 12px;
  }

  .tight {
    width: 140px;
  }
</style>
