<script lang="ts">
  import { Button, Card, Col, Row } from 'svelte-ant-design';

  const plans = [
    { name: 'Start', text: 'One project and a gigabyte of files.' },
    { name: 'Team', text: 'Ten projects, shared calendars, a hundred gigabytes of files and help by mail within a day.' },
    { name: 'Company', text: 'Any number of projects and your own domain.' }
  ];
</script>

{#snippet choose()}
  <Button type="link" block>Choose</Button>
{/snippet}

<div class="box">
  <Row gutter={[16, 16]} align="stretch">
    {#each plans as plan (plan.name)}
      <Col xs={24} md={8}>
        <Card
          title={plan.name}
          actions={[choose]}
          style="height: 100%"
        >
          {plan.text}
        </Card>
      </Col>
    {/each}
  </Row>
</div>

<style>
  .box {
    width: 100%;
  }
</style>
