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
  const TIP_W = 200;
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
    class="tooltip"
    style="left: {tipX}px; top: {tipY}px; width: {TIP_W}px;"
    role="tooltip"
    aria-live="polite"
  >
    <p class="tip-step">{step.step}</p>
    <div class="tip-stage">{step.stage}</div>

    <div class="tip-metrics">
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

  .tip-step {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    font-weight: bold;
    color: #5A3E28;
    letter-spacing: 0.03em;
    margin: 0 0 2px;
    line-height: 1.4;
  }

  .tip-stage {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #A08060;
    margin-bottom: 10px;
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
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    opacity: 0.9;
  }

  .tip-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    color: #7A5A3A;
    flex: 1;
  }

  .tip-value {
    font-family: 'Space Mono', monospace;
    font-size: 9px;
    color: #5A3E28;
    font-weight: bold;
    text-align: right;
    white-space: nowrap;
  }
</style>