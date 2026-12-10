<script lang="ts">
  import { Table, type TableColumnsType } from 'svelte-ant-design';

  interface Score {
    key: string;
    name: string;
    chinese: number;
    math: number;
    english: number;
  }

  const dataSource: Score[] = [
    { key: '1', name: 'John Brown', chinese: 98, math: 60, english: 70 },
    { key: '2', name: 'Jim Green', chinese: 98, math: 66, english: 89 },
    { key: '3', name: 'Joe Black', chinese: 98, math: 90, english: 70 },
    { key: '4', name: 'Jim Red', chinese: 88, math: 99, english: 89 }
  ];

  const columns: TableColumnsType<Score> = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Chinese', dataIndex: 'chinese', sorter: { compare: (a, b) => a.chinese - b.chinese, multiple: 3 } },
    { title: 'Math', dataIndex: 'math', sorter: { compare: (a, b) => a.math - b.math, multiple: 2 } },
    { title: 'English', dataIndex: 'english', sorter: { compare: (a, b) => a.english - b.english, multiple: 1 } }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">sorter with multiple: a larger number is compared first</span>
    <Table aria-label="Scores" {dataSource} {columns} pagination={false} />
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
