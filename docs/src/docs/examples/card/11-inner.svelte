<script lang="ts">
  import { Card } from 'svelte-ant-design';
</script>

<div class="box">
  <Card title="Trip to Lisbon">
    <div class="list">
      <Card
        type="inner"
        title="Flight"
        extra="2 May"
      >
        Departure at 7:40, arrival at 10:15.
      </Card>
      <Card
        type="inner"
        title="Hotel"
        extra="2 to 6 May"
      >
        A room with a view of the river.
      </Card>
    </div>
  </Card>
</div>

<style>
  .box {
    width: 100%;
  }

  .list {
    display: grid;
    gap: 16px;
  }
</style>
