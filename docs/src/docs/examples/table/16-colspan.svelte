<script lang="ts">
  import { Table, type TableColumnsType } from 'svelte-ant-design';

  interface Phone {
    key: string;
    name: string;
    home: string;
    mobile: string;
  }

  const dataSource: Phone[] = [
    { key: '1', name: 'John Brown', home: '0571-22098909', mobile: '18889898989' },
    { key: '2', name: 'Jim Green', home: '0571-22098333', mobile: '18889898888' },
    { key: '3', name: 'Joe Black', home: '0575-22098909', mobile: '18900010002' }
  ];

  const columns: TableColumnsType<Phone> = [
    { title: 'Name', dataIndex: 'name', onCell: (_, index) => (index === 2 ? { colSpan: 3 } : {}) },
    { title: 'Phone', dataIndex: 'home', colSpan: 2, onCell: (_, index) => (index === 2 ? { colSpan: 0 } : index === 0 ? { rowSpan: 2 } : index === 1 ? { rowSpan: 0 } : {}) },
    { title: 'Mobile', dataIndex: 'mobile', colSpan: 0, onCell: (_, index) => (index === 2 ? { colSpan: 0 } : {}) }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">colSpan and rowSpan from onCell, a header over two columns</span>
    <Table aria-label="Phones" {dataSource} {columns} pagination={false} bordered />
  </div>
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
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
