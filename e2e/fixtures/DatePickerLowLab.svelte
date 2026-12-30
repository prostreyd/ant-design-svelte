<script lang="ts">
  /*
   * Date and time fields in a modal and a drawer of a low screen, which no scroll of the page can help, and in a box of its own
   * that scrolls under a panel that is open (`/#date-picker-low`).
   */
  import { Button, DatePicker, DateRangePicker, Drawer, Modal, TimePicker } from '$lib';

  let modal = $state(false);
  let drawer = $state(false);
  let box = $state(false);
  const day = new Date(2026, 5, 15, 9, 30);
  const presets = [
    { label: 'Today', value: day },
    { label: 'The end of the financial year of the company', value: new Date(2026, 11, 31) }
  ];
</script>

<Button onclick={() => (modal = true)}>Open the modal</Button>
<Button onclick={() => (drawer = true)}>Open the drawer</Button>
<Button onclick={() => (box = true)}>Open the box</Button>
<DatePicker data-testid="page" aria-label="page" value={day} showTime {presets} />

<Modal bind:open={modal} title="Booking" centered>
  <div class="fields">
    <DatePicker data-testid="modal-date" aria-label="modal date" value={day} />
    <DatePicker data-testid="modal-time" aria-label="modal with a time" value={day} showTime />
    <DateRangePicker data-testid="modal-range" inputLabels={['modal range', 'modal range end']} value={[day, new Date(2026, 5, 20)]} />
    <TimePicker data-testid="modal-clock" aria-label="modal clock" value={day} />
  </div>
</Modal>

<Drawer bind:open={drawer} title="Booking" size={300}>
  <div class="fields">
    <DatePicker data-testid="drawer-time" aria-label="drawer with a time" value={day} showTime />
  </div>
</Drawer>

{#if box}
  <div class="box" data-testid="box">
    <div class="far"><DatePicker aria-label="boxed with a time" value={day} showTime /></div>
  </div>
{/if}

<style>
  .box {
    position: fixed;
    inset: 0;
    overflow: auto;
    background: var(--ads-color-bg-container);
  }

  .far {
    padding-block: 900px;
  }

  .fields {
    display: grid;
    gap: 8px;
  }
</style>
