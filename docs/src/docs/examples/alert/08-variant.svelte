<script lang="ts">
  import { Alert } from 'svelte-ant-design';
</script>

<div class="stack">
  <Alert variant="outlined" showIcon title="Outlined: the default, with a border" />
  <Alert variant="filled" showIcon title="Filled: the background alone" />
  <Alert
    type="success"
    variant="filled"
    showIcon
    title="Your profile is complete"
    description="Employers can find you in the search now."
  />
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }
</style>
