<script lang="ts">
  import { Button, Input, Skeleton, SkeletonAvatar, SkeletonButton, SkeletonImage, SkeletonInput, SkeletonNode } from '$lib';

  // The lab of the Skeleton (specs/skeleton.md): fixed scenes the tests find by `data-testid`. A `pair` holds a shape and
  // the real control of the same size, each in a box of its own.
  const sizes = ['large', 'medium', 'small'] as const;
  let loading = $state(true);

  document.body.style.background = 'var(--ads-color-bg-container)';
  document.body.style.color = 'var(--ads-color-text)';
</script>

<main>
  <div class="wide">
    <Skeleton data-testid="basic" />
    <Skeleton data-testid="avatar" avatar paragraph={{ rows: 4 }} />
    <Skeleton data-testid="big" avatar={{ size: 64, shape: 'square' }} paragraph={false} round active />
    <div dir="rtl">
      <Skeleton data-testid="rtl" avatar active />
      <div dir="ltr">
        <Skeleton data-testid="ltr-in-rtl" active />
      </div>
    </div>
  </div>
  {#each sizes as size (size)}
    <div data-testid="shape-button-{size}"><SkeletonButton {size} /></div>
    <div data-testid="real-button-{size}"><Button {size}>OK</Button></div>
    <div data-testid="shape-circle-{size}"><SkeletonButton {size} shape="circle" /></div>
    <div data-testid="real-circle-{size}"><Button {size} shape="circle" aria-label="A">A</Button></div>
    <div data-testid="shape-input-{size}"><SkeletonInput {size} /></div>
    <div data-testid="real-input-{size}"><Input {size} aria-label="Name" /></div>
    <div data-testid="shape-avatar-{size}"><SkeletonAvatar {size} /></div>
  {/each}
  <div class="wide">
    <SkeletonButton data-testid="block" block />
    <SkeletonButton data-testid="block-square" block shape="square" />
    <SkeletonButton data-testid="round" shape="round" />
    <SkeletonInput data-testid="block-input" block />
    <SkeletonInput data-testid="own-width" style="width: 300px" />
    <SkeletonImage data-testid="image" />
    <SkeletonNode data-testid="node" style="width: 160px">
      <b>chart</b>
    </SkeletonNode>
  </div>
  <div class="narrow" data-testid="narrow">
    <Skeleton data-testid="narrow-skeleton" avatar />
    <SkeletonInput data-testid="narrow-input" size="large" />
    <SkeletonImage data-testid="narrow-image" />
  </div>
  <div class="crowd">
    <div class="flex" data-testid="flex-row">
      <SkeletonAvatar size="large" />
      <SkeletonButton shape="square" />
      <SkeletonButton />
      <SkeletonInput />
      <SkeletonImage />
      <SkeletonNode />
      <Skeleton />
    </div>
    <div class="flex" data-testid="flex-block">
      <SkeletonAvatar />
      <SkeletonInput block />
      <SkeletonButton />
    </div>
    <div class="flex low" data-testid="flex-column">
      <SkeletonAvatar size={64} />
      <SkeletonButton />
      <SkeletonButton block />
      <SkeletonInput />
    </div>
    <div data-testid="avatar-huge"><Skeleton avatar={{ size: 900 }} /></div>
    {#each sizes as size (size)}
      <p data-testid="words-shape-{size}">Text <SkeletonButton {size} /> goes on</p>
      <p data-testid="words-button-{size}">Text <Button {size}>OK</Button> goes on</p>
      <p data-testid="words-field-{size}">Text <SkeletonInput {size} /> goes on</p>
      <p data-testid="words-input-{size}">Text <span class="field"><Input {size} aria-label="Name" /></span> goes on</p>
    {/each}
    <div data-testid="low-shapes">
      <div class="scroll"><SkeletonButton style="height: 8px" /></div>
      <div class="scroll"><SkeletonButton block style="height: 8px" /></div>
      <div class="scroll"><SkeletonInput style="height: 8px" /></div>
      <div class="scroll"><SkeletonInput block style="height: 8px" /></div>
    </div>
    <SkeletonNode data-testid="node-long">A long text that takes many more lines than there is room for in a box of this size</SkeletonNode>
    <SkeletonNode data-testid="node-large"><span class="large"></span></SkeletonNode>
  </div>
  <button type="button" onclick={() => (loading = !loading)}>toggle</button>
  <Skeleton {loading} paragraph={false}>
    <p data-testid="content">Loaded</p>
  </Skeleton>
</main>

<style>
  main {
    display: grid;
    justify-items: start;
    gap: 16px;
    font-size: 14px;
    line-height: 1.5715;
  }

  .wide {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 16px;
    width: 600px;
  }

  .crowd {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  .crowd p {
    margin: 0;
  }

  .flex {
    display: flex;
    gap: 12px;
  }

  .low {
    flex-direction: column;
    height: 60px;
    margin-block-end: 200px;
  }

  .field {
    display: inline-block;
    width: 120px;
    vertical-align: top;
  }

  .scroll {
    display: flex;
    height: 8px;
    margin-block-end: 8px;
    overflow: auto;
  }

  .large {
    flex: none;
    width: 300px;
    height: 300px;
    background: currentColor;
  }

  .narrow {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    width: 80px;
  }
</style>
