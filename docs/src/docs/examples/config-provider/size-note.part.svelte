<script lang="ts">
  // A component of the application that reads the settings in force where it stands.
  import { getConfig } from 'svelte-ant-design';

  const config = getConfig();
</script>

<p class="note" role="status">
  Size here: {config.componentSize ?? 'not set'}; direction: {config.direction ?? 'not set'}
</p>

<style>
  .note {
    margin: 0;
  }
</style>
