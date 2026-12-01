<script lang="ts">
  import { Button, Input, InputSearch, InputTextArea, Select, SelectOption, Space, SpaceAddon, SpaceCompact, SpaceItem, Tooltip } from '$lib';

  const options = ['One', 'Two'];
</script>

<main class="lab">
  <section data-testid="gaps">
    {#each ['small', 'medium', 'large'] as const as size (size)}
      <div><Space {size} data-testid="gap-{size}"><Button>First</Button><Button>Second</Button></Space></div>
    {/each}
    <div><Space size={0} data-testid="gap-zero"><Button>First</Button><Button>Second</Button></Space></div>
    <div style="width: 200px">
      <Space size={[12, 20]} wrap data-testid="gap-pair"><Button>First button</Button><Button>Second button</Button><Button>Third</Button></Space>
    </div>
  </section>

  <section data-testid="alignment">
    <Space data-testid="centered"><span>Text</span><Button size="large">Large</Button></Space>
    <Space align="start" data-testid="top"><span>Text</span><Button size="large">Large</Button></Space>
    <div style="width: 300px">
      <Space vertical data-testid="column" style="width: 100%">
        <Button>Own width</Button>
        <SpaceItem><div class="stripe">Fills the width</div></SpaceItem>
      </Space>
    </div>
  </section>

  <section>
    <Space separator="|" data-testid="separated">
      <SpaceItem><a href="#space">One</a></SpaceItem>
      <SpaceItem><a href="#space">Two</a></SpaceItem>
      <SpaceItem><a href="#space">Three</a></SpaceItem>
    </Space>
  </section>

  <section data-testid="compacts">
    <div style="width: 360px">
      <SpaceCompact block data-testid="block">
        <Input aria-label="Block text" />
        <Button type="primary">Send it</Button>
      </SpaceCompact>
    </div>
    <div>
      <SpaceCompact data-testid="mixed">
        <SpaceAddon>https://</SpaceAddon>
        <Input aria-label="Site" style="width: 120px" allowClear />
        <Select aria-label="Zone" {options} value="One" style="width: 90px" />
        <InputSearch aria-label="Find" enterButton="Go" style="width: 170px" />
        <Button>Last</Button>
      </SpaceCompact>
    </div>
    <div>
      <SpaceCompact data-testid="solid">
        <Button type="primary">Solid one</Button>
        <Button type="primary">Solid two</Button>
        <Button type="primary" danger>Solid three</Button>
        <Button>Plain</Button>
        <Button type="primary" disabled>Disabled</Button>
      </SpaceCompact>
    </div>
    <div>
      <SpaceCompact vertical data-testid="stack">
        <Button type="primary">Top</Button>
        <Button type="primary">Middle of the stack</Button>
        <Button>Bottom</Button>
      </SpaceCompact>
    </div>
    <div><SpaceCompact data-testid="single"><Button>Alone</Button></SpaceCompact></div>
    <div>
      <SpaceCompact data-testid="nested">
        <SpaceCompact><Button>A</Button><Button>B</Button></SpaceCompact>
        <SpaceCompact><Button>C</Button><Button>D</Button></SpaceCompact>
      </SpaceCompact>
    </div>
    <div>
      <SpaceCompact data-testid="wrapped">
        <Tooltip title="A tip"><Button>Tipped</Button></Tooltip>
        <Button shape="round">Round</Button>
        <Tooltip title="Another tip"><Button>Tipped too</Button></Tooltip>
      </SpaceCompact>
    </div>
    <div>
      <SpaceCompact data-testid="status">
        <Input aria-label="Wrong" status="error" style="width: 120px" />
        <Button>Beside</Button>
        <Input aria-label="Plain text" style="width: 120px" />
        <InputTextArea aria-label="Notes" rows={1} style="width: 120px" />
      </SpaceCompact>
    </div>
    <div>
      <SpaceCompact data-testid="markup">
        <Select aria-label="Markup one" value="a" style="width: 110px"><SelectOption value="a">Option A</SelectOption></Select>
        <Select aria-label="Markup two" value="b" style="width: 110px">
          <SelectOption value="b">Option B</SelectOption>
          {#snippet popupRender(list)}
            {@render list()}
            <Button>In the list</Button>
          {/snippet}
        </Select>
      </SpaceCompact>
    </div>
    {#each ['large', 'small'] as const as size (size)}
      <div>
        <SpaceCompact {size} data-testid="size-{size}">
          <SpaceAddon>{size}</SpaceAddon>
          <Input aria-label="{size} text" style="width: 120px" />
          <Select aria-label="{size} choice" {options} value="One" style="width: 90px" />
          <Button>Go</Button>
        </SpaceCompact>
      </div>
    {/each}
  </section>
</main>

<style>
  .lab {
    padding: 16px;
    display: grid;
    gap: 24px;
    font-family: var(--ads-font-family);
  }

  .lab section {
    display: grid;
    gap: 12px;
    justify-items: start;
  }

  .stripe {
    background: var(--ads-color-fill-secondary, #eee);
  }
</style>
