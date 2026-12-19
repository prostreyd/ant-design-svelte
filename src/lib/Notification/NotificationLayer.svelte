<script lang="ts">
  import { untrack } from 'svelte';
  import { configAttributes, configStyle } from '../internal/config/portal.js';
  import { OUTERMOST_READER, readConfig, setConfig } from '../internal/config/context.svelte.js';
  import { portal, resolveContainer } from '../internal/portal/portal.svelte.js';
  import NotificationPlace from './NotificationPlace.svelte';
  import { getSnapshot, refresh, subscribe } from './store.js';
  import { NOTIFICATION_PLACEMENTS } from './types.js';

  /**
   * Draws the open notifications: one fixed layer over the window, and in it one list for each place that has a notification.
   * It is used by `NotificationHost` and by the layer the library creates itself when no host is mounted. `hostId` is the id of
   * the host it belongs to, or `undefined` for that layer; the layer draws only while it is the one the store names as active.
   */
  let { hostId }: { hostId: number | undefined } = $props();

  // A host takes the settings of the providers above it; the layer the library makes on the body stands outside every
  // provider and takes those of the outermost one mounted (ConfigProvider, Q9). The content drawn inside reads the same.
  // svelte-ignore state_referenced_locally
  const config = hostId === undefined ? OUTERMOST_READER : readConfig();
  setConfig(config);
  const configAttrs = $derived(configAttributes(config.current));
  // The layer of no host resolves its settings again when the `notification` key of the outermost provider changes (Q9, C13).
  $effect(() => {
    if (hostId !== undefined) return;
    void config.current.components.notification;
    void config.current.locale;
    untrack(refresh);
  });

  let snap = $state.raw(getSnapshot());
  $effect(() => {
    // A change between the first render and now would otherwise be missed.
    snap = getSnapshot();
    return subscribe(() => {
      snap = getSnapshot();
    });
  });

  const active = $derived(snap.activeHost === hostId);
  const settings = $derived(snap.settings);
  const records = $derived(snap.records);

  // The places that have a notification, in the fixed order of the six. A closing notification still stands in its place. It is only
  // read while the layer is the active one.
  const places = $derived(
    NOTIFICATION_PLACEMENTS.map((placement) => ({
      placement,
      records: records.filter((record) => (record.placement ?? settings.placement) === placement)
    })).filter((place) => place.records.length > 0)
  );

  // The layer lives in the container (the body by default), not where the host sits in the tree: a parent with a transform or a
  // filter would otherwise be the box that `position: fixed` is measured against (`internal/portal`).
  const target = () => resolveContainer(settings.container ?? (config.current.container as typeof settings.container));
</script>

{#if active && places.length > 0}
  <div class="ads-notification-layer" data-ads-overlay-keep="" {...configAttrs} style={configStyle(config.current)} {@attach portal(target)}>
    {#each places as place (place.placement)}
      <NotificationPlace placement={place.placement} records={place.records} {settings} />
    {/each}
  </div>
{/if}

<style>
  /* The layer: fixed over the whole window, and transparent to the pointer except for the boxes themselves. */
  .ads-notification-layer {
    position: fixed;
    inset: 0;
    z-index: var(--ads-notification-z-index);
    pointer-events: none;
  }
</style>
