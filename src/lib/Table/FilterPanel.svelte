<script lang="ts" generics="T">
  /**
   * The filter of a column (specs/table.md, T9, T19, T21, A3): a button in the header that opens a panel with the values (a
   * menu, or a tree), a search field, Reset and OK, or the app's own panel. What the user chooses is a draft: OK applies it,
   * closing applies it too unless `filterOnClose: false`.
   */
  import type { Snippet } from 'svelte';
  import Button from '../Button/Button.svelte';
  import Dropdown from '../Dropdown/Dropdown.svelte';
  import Empty from '../Empty/Empty.svelte';
  import FilterFilled from '../Icon/icons/FilterFilled.svelte';
  import SearchOutlined from '../Icon/icons/SearchOutlined.svelte';
  import Input from '../Input/Input.svelte';
  import CheckboxBox from '../internal/checkbox-box/CheckboxBox.svelte';
  import RadioBox from '../internal/radio-box/RadioBox.svelte';
  import Menu from '../Menu/Menu.svelte';
  import MenuItem from '../Menu/MenuItem.svelte';
  import MenuSubMenu from '../Menu/MenuSubMenu.svelte';
  import Tree from '../Tree/Tree.svelte';
  import Checkbox from '../Checkbox/Checkbox.svelte';
  import { classList } from '../internal/semantic.js';
  import { completeChecked, orderedKeys, toggleChecked } from '../internal/tree-core/check.js';
  import { buildModel, type TreeSource } from '../internal/tree-core/model.js';
  import type { TreeDataNode, TreeKey } from '../Tree/types.js';
  import type {
    TableColumnFilterItem,
    TableColumnType,
    TableFilterDropdownProps,
    TableFilterKey,
    TableLocale
  } from './types.js';

  let {
    column,
    label,
    applied,
    locale,
    container = undefined,
    onapply
  }: {
    column: TableColumnType<T>;
    /** The text of the column's title, for the name of the button. */
    label: string;
    /** The values applied now; `null`: none. */
    applied: readonly TableFilterKey[] | null;
    locale: TableLocale;
    container?: HTMLElement | ((anchor: HTMLElement | null) => HTMLElement);
    onapply: (values: TableFilterKey[] | null) => void;
  } = $props();

  const multiple = $derived(column.filterMultiple !== false);
  const custom = $derived(column.filterDropdown);
  const asTree = $derived(!custom && column.filterMode === 'tree');
  const dropdownProps = $derived(column.filterDropdownProps ?? {});

  // ---- The values and their keys -------------------------------------------------------------------------------

  interface Entry {
    key: string;
    item: TableColumnFilterItem;
    children: Entry[] | undefined;
  }

  const entries = $derived.by(() => {
    const walk = (items: readonly TableColumnFilterItem[], prefix: string): Entry[] =>
      items.map((item, index) => {
        const key = prefix ? `${prefix}-${index}` : `f${index}`;
        return { key, item, children: item.children?.length ? walk(item.children, key) : undefined };
      });
    // Read only by the built-in panel, which a column without `filters` does not have (its panel is `filterDropdown`).
    return walk(column.filters!, '');
  });

  const byKey = $derived.by(() => {
    // eslint-disable-next-line svelte/prefer-svelte-reactivity -- lives for this one computation
    const map = new Map<string, Entry>();
    const walk = (list: readonly Entry[]) => {
      for (const entry of list) {
        map.set(entry.key, entry);
        if (entry.children) walk(entry.children);
      }
    };
    walk(entries);
    return map;
  });

  const keysOf = (values: readonly TableFilterKey[]): string[] =>
    [...byKey.values()].filter((entry) => values.some((value) => Object.is(value, entry.item.value))).map((entry) => entry.key);

  const valuesOf = (keys: readonly string[]): TableFilterKey[] => {
    const values: TableFilterKey[] = [];
    for (const key of keys) {
      // The keys come from the menu or the tree, which hold only keys of entries.
      const entry = byKey.get(key)!;
      if (!values.some((value) => Object.is(value, entry.item.value))) values.push(entry.item.value);
    }
    return values;
  };

  // ---- Open state and the draft ---------------------------------------------------------------------------------

  let ownOpen = $state(false);
  const open = $derived(dropdownProps.open ?? ownOpen);
  /** The values chosen in the panel, not applied yet. */
  let draft: TableFilterKey[] = $state([]);
  let search = $state('');

  /** The user chose something that is not applied yet: a value the app gives meanwhile does not replace it. */
  let touched = false;
  let wasOpen = false;
  // Every opening starts from what is applied now (React #58657), also when the app opens the panel; and until the user
  // chooses, the panel follows what is applied, or closing it would put the old values back.
  $effect.pre(() => {
    const now = applied ?? [];
    const opened = open && !wasOpen;
    wasOpen = open;
    if (!open || (touched && !opened)) return;
    draft = [...now];
    touched = false;
    if (opened) search = '';
  });

  function setDraft(values: readonly TableFilterKey[]): void {
    draft = [...values];
    touched = true;
  }

  const isFiltered = $derived(Boolean(column.filtered) || (applied !== null && applied.length > 0));

  const sameValues = (a: readonly TableFilterKey[], b: readonly TableFilterKey[]) =>
    a.length === b.length && a.every((value) => b.some((other) => Object.is(value, other)));

  function apply(values: readonly TableFilterKey[]): void {
    const next = values.length > 0 ? [...values] : null;
    const now = applied ?? [];
    if (sameValues(now, values)) return;
    onapply(next);
  }

  function setOpen(next: boolean): void {
    if (next === open) return;
    ownOpen = next;
    dropdownProps.onopenchange?.(next, { source: 'trigger' });
  }

  /**
   * A key is being pressed inside the panel. Closing then waits for the end of the press: the panel gives the focus back to
   * the funnel, and Chromium and WebKit send the rest of an Enter to the element that has the focus, which would open the
   * panel again (an app's panel that confirms on Enter, found 2026-12-09).
   */
  let pressing = false;

  function pressStarted(): void {
    pressing = true;
    setTimeout(() => (pressing = false));
  }

  /** Closes from inside the panel: OK, `confirm`, `clearFilters`, `close`. */
  function closeFromPanel(): void {
    if (pressing) setTimeout(() => setOpen(false));
    else setOpen(false);
  }

  /** Closing without OK applies the draft, unless the column says not to. */
  function closeKeeping(): void {
    if (column.filterOnClose !== false) {
      apply(draft);
      touched = false;
    }
    setOpen(false);
  }

  function confirm(options: { closeDropdown?: boolean } = {}): void {
    apply(draft);
    touched = false;
    if (options.closeDropdown !== false) closeFromPanel();
  }

  const resetValues = $derived(
    column.filterResetToDefaultFilteredValue ? [...(column.defaultFilteredValue ?? [])] : ([] as TableFilterKey[])
  );

  function reset(): void {
    setDraft(resetValues);
    search = '';
  }

  // ---- Search ---------------------------------------------------------------------------------------------------

  const searchable = $derived(Boolean(column.filterSearch));

  function matches(item: TableColumnFilterItem): boolean {
    if (!search) return true;
    if (typeof column.filterSearch === 'function') return column.filterSearch(search, item);
    const text = typeof item.text === 'string' ? item.text : String(item.value);
    return text.toLowerCase().includes(search.trim().toLowerCase());
  }

  /** The entries the search keeps: a branch stays when something under it matches. */
  const shown = $derived.by(() => {
    const walk = (list: readonly Entry[]): Entry[] => {
      const kept: Entry[] = [];
      for (const entry of list) {
        const children = entry.children ? walk(entry.children) : undefined;
        if (matches(entry.item) || (children && children.length > 0)) {
          kept.push({ ...entry, children: entry.children ? (matches(entry.item) ? entry.children : children) : undefined });
        }
      }
      return kept;
    };
    return walk(entries);
  });

  // ---- The menu -------------------------------------------------------------------------------------------------

  const draftKeys = $derived(keysOf(draft));

  function choose(key: string, on: boolean): void {
    const value = byKey.get(key)!.item.value;
    // A menu of one value never deselects: a choice replaces the other.
    if (!multiple) {
      setDraft([value]);
      return;
    }
    const others = draft.filter((each) => !Object.is(each, value));
    setDraft(on ? [...others, value] : others);
  }

  // ---- The tree -------------------------------------------------------------------------------------------------

  const treeData = $derived.by(() => {
    const walk = (list: readonly Entry[]): TreeDataNode[] =>
      list.map((entry) => ({
        key: entry.key,
        title: entry.item.text as string,
        children: entry.children ? walk(entry.children) : undefined
      }));
    return walk(shown);
  });

  // The checks are counted on all the values, not on those the search shows: a parent is checked only when everything under
  // it is, also what the search hides (T19, T21).
  const model = $derived.by(() => {
    const walk = (list: readonly Entry[]): TreeSource[] =>
      list.map((entry) => ({ key: entry.key, children: entry.children && walk(entry.children) }));
    return buildModel(walk(entries));
  });
  const checkState = $derived(completeChecked(model, draftKeys));

  /** The ends of the branches in sight: what a press on a parent, or on "Select all items", is about. */
  const endsOf = (list: readonly Entry[]): string[] =>
    list.flatMap((entry) => (entry.children ? endsOf(entry.children) : [entry.key]));
  const shownEnds = $derived(endsOf(shown));
  const allChecked = $derived(shownEnds.every((key) => checkState.checked.has(key)));
  const someChecked = $derived(!allChecked && shownEnds.some((key) => checkState.checked.has(key)));

  function check(keys: readonly string[], on: boolean): void {
    let next: Set<TreeKey> = checkState.checked;
    for (const key of keys) next = toggleChecked(next, model.byKey.get(key)!, on);
    setDraft(valuesOf(orderedKeys(model, completeChecked(model, next).checked, []).map(String)));
  }

  /** A press on a node: all that is shown under it, or nothing of it when all of that is checked already. */
  function checkNode(key: string): void {
    const inBranch = (each: string) => each === key || each.startsWith(`${key}-`);
    const ends = shownEnds.filter(inBranch);
    check(ends, !ends.every((end) => checkState.checked.has(end)));
  }

  // ---- The app's panel ------------------------------------------------------------------------------------------

  const customProps: TableFilterDropdownProps<T> = {
    get selectedKeys() {
      return draft;
    },
    setSelectedKeys: (keys) => setDraft(keys),
    confirm: (options) => confirm(options),
    clearFilters: (options = {}) => {
      setDraft([]);
      if (options.confirm !== false) confirm({ closeDropdown: false });
      if (options.closeDropdown !== false) closeFromPanel();
    },
    close: () => closeFromPanel(),
    get filters() {
      return column.filters;
    },
    get open() {
      return open;
    },
    get column() {
      return column;
    }
  };

  const resetDisabled = $derived(sameValues(draft, resetValues));
