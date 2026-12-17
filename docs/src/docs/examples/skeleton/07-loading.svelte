<script lang="ts">
  import { Button, Skeleton } from 'svelte-ant-design';

  let loading = $state(false);

  function reload() {
    loading = true;
    setTimeout(() => (loading = false), 2000);
  }
</script>

<div class="stack">
  <!-- aria-busy tells a screen reader that this region is not ready; the skeleton itself says nothing. -->
  <section aria-label="Article" aria-busy={loading}>
    <Skeleton {loading} active>
      <h4>A design language</h4>
      <p>
        Principles, patterns and ready parts help people to make interfaces that look the same everywhere.
      </p>
    </Skeleton>
  </section>
  <div>
    <!-- `loading` and not `disabled`: a disabled button loses the focus of the keyboard. -->
    <Button onclick={reload} {loading}>Load again</Button>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  /* The skeleton and the text take the same room, so the button does not move. */
  section {
    min-height: 120px;
  }

  h4 {
    margin: 0 0 16px;
    font-size: 16px;
  }

  p {
    margin: 0;
  }
</style>
