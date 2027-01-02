<script lang="ts">
  // Fields in every place that opens from an item, or that a component of the library draws for itself (specs/form.md, S4 to S6).
  // The item has the status `error`. Each field is found by its `data-testid`.
  import Drawer from '../../src/lib/Drawer/Drawer.svelte';
  import Dropdown from '../../src/lib/Dropdown/Dropdown.svelte';
  import Form from '../../src/lib/Form/Form.svelte';
  import FormItem from '../../src/lib/Form/FormItem.svelte';
  import Input from '../../src/lib/Input/Input.svelte';
  import Modal from '../../src/lib/Modal/Modal.svelte';
  import Pagination from '../../src/lib/Pagination/Pagination.svelte';
  import Popconfirm from '../../src/lib/Popconfirm/Popconfirm.svelte';
  import Popover from '../../src/lib/Popover/Popover.svelte';
  import Select from '../../src/lib/Select/Select.svelte';
  import Table from '../../src/lib/Table/Table.svelte';
  import Tooltip from '../../src/lib/Tooltip/Tooltip.svelte';
  import TypographyText from '../../src/lib/Typography/TypographyText.svelte';

  let { place }: { place: string } = $props();
</script>

{#snippet inner()}
  <Input data-testid="inner" />
{/snippet}

{#snippet trigger()}
  <Input data-testid="trigger" />
{/snippet}

<Form>
  <FormItem validateStatus="error">
    {#if place === 'item'}
      {@render inner()}
    {:else if place === 'Select'}
      <Select open aria-label="Pick" options={[{ value: 'a', label: 'A' }]} popupRender={inner} />
    {:else if place === 'Popover'}
      <Popover open content={inner} children={trigger} />
    {:else if place === 'Popconfirm'}
      <Popconfirm open title={inner} children={trigger} />
    {:else if place === 'Tooltip'}
      <Tooltip open title={inner} children={trigger} />
    {:else if place === 'Dropdown'}
      <Dropdown open menu={{ items: [{ key: 'a', label: 'A' }] }} popupRender={inner} children={trigger} />
    {:else if place === 'Modal'}
      <Modal open title="Window" children={inner} />
    {:else if place === 'Drawer'}
      <Drawer open title="Panel" children={inner} />
    {:else if place === 'Modal in place'}
      <Modal open container={false} title="Window" children={inner} />
    {:else if place === 'Drawer in place'}
      <Drawer open container={false} title="Panel" children={inner} />
    {:else if place === 'Pagination'}
      <Pagination total={200} showSizeChanger showQuickJumper />
    {:else if place === 'Typography'}
      <TypographyText editable editing content="Words" />
    {:else if place === 'Table'}
      <Table
        columns={[{ key: 'name', dataIndex: 'name', title: 'Name', filters: [{ text: 'A', value: 'a' }], filterSearch: true, filterDropdownProps: { open: true } }]}
        dataSource={[{ key: '1', name: 'a' }]}
      />
    {:else if place === 'Form'}
      <Form>{@render inner()}</Form>
    {:else if place === 'FormItem'}
      <FormItem>{@render inner()}</FormItem>
    {:else if place === 'FormItem with warning'}
      <FormItem validateStatus="warning">{@render inner()}</FormItem>
    {/if}
  </FormItem>
</Form>
