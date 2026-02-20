<script>
  import { hoveredIndex } from './journeyStore.js';
  import { ratingToLabel } from './journeyConfig.js';

  export let data    = [];
  export let metrics = [];

  /** The scrollable container element — used for edge-flip calculations */
  export let anchorEl = null;

  // ── Cursor tracking ────────────────────────────────────────────────────────
  let mouseX = 0;
  let mouseY = 0;

  function onMouseMove(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }

  // ── Derived step data ──────────────────────────────────────────────────────
  $: step = $hoveredIndex >= 0 ? data[$hoveredIndex] : null;

  // ── Tooltip dimensions (must match CSS below) ──────────────────────────────
  const TIP_W = 375;
  const TIP_H = 40 + metrics.length * 28; // approximate
  const OFFSET_X = 14;
  const OFFSET_Y = 12;

  // ── Compute position: flip left if near right edge, flip up if near bottom ─
  $: vpW = typeof window !== 'undefined' ? window.innerWidth  : 9999;
  $: vpH = typeof window !== 'undefined' ? window.innerHeight : 9999;

  $: flipLeft = mouseX + OFFSET_X + TIP_W > vpW - 12;
  $: flipUp   = mouseY + OFFSET_Y + TIP_H > vpH - 12;

  $: tipX = flipLeft ? mouseX - TIP_W - OFFSET_X : mouseX + OFFSET_X;
  $: tipY = flipUp   ? mouseY - TIP_H - OFFSET_Y : mouseY + OFFSET_Y;
</script>

<svelte:window on:mousemove={onMouseMove} />

{#if step}
  <div
    class="tooltip flex flex-col"
    style="left: {tipX}px; top: {tipY}px; width: {TIP_W}px;"
    role="tooltip"
    aria-live="polite"
  >
    <div class="tip-header flex flex-col w-full align-center justify-center py-2 gap-1">
      <p class="tip-stage flex text-2xs uppercase justify-center">{step.stage}</p>
      <p class="tip-step flex justify-center w-full text-lg font-medium leading-none">{step.step}</p>
    </div>

    <div class="tip-metrics pt-2">
      {#each metrics as m}
        <div class="tip-row">
          <span class="tip-dot" style="background: {m.color};" />
          <span class="tip-label">{m.label}</span>
          <span class="tip-value">{ratingToLabel(step[m.key])}</span>
        </div>
      {/each}
    </div>
  </div>
{/if}

<style>
  .tooltip {
    position: fixed;
    pointer-events: none;
    z-index: 300;
    background: #F4EFE5;
    border: 1px solid #DFC3A8;
    border-radius: 4px;
    padding: 10px 12px 12px;
    box-shadow: 0 4px 16px rgba(160, 100, 60, 0.14);
    /* Smooth glide when flipping sides */
    transition: left 60ms linear, top 60ms linear;
  }

.tip-header {
  border-bottom: #5A3E28 .5px dotted;
  justify-content: center;
  align-content: center;
}

  .tip-metrics {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .tip-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .tip-dot {
    width: .25em;
    height: .725em;
    border-radius: 2em;
    flex-shrink: 0;
    opacity: 0.9;
  }

  .tip-label {
    font-size: .825em;
    color: #7A5A3A;
    flex: 1;
  }

  .tip-value {
    font-size: .825em;
    color: #5A3E28;
    font-weight: 500;
    text-align: right;
    white-space: nowrap;
  }
</style>