</script>

{#snippet itemLabel(entry: Entry, checked: boolean)}
  <span class="ads-table-filter-item">
    <span class={multiple ? 'ads-table-filter-box' : 'ads-table-filter-radio'}>
      {#if multiple}<CheckboxBox {checked} />{:else}<RadioBox {checked} />{/if}
    </span>
    {#if typeof entry.item.text === 'string'}
      <span class="ads-table-filter-text" title={entry.item.text}>{entry.item.text}</span>
    {:else}
      {@render entry.item.text()}
    {/if}
  </span>
{/snippet}

{#snippet menuEntries(list: readonly Entry[])}
  {#each list as entry (entry.key)}
    {#if entry.children}
      <MenuSubMenu key={entry.key} label={typeof entry.item.text === 'string' ? entry.item.text : String(entry.item.value)}>
        {@render menuEntries(entry.children)}
      </MenuSubMenu>
    {:else}
      <MenuItem key={entry.key}>{@render itemLabel(entry, draftKeys.includes(entry.key))}</MenuItem>
    {/if}
  {/each}
{/snippet}

{#snippet panel()}
  <div class="ads-table-filter-dropdown" role="presentation" onkeydowncapture={pressStarted}>
    {#if custom}
      {@render custom(customProps)}
    {:else}
      {#if searchable}
        <div class="ads-table-filter-search">
          <Input
            size="small"
            bind:value={search}
            placeholder={locale.filterSearchPlaceholder}
            aria-label={locale.filterSearchPlaceholder}
            allowClear
          >
            {#snippet prefix()}<SearchOutlined />{/snippet}
          </Input>
        </div>
      {/if}
      {#if shown.length === 0}
        <div class="ads-table-filter-empty">
          <Empty image="simple" description={locale.filterEmptyText} />
        </div>
      {:else if asTree}
        <div class="ads-table-filter-tree">
          {#if multiple}
            <div class="ads-table-filter-check-all">
              <Checkbox checked={allChecked} indeterminate={someChecked} onchange={(on) => check(shownEnds, on)}>
                {locale.filterCheckAll}
              </Checkbox>
            </div>
          {/if}
          <Tree
            {treeData}
            blockNode
            defaultExpandAll
            aria-label={label}
            checkable={multiple}
            selectable={!multiple}
            checkStrictly
            checkedKeys={{ checked: [...checkState.checked], halfChecked: [...checkState.half] }}
            selectedKeys={multiple ? undefined : draftKeys}
            oncheck={(_, info) => checkNode(String(info.node.key))}
            onselect={(keys: TreeKey[]) => setDraft(valuesOf(keys.map(String)))}
          />
        </div>
      {:else}
        <Menu
          class="ads-table-filter-menu"
          aria-label={label}
          selectable
          {multiple}
          selectedKeys={draftKeys}
          onselect={({ key }) => choose(key, true)}
          ondeselect={({ key }) => choose(key, false)}
        >
          {@render menuEntries(shown)}
        </Menu>
      {/if}
      <div class="ads-table-filter-buttons">
        <Button type="link" size="small" disabled={resetDisabled} onclick={reset}>{locale.filterReset}</Button>
        <Button type="primary" size="small" onclick={() => confirm()}>{locale.filterConfirm}</Button>
      </div>
    {/if}
  </div>
{/snippet}

<Dropdown
  placement="bottomRight"
  {...dropdownProps}
  trigger={['click']}
  container={dropdownProps.container ?? container}
  popupRender={panel}
  bind:open={() => open, (next) => (next ? setOpen(true) : undefined)}
  onopenchange={(next, info) => {
    // A choice in a menu of one value closes a Dropdown; here the panel stays until OK.
    if (!next && info.source === 'menu') return;
    if (!next) closeKeeping();
  }}
>
  <button
    type="button"
    class={classList('ads-table-filter-trigger', isFiltered && 'ads-table-filter-trigger-active')}
    aria-label={label ? `${locale.filterTitle}: ${label}` : locale.filterTitle}
    aria-haspopup={asTree || custom ? 'dialog' : 'menu'}
  >
    {#if column.filterIcon}
      {@render (column.filterIcon as Snippet<[{ filtered: boolean }]>)({ filtered: isFiltered })}
    {:else}
      <FilterFilled />
    {/if}
  </button>
</Dropdown>

<style>
  .ads-table-filter-dropdown {
    min-width: var(--ads-table-filter-min-width);
    max-width: min(320px, calc(100vw - 16px));
  }

  .ads-table-filter-search {
    padding: 8px 8px 0;
  }

  .ads-table-filter-empty {
    padding: 0 8px;
  }

  .ads-table-filter-tree {
    padding: 8px 8px 0;
    max-height: 264px;
    overflow: auto;
  }

  .ads-table-filter-check-all {
    margin-block-end: 4px;
  }

  .ads-table-filter-dropdown :global(.ads-table-filter-menu) {
    max-height: 264px;
    overflow-y: auto;
  }

  .ads-table-filter-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .ads-table-filter-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ads-table-filter-box {
    position: relative;
    display: inline-block;
    flex: none;
    width: var(--ads-checkbox-size);
    height: var(--ads-checkbox-size);
  }

  .ads-table-filter-radio {
    position: relative;
    display: inline-block;
    flex: none;
    width: var(--ads-radio-size);
    height: var(--ads-radio-size);
  }

  .ads-table-filter-buttons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 7px 8px;
    border-top: var(--ads-border-width) solid var(--ads-color-border-secondary);
  }
</style>
