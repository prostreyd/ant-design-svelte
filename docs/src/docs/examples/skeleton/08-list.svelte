<script lang="ts">
  import { Skeleton, Switch } from 'svelte-ant-design';

  const people = [
    { name: 'Ada', role: 'Engineer', about: 'Writes programs and checks each step.' },
    { name: 'Grace', role: 'Admiral', about: 'Makes languages for computers.' },
    { name: 'Alan', role: 'Researcher', about: 'Asks what can be computed.' }
  ];

  let loading = $state(true);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">loading</span>
    <Switch bind:checked={loading} aria-label="Loading" />
  </div>
  <ul aria-busy={loading}>
    {#each people as person (person.name)}
      <li>
        <Skeleton {loading} active avatar paragraph={{ rows: 1 }}>
          <div class="person">
            <span class="picture" aria-hidden="true">{person.name[0]}</span>
            <div>
              <strong>{person.name}, {person.role}</strong>
              <p>{person.about}</p>
            </div>
          </div>
        </Skeleton>
      </li>
    {/each}
  </ul>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  /* The skeleton and the loaded item take the same room, so nothing moves. */
  li {
    box-sizing: border-box;
    min-height: 120px;
    padding-block: 16px;
    border-block-end: 1px solid var(--ads-color-border-secondary);
  }

  .person {
    display: flex;
    gap: 16px;
  }

  /* Stands for an avatar. */
  .picture {
    display: grid;
    flex: none;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--ads-color-border);
  }

  p {
    margin: 8px 0 0;
  }
</style>
