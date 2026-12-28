<script lang="ts">
  // The code editor of the playground (CodeMirror 6). Tab is left to the page, so the focus can leave the editor with the
  // keyboard; Ctrl+] and Ctrl+[ indent and outdent (Cmd on a Mac). The colors are the classes of the code blocks of the site.
  import { onMount } from 'svelte';
  import type { AssistOptions } from './assist';

  let {
    value,
    label,
    assistOptions,
    onchange
  }: {
    /** The text; a new value from outside (a reset, another file) replaces the text of the editor. */
    value: string;
    /** The accessible name of the text field. */
    label: string;
    /** The help from the API tables: tips and completions of the properties of the components. */
    assistOptions: AssistOptions;
    onchange: (text: string) => void;
  } = $props();

  let host: HTMLDivElement;
  let view: import('@codemirror/view').EditorView | undefined;
  let externalEdit: import('@codemirror/state').Annotation<string>;
  let ready = $state(false);

  onMount(() => {
    let destroyed = false;
    (async () => {
      const [{ basicSetup }, { isolateHistory }, { EditorView }, { EditorState }, { html }, { HighlightStyle, syntaxHighlighting }, { tags }, { assist }] =
        await Promise.all([
          import('codemirror'),
          import('@codemirror/commands'),
          import('@codemirror/view'),
          import('@codemirror/state'),
          import('@codemirror/lang-html'),
          import('@codemirror/language'),
          import('@lezer/highlight'),
          import('./assist')
        ]);
      if (destroyed) return;
      // A format or reset is one undo step even when typing immediately before or after it.
      externalEdit = isolateHistory.of('full');
      const colors = HighlightStyle.define([
        { tag: [tags.tagName, tags.angleBracket], class: 'hl-tag' },
        { tag: [tags.attributeName, tags.propertyName], class: 'hl-attr' },
        { tag: [tags.string, tags.attributeValue, tags.special(tags.string)], class: 'hl-str' },
        { tag: [tags.keyword, tags.modifier, tags.operatorKeyword, tags.controlKeyword, tags.definitionKeyword, tags.moduleKeyword], class: 'hl-key' },
        { tag: [tags.number, tags.bool, tags.null, tags.className, tags.typeName], class: 'hl-expr' },
        { tag: [tags.comment, tags.lineComment, tags.blockComment], class: 'hl-com' }
      ]);
      view = new EditorView({
        parent: host,
        state: EditorState.create({
          doc: value,
          extensions: [
            basicSetup,
            // A self-closing Svelte component must not consume the closing tag of its parent.
            html({ autoCloseTags: true, selfClosingTags: true }),
            syntaxHighlighting(colors),
            assist(assistOptions),
            // tabindex: the text field is focusable anyway (contenteditable); saying it lets checkers see the scrolled box has a way in.
            EditorView.contentAttributes.of({ 'aria-label': label, tabindex: '0' }),
            EditorView.updateListener.of((update) => {
              if (update.docChanged) onchange(update.state.doc.toString());
            })
          ]
        })
      });
      ready = true;
    })();
    return () => {
      destroyed = true;
      view?.destroy();
    };
  });

  // A value from outside: replace the text, unless it is the text the editor already has (its own change coming back).
  $effect(() => {
    const next = value;
    if (view && view.state.doc.toString() !== next) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: next }, annotations: externalEdit });
    }
  });
</script>

<div class="editor" class:ready bind:this={host}>
  {#if !ready}
    <!-- Until CodeMirror has loaded: the code as plain text, so the page never shows an empty box. -->
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <pre class="editor-fallback" tabindex="0">{value}</pre>
  {/if}
</div>

<style>
  .editor { height: 100%; min-height: 0; overflow: hidden; background: var(--s-code); }
  .editor :global(.cm-editor) { height: 100%; background: var(--s-code); color: var(--ads-color-text); font-size: 13px; }
  .editor :global(.cm-scroller) { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; line-height: 1.65; }
  .editor :global(.cm-gutters) { background: var(--s-code); color: var(--ads-color-text-secondary); border-right: 1px solid var(--s-border); }
  /* The line of the cursor is marked by its number only: a tint under the code would lower the contrast of its colors. */
  .editor :global(.cm-activeLine) { background: none; }
  .editor :global(.cm-activeLineGutter) { background: none; color: var(--ads-color-text); font-weight: 600; }
  .editor :global(.cm-cursor) { border-left-color: var(--ads-color-text); }
  .editor :global(.cm-selectionBackground),
  .editor :global(.cm-focused .cm-selectionBackground) { background: color-mix(in srgb, var(--s-link) 25%, transparent) !important; }
  /* The focus is shown by the frame of the whole code block on the playground page, not by a line inside it. */
  .editor :global(.cm-focused) { outline: none; }
  /* The tips and the completion list: the look of a Popover of the library. */
  .editor :global(.cm-tooltip) { border: 1px solid var(--s-border); border-radius: 8px; background: var(--ads-color-bg-elevated, var(--ads-color-bg-container)); color: var(--ads-color-text); box-shadow: var(--ads-box-shadow-secondary, var(--s-shadow)); font-family: inherit; }
  .editor :global(.cm-tooltip-hover),
  .editor :global(.cm-tooltip-key) { max-width: min(440px, 90vw); }
  .editor :global(.pl-tip) { padding: 10px 12px; font-size: 13px; line-height: 1.55; }
  .editor :global(.pl-tip-head) { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }
  .editor :global(.pl-tip-name) { font-weight: 600; color: var(--s-hl-attr); }
  .editor :global(.pl-tip-type) { color: var(--s-hl-expr); font-size: 12px; white-space: pre-wrap; }
  .editor :global(.pl-tip-text),
  .editor :global(.pl-tip-default) { margin: 6px 0 0; }
  .editor :global(.pl-tip-default) { color: var(--ads-color-text-secondary); }
  .editor :global(.pl-tip code) { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 12px; }
  .editor :global(.pl-tip-link) { display: inline-block; margin-top: 6px; color: var(--s-link); }
  .editor :global(.cm-completionInfo .pl-tip) { padding: 2px 4px; max-width: 360px; }
  .editor :global(.cm-tooltip-autocomplete ul li[aria-selected]) { background: var(--s-primary-soft); color: var(--ads-color-text); }
  .editor :global(.cm-completionDetail) { color: var(--s-hl-expr); font-style: normal; margin-left: 8px; }
  .editor-fallback { margin: 0; height: 100%; padding: 4px 16px; overflow: auto; }
</style>
