<script>
    import { valueToY, stepToX } from './journeyConfig.js';
  
    /** The full journey data array */
    export let data = [];
  
    /** The key to read from each data object e.g. "emotional_state" */
    export let metricKey = '';
  
    /** Stroke color for this line */
    export let color = '#ffffff';
  
    /** Optional label for debugging / accessibility */
    export let label = '';
  
    $: points = data
      .map((d, i) => `${stepToX(i)},${valueToY(d[metricKey])}`)
      .join(' ');
  </script>
  
  {#if points}
    <g class="journey-line" aria-label={label}>
      <!-- Soft glow underneath -->
      <polyline
        {points}
        fill="none"
        stroke={color}
        stroke-width="6"
        stroke-linejoin="round"
        stroke-linecap="round"
        opacity="0.08"
      />
      <!-- Main line -->
      <polyline
        {points}
        fill="none"
        stroke={color}
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
        opacity="0.9"
      />
    </g>
  {/if}