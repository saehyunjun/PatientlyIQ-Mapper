<script>
  import { valueToY, stepToX } from './journeyConfig.js';
  import { hoveredIndex, selectedIndex } from './journeyStore.js';

  export let data      = [];
  export let metricKey = '';
  export let color     = '#ffffff';
  export let radius    = 4;
  /** Optional per-step Y offsets (pixels) to separate coincident nodes */
  export let offsets   = [];
</script>

<g class="journey-nodes" pointer-events="none">
  {#each data as d, i}
    {@const cx         = stepToX(i)}
    {@const baseY      = valueToY(d[metricKey])}
    {@const cy         = baseY + (offsets[i] ?? 0)}
    {@const isHovered  = $hoveredIndex  === i}
    {@const isSelected = $selectedIndex === i}
    {@const active     = isHovered || isSelected}

    <!-- Inner filled dot -->
    <circle
      {cx} {cy}
      r={active ? radius * 2.5 : radius * 1.725}
      fill={color}
      opacity={active ? 0.95 : .725}
    />
    <!-- Selected dotted outer ring -->
    {#if isSelected}
      <circle
        {cx} {cy}
        r={radius + 8}
        fill="none"
        stroke={color}
        stroke-width="1"
        opacity="0.35"
        stroke-dasharray="1 3"
      />
    {/if}
  {/each}
</g>