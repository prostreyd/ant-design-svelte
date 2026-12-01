<script lang="ts">
  // The controls inside a compact block and what they open (tests/SpaceCompact.test.ts, tests/SpaceServer.test.ts).
  import {
    Button,
    Input,
    InputOTP,
    InputPassword,
    InputSearch,
    InputTextArea,
    Modal,
    Select,
    SpaceAddon,
    SpaceCompact,
    Tooltip
  } from '../../src/lib';
  import type { SpaceCompactProps } from '../../src/lib';

  let { opened = false, ...compact }: SpaceCompactProps & { opened?: boolean } = $props();
</script>

{#snippet suffix()}<Button>Beside the text</Button>{/snippet}
{#snippet title()}<Button>In the tip</Button>{/snippet}

<SpaceCompact data-testid="block" {...compact}>
  <SpaceAddon data-testid="addon"><Button>In the cell</Button></SpaceAddon>
  <Button data-testid="plain">Plain</Button>
  <Button data-testid="own" size="small">Own size</Button>
  <Input aria-label="Text" {suffix} />
  <InputPassword aria-label="Password" />
  <InputSearch aria-label="Search" enterButton="Go" />
  <InputTextArea aria-label="Area" />
  <Select aria-label="Choice" options={['a', 'b']} value="a" open={opened}>
    {#snippet popupRender(list)}
      {@render list()}
      <Button>In the list</Button>
    {/snippet}
  </Select>
  <Tooltip {title} open={opened}><Button data-testid="wrapped">Wrapped</Button></Tooltip>
  <InputOTP length={2} aria-label="Code" />
  <SpaceCompact vertical size="large" data-testid="nested">
    <Button data-testid="inside">Nested</Button>
  </SpaceCompact>
  <Modal open={opened} title="Dialog" oncancel={() => {}}><Input aria-label="In the dialog" /></Modal>
</SpaceCompact>
<Button data-testid="outside">Outside</Button>
