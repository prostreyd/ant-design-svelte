<script lang="ts">
  import { Tabs } from 'svelte-ant-design';

  const items = Array.from({ length: 24 }, (_, index) => ({
    key: String(index + 1),
    label: `Chapter ${index + 1}`,
    children: `Text of chapter ${index + 1}.`
  }));
</script>

<Tabs {items} activeKey="9" aria-label="Chapters" />
