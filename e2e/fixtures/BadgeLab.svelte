<script lang="ts">
  import { Badge, BadgeRibbon } from '$lib';

  // The lab of the Badge (specs/badge.md): fixed scenes the tests find by `data-testid`. `change` is the one whose number
  // changes; `after` is its neighbor and must not move.
  let count = $state(5);

  document.body.style.background = 'var(--ads-color-bg-container)';
  document.body.style.color = 'var(--ads-color-text)';
</script>

{#snippet box()}<span class="box"></span>{/snippet}
{#snippet icon()}<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor" /></svg>{/snippet}

<main>
  <div class="row">
    <Badge data-testid="five" count={5}>{@render box()}</Badge>
    <Badge data-testid="wide" count={25}>{@render box()}</Badge>
    <Badge data-testid="over" count={100}>{@render box()}</Badge>
    <Badge data-testid="small" count={5} size="small">{@render box()}</Badge>
    <Badge data-testid="dot" dot>{@render box()}</Badge>
    <Badge data-testid="icon" count={icon}>{@render box()}</Badge>
    <Badge data-testid="offset" count={5} offset={[10, 10]}>{@render box()}</Badge>
    <Badge data-testid="offset-percent" count={5} offset={['-50%', '50%']}>{@render box()}</Badge>
  </div>
  <div class="row" dir="rtl">
    <Badge data-testid="rtl" count={25} offset={[10, 0]}>{@render box()}</Badge>
    <Badge data-testid="rtl-over" count={120}>{@render box()}</Badge>
    <Badge data-testid="rtl-word" count="جديد">{@render box()}</Badge>
    <BadgeRibbon data-testid="rtl-ribbon" text="New"><div class="card">Card</div></BadgeRibbon>
  </div>
  <div class="row">
    <Badge data-testid="change" {count}>{@render box()}</Badge>
    <span data-testid="after">after</span>
    <button type="button" onclick={() => (count += 1)}>plus</button>
    <button type="button" onclick={() => (count -= 1)}>minus</button>
    <button type="button" onclick={() => (count = 0)}>zero</button>
  </div>
  <p data-testid="line">Text <Badge data-testid="alone" count={25} /> and <Badge data-testid="status" status="processing" text="Processing" /> in a line</p>
  <p data-testid="words">Text <Badge data-testid="word" count={5}>badge</Badge> goes on</p>
  <p data-testid="plain-line">Text and in a line</p>
  <div class="row">
    <Badge data-testid="yellow" count={5} color="yellow" />
    <Badge data-testid="red" count={5} color="red" />
    <Badge data-testid="css-light" count={5} color="hsl(53, 96%, 53%)" />
    <Badge data-testid="css-mid" count={5} color="#f5222d" />
    <Badge data-testid="css-dark" count={5} color="#000" />
    <Badge data-testid="own" count={5} color="#000" styles={{ indicator: { color: 'rgb(250, 219, 20)' } }} />
  </div>
  <a href="#badge" data-testid="link"><Badge count={5} title="5 unread">Inbox</Badge></a>
  <a href="#badge" data-testid="link-number"><Badge count={11}>Inbox</Badge></a>
  <div class="narrow" data-testid="narrow">
    <BadgeRibbon data-testid="ribbon" text="New"><div class="card">Card</div></BadgeRibbon>
    <BadgeRibbon data-testid="ribbon-start" text="New" placement="start"><div class="card">Card</div></BadgeRibbon>
    <BadgeRibbon data-testid="ribbon-long" text="A very long text that does not fit on the card at all"><div class="card">Card</div></BadgeRibbon>
    <Badge data-testid="status-long" status="error" text="A long text of a status that takes several lines in a narrow box" />
  </div>
</main>

<style>
  main {
    display: grid;
    justify-items: start;
    gap: 20px;
    padding: 30px;
    font-family: var(--ads-font-family);
    font-size: 14px;
    line-height: 22px;
  }

  p {
    margin: 0;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 40px;
  }

  .box {
    display: inline-block;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: rgba(128, 128, 128, 0.3);
    vertical-align: top;
  }

  .narrow {
    display: grid;
    gap: 12px;
    width: 160px;
  }

  .card {
    width: 100%;
    min-width: 100px;
    height: 60px;
    box-sizing: border-box;
    border: 1px solid var(--ads-color-border);
  }
</style>
