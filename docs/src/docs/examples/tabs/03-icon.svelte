<script lang="ts">
  import { TabPane, Tabs } from 'svelte-ant-design';
  import { BarChartOutlined, TableOutlined } from 'svelte-ant-design/icons';
</script>

<Tabs aria-label="Report">
  <TabPane key="chart" label="Chart">
    {#snippet icon()}
      <BarChartOutlined />
    {/snippet}
    The chart of the report.
  </TabPane>
  <TabPane key="table" label="Table">
    {#snippet icon()}
      <TableOutlined />
    {/snippet}
    The numbers of the report.
  </TabPane>
</Tabs>
