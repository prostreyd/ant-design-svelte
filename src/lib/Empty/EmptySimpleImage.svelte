<!--
  The drawing in this file is not ours. It is the simple empty-state picture of Ant Design
  (https://github.com/ant-design/ant-design), taken as its public demo renders it; the colors are tokens of this library
  and the title is removed (specs/empty.md, "Third-party drawing").

  MIT License, Copyright (c) 2015-present Ant UED, https://xtech.antfin.com/
  The full text of the license is in THIRD-PARTY-NOTICES.md of the package.
-->
<script lang="ts">
  // The text alternative of the picture; an empty one makes it decorative.
  let { name }: { name: string } = $props();
</script>

<svg
  class="ads-empty-image-simple"
  width="64"
  height="41"
  viewBox="0 0 64 41"
  role={name ? 'img' : undefined}
  aria-label={name || undefined}
  aria-hidden={name ? undefined : 'true'}
>
  <g transform="translate(0 1)" fill="none" fill-rule="evenodd">
    <ellipse class="shadow" cx="32" cy="33" rx="32" ry="7" />
    <g class="lines" fill-rule="nonzero">
      <path d="M55 12.8 44.9 1.3Q44 0 42.9 0H21.1q-1.2 0-2 1.3L9 12.8V22h46z" />
      <path
        class="front"
        d="M41.6 16c0-1.7 1-3 2.2-3H55v18.1c0 2.2-1.3 3.9-3 3.9H12c-1.7 0-3-1.7-3-3.9V13h11.2c1.2 0 2.2 1.3 2.2 3s1 2.9 2.2 2.9h14.8c1.2 0 2.2-1.4 2.2-3"
      />
    </g>
  </g>
</svg>

<style>
  .ads-empty-image-simple {
    display: block;
    flex: 0 1 auto;
    min-width: 0;
    max-width: 100%;
    height: 100%;
  }

  .shadow {
    fill: var(--ads-empty-image-fill);
  }

  .lines {
    stroke: var(--ads-empty-image-line);
  }

  .front {
    fill: var(--ads-empty-image-fill-light);
  }

  /* An outline drawing: with forced colors its lines are drawn like text, on the canvas, and the shadow is left out. */
  @media (forced-colors: active) {
    .ads-empty-image-simple {
      forced-color-adjust: none;
    }

    .shadow {
      fill: transparent;
    }

    .lines {
      stroke: CanvasText;
    }

    .front {
      fill: Canvas;
    }
  }
</style>
