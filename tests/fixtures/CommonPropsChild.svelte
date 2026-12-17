<script lang="ts">
  /** A component that is drawn inside another one, in that one, with the props of the test (tests/commonProps.test.ts). */
  import {
    Menu,
    MenuDivider,
    MenuItem,
    MenuItemGroup,
    MenuSubMenu,
    Select,
    SelectOptGroup,
    SelectOption,
    TabPane,
    Table,
    TableSummary,
    TableSummaryCell,
    TableSummaryRow,
    Tabs,
    Tree,
    TreeNode
  } from '../../src/lib/index';

  let { of, ...rest }: { of: string } & Record<string, unknown> = $props();
  const columns = [{ title: 'A', dataIndex: 'a' }];
  const dataSource = [{ key: 1, a: 1 }];
</script>

{#if of.startsWith('Menu')}
  <Menu>
    {#if of === 'MenuItem'}
      <MenuItem key="a" {...rest}>A</MenuItem>
    {:else if of === 'MenuSubMenu'}
      <MenuSubMenu key="sub" label="Sub" {...rest}><MenuItem key="a">A</MenuItem></MenuSubMenu>
    {:else}
      <MenuItemGroup label="Group" {...rest}><MenuItem key="a">A</MenuItem></MenuItemGroup>
      <MenuDivider />
    {/if}
  </Menu>
{:else if of.startsWith('Select')}
  <Select open aria-label="Letter">
    {#if of === 'SelectOption'}
      <SelectOption value="a" {...rest}>A</SelectOption>
    {:else}
      <SelectOptGroup label="Group" {...rest}><SelectOption value="a">A</SelectOption></SelectOptGroup>
    {/if}
  </Select>
{:else if of === 'TabPane'}
  <Tabs><TabPane key="a" label="A" {...rest}>One</TabPane></Tabs>
{:else if of === 'TreeNode'}
  <Tree><TreeNode key="a" title="A" {...rest} /></Tree>
{:else}
  <Table {columns} {dataSource}>
    {#snippet summary()}
      <TableSummary>
        {#if of === 'TableSummaryRow'}
          <TableSummaryRow {...rest}><TableSummaryCell index={0}>Sum</TableSummaryCell></TableSummaryRow>
        {:else}
          <TableSummaryRow><TableSummaryCell index={0} {...rest}>Sum</TableSummaryCell></TableSummaryRow>
        {/if}
      </TableSummary>
    {/snippet}
  </Table>
{/if}
