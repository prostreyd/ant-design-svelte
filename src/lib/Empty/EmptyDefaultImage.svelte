<!--
  The drawing in this file is not ours. It is the default empty-state picture of Ant Design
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
  class="ads-empty-image-default"
  width="184"
  height="152"
  viewBox="0 0 184 152"
  role={name ? 'img' : undefined}
  aria-label={name || undefined}
  aria-hidden={name ? undefined : 'true'}
>
  <g fill="none" fill-rule="evenodd">
    <g transform="translate(24 31.7)">
      <ellipse class="shadow" fill-opacity=".8" cx="67.8" cy="106.9" rx="67.8" ry="12.7" />
      <path class="strong" d="M122 69.7 98.1 40.2a6 6 0 0 0-4.6-2.2H42.1a6 6 0 0 0-4.6 2.2l-24 29.5V85H122z" />
      <path class="fill" d="M33.8 0h68a4 4 0 0 1 4 4v93.3a4 4 0 0 1-4 4h-68a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4" />
      <path
        class="line"
        d="M42.7 10h50.2a2 2 0 0 1 2 2v25a2 2 0 0 1-2 2H42.7a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2m.2 39.8h49.8a2.3 2.3 0 1 1 0 4.5H42.9a2.3 2.3 0 0 1 0-4.5m0 11.7h49.8a2.3 2.3 0 1 1 0 4.6H42.9a2.3 2.3 0 0 1 0-4.6m79 43.5a7 7 0 0 1-6.8 5.4H20.5a7 7 0 0 1-6.7-5.4l-.2-1.8V69.7h26.3c2.9 0 5.2 2.4 5.2 5.4s2.4 5.4 5.3 5.4h34.8c2.9 0 5.3-2.4 5.3-5.4s2.3-5.4 5.2-5.4H122v33.5q0 1-.2 1.8"
      />
    </g>
    <path
      class="line"
      d="m149.1 33.3-6.8 2.6a1 1 0 0 1-1.3-1.2l2-6.2q-4.1-4.5-4.2-10.4c0-10 10.1-18.1 22.6-18.1S184 8.1 184 18.1s-10.1 18-22.6 18q-6.8 0-12.3-2.8"
    />
    <g class="mark" transform="translate(149.7 15.4)">
      <circle cx="20.7" cy="3.2" r="2.8" />
      <path d="M5.7 5.6H0L2.9.7zM9.3.7h5v5h-5z" />
    </g>
  </g>
</svg>

<style>
  .ads-empty-image-default {
    display: block;
    flex: 0 1 auto;
    min-width: 0;
    max-width: 100%;
    height: 100%;
  }

  .shadow {
    fill: var(--ads-empty-image-shadow);
  }

  .strong {
    fill: var(--ads-empty-image-strong);
  }

  .fill {
    fill: var(--ads-empty-image-fill);
  }

  .line {
    fill: var(--ads-empty-image-line);
  }

  .mark {
    fill: var(--ads-empty-image-bg);
  }
</style>
