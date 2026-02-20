<script>
  import { hoveredIndex } from './journeyStore.js';
  import { ratingToLabel } from './journeyConfig.js';

  /** The full journey data array */
  export let data = [];

  /** The metric definitions for rendering colored rows */
  export let metrics = [];

  /** The bounding element to position relative to -- pass bind:this from parent */
  export let anchorEl = null;

  /** STEP_WIDTH and LEFT_AXIS_WIDTH from config, passed as props */
  export let stepWidth = 100;
  export let axisWidth = 36;

  $: step = $hoveredIndex >= 0 ? data[$hoveredIndex] : null;

  // Compute pixel X centre of the hovered column relative to anchorEl
  $: colCentreX = axisWidth + $hoveredIndex * stepWidth + stepWidth / 2;

  // Tooltip dimensions
  const TIP_WIDTH = 180;

  // Flip left if it would overflow the anchor right edge
  $: anchorWidth = anchorEl?.scrollWidth ?? 9999;
  $: flipLeft = colCentreX + TIP_WIDTH + 20 > anchorWidth;
  $: tipLeft = flipLeft ? colCentreX - TIP_WIDTH - 200 : colCentreX + 10;
</script>

{#if step}
  <div
    class="tooltip"
    style="left: {tipLeft}px; width: {TIP_WIDTH}px;"
    role="tooltip"
    aria-live="polite"
  >
    <p class="tip-step">{step.step}</p>
    <div class="tip-stage">{step.stage}</div>

    <div class="tip-metrics">
      {#each metrics as m}
        <div class="tip-row">
          <span class="tip-dot" style="background: {m.color};"></span>
          <span class="tip-label">{m.label}</span>
          <span class="tip-value">{ratingToLabel(step[m.key])}</span>
        </div>
      {/each}
    </div>
  </div>
{/if}

<style>
  .tooltip {
    position: absolute;
    top: 16px;
    pointer-events: none;
    z-index: 100;
    background: #F4EFE5;
    border: 1px solid #DFC3A8;
    border-radius: 4px;
    min-width: 400px;
    padding: 10px 12px 12px;
    box-shadow: 0 4px 16px rgba(160, 100, 60, 0.14);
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
    text-transform: uppercase;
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
  }
</style>