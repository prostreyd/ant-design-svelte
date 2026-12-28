<script lang="ts">
  import { Space, TypographyText } from 'svelte-ant-design';
  import { ClockCircleTwoTone } from 'svelte-ant-design/icons';

  let { seconds }: { seconds: number } = $props();
  const pad = (n: number) => String(n).padStart(2, '0');
</script>

<Space align="center" size="medium">
  <ClockCircleTwoTone twoToneColor="#ff875d" style="font-size: 42px" />
  <TypographyText strong style="font-size: 32px; font-variant-numeric: tabular-nums">
    {pad(Math.floor(seconds / 60))}:{pad(seconds % 60)}
  </TypographyText>
</Space>
