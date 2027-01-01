<script lang="ts">
  import { Checkbox } from 'svelte-ant-design';
</script>

<div class="stack">
  <!-- The text between the tags names the checkbox, and a click on it toggles the box. -->
  <Checkbox>Wi-Fi</Checkbox>

  <!-- aria-label for a checkbox that has no visible text. -->
  <div class="row">
    <Checkbox aria-label="Airplane mode" title="Airplane mode" />
    <span>No visible text, named by aria-label</span>
  </div>

  <!-- aria-labelledby points at any element that holds the name. -->
  <div class="row">
    <span id="bluetooth-name">Bluetooth</span>
    <Checkbox aria-labelledby="bluetooth-name" aria-describedby="bluetooth-hint" />
    <small id="bluetooth-hint">Needed for headphones</small>
  </div>

  <!-- An external label: the id of the checkbox goes to its input. -->
  <div class="row">
    <label for="sound">Sound</label>
    <Checkbox id="sound" checked />
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
  }
</style>
