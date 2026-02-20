<script>
    import {
      ROW_VALUES,
      GRID_HEIGHT,
      STEP_WIDTH,
      LEFT_AXIS_WIDTH,
      TOP_PADDING,
      SVG_HEIGHT,
      valueToY,
      stepToX,
      totalWidth
    } from './journeyConfig.js';
    import { hoveredIndex, selectedIndex } from './journeyStore.js';
  
    export let data = [];
  
    $: width = totalWidth(data.length);
  </script>
  
  <svg
    width={width}
    height={SVG_HEIGHT}
    class="journey-svg"
    overflow="visible"
  >
    <!-- ── Column highlight bands ──────────────────────────────────────── -->
    {#each data as _d, i}
      {#if $selectedIndex === i}
        <rect
          x={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y={TOP_PADDING}
          width={STEP_WIDTH} height={GRID_HEIGHT}
          fill="#C4956A" opacity="0.08" pointer-events="none"
        />
      {/if}
      {#if $hoveredIndex === i}
        <rect
          x={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y={TOP_PADDING}
          width={STEP_WIDTH} height={GRID_HEIGHT}
          fill="#C4956A" opacity="0.06" pointer-events="none"
        />
      {/if}
    {/each}
  
    <!-- ── Horizontal grid lines + axis labels ─────────────────────────── -->
    {#each ROW_VALUES as rowVal}
      {@const y      = valueToY(rowVal)}
      {@const isZero = rowVal === 0}
  
      <line
        x1={LEFT_AXIS_WIDTH} y1={y}
        x2={width}           y2={y}
        stroke={isZero ? "#A08060" : "#DFC3A8"}
        stroke-width={isZero ? 2.275 : 0.75}
        stroke-dasharray={isZero ? undefined : "4 4"}
        pointer-events="none"
      />
  
      <text
        x={LEFT_AXIS_WIDTH - 6} y={y + 4}
        text-anchor="end"
        class="axis-label"
        fill={isZero ? "#8A6A4A" : "#BFA080"}
        pointer-events="none"
      >{rowVal}</text>
    {/each}
  
      <!-- ── Vertical column dividers — at column edges, matching Stage band ── -->
      {#each data as _step, i}
      {@const isActive = $hoveredIndex === i || $selectedIndex === i}
      <line
        x1={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y1={TOP_PADDING}
        x2={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y2={TOP_PADDING + GRID_HEIGHT}
        stroke={isActive ? "#F9564E" : "#DFC3A8"}
        stroke-width={isActive ? 3 : 0.75}
        opacity={isActive ? 0.6 : 1}
        pointer-events="none"
      />
    {/each}
    <!-- Right edge -->
    <line
      x1={width} y1={TOP_PADDING}
      x2={width} y2={TOP_PADDING + GRID_HEIGHT}
      stroke="#DFC3A8" stroke-width="1.25" pointer-events="none"
    />
  
    <!-- ── Slot: lines, nodes, callouts ────────────────────────────────── -->
    <slot />
  
    <!-- ── Full-column hit areas — rendered last to sit on top ─────────── -->
    {#each data as _d, i}
      <rect
        x={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y={TOP_PADDING}
        width={STEP_WIDTH} height={GRID_HEIGHT}
        fill="transparent"
        style="cursor: pointer;"
        on:mouseenter={() => hoveredIndex.set(i)}
        on:mouseleave={() => hoveredIndex.set(-1)}
        on:click={() => selectedIndex.set($selectedIndex === i ? -1 : i)}
      />
    {/each}
  
  </svg>
  
  <style>
    .journey-svg {
      display: block;
      background: #F4EFE5;
    }
  
    .axis-label {
      user-select: none;
    }
  
  </style>