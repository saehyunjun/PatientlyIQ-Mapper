<script>
  import {
    STEP_WIDTH,
    LEFT_AXIS_WIDTH,
    totalWidth,
    buildStageColorMap,
  } from './journeyConfig.js';
  import { hoveredIndex, selectedIndex } from './journeyStore.js';

  export let data = [];

  $: stageGroups = (() => {
    const groups = [];
    let current = null;
    data.forEach((d, i) => {
      if (!current || d.stage_id !== current.stage_id) {
        current = { stage_id: d.stage_id, stage: d.stage, startIndex: i, endIndex: i };
        groups.push(current);
      } else {
        current.endIndex = i;
      }
    });
    return groups;
  })();

  $: stageColorMap = buildStageColorMap(data);

  $: width = totalWidth(data.length);

  function stageX(group) {
    const startX = LEFT_AXIS_WIDTH + group.startIndex * STEP_WIDTH;
    const endX   = LEFT_AXIS_WIDTH + (group.endIndex + 1) * STEP_WIDTH;
    return (startX + endX) / 2;
  }

  function stageWidth(group) {
    return (group.endIndex - group.startIndex + 1) * STEP_WIDTH;
  }

  const STEP_LABEL_HEIGHT = 220;
  const STAGE_BAND_HEIGHT = 28;
  const SVG_HEIGHT = STEP_LABEL_HEIGHT + STAGE_BAND_HEIGHT;
</script>

<svg width={width} height={SVG_HEIGHT} class="stages-svg">

  <!-- ── Per-stage column fill (full opacity) ─────────────────────────────── -->
  {#each stageGroups as group}
    <rect
      x={LEFT_AXIS_WIDTH + group.startIndex * STEP_WIDTH} y="0"
      width={stageWidth(group)} height={SVG_HEIGHT}
      fill={stageColorMap[group.stage_id]}
      opacity="0.3"

    />
  {/each}

  <!-- Border lines for section label row -->
  <line x1="0" y1="0" x2={width} y2="0" stroke="#DFC3A8" stroke-width="1" />
  <line x1="0" y1="22" x2={width} y2="22" stroke="#DFC3A8" stroke-width="1" />

  <!-- Left axis gutter — neutral so stage color doesn't bleed into labels -->
  <rect x="0" y="0" width={LEFT_AXIS_WIDTH} height={SVG_HEIGHT} fill="#F4EFE5" />

  <!-- ── Column highlight bands ─────────────────────────────────────────── -->
  {#each data as _d, i}
    {#if $selectedIndex === i}
      <rect
        x={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y="22"
        width={STEP_WIDTH} height={SVG_HEIGHT - 22}
        fill="#C4956A" opacity="0.15"
      />
    {/if}
    {#if $hoveredIndex === i}
      <rect
        x={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y="22"
        width={STEP_WIDTH} height={SVG_HEIGHT - 22}
        fill="#F9564E" opacity="0.08"
      />
    {/if}
  {/each}

  <!-- ── Vertical column dividers ──────────────────────────────────────── -->
  {#each data as _d, i}
    {@const isActive = $hoveredIndex === i || $selectedIndex === i}
    <line
      x1={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y1="22"
      x2={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y2={SVG_HEIGHT}
      stroke={isActive ? "#F9564E" : "#DFC3A8"}
      stroke-width={isActive ? 2 : 0.75}
      opacity={isActive ? 0.6 : 1}
    />
  {/each}
  <line x1={width} y1="22" x2={width} y2={SVG_HEIGHT} stroke="#DFC3A8" stroke-width="0.75" />

  <!-- ── Step names — rotated 90° ─────────────────────────────────────── -->
  {#each data as d, i}
    {@const cx      = LEFT_AXIS_WIDTH + i * STEP_WIDTH + STEP_WIDTH / 2}
    {@const anchorY = 22 + STEP_LABEL_HEIGHT - 6}
    {@const isActive = $hoveredIndex === i || $selectedIndex === i}
    <text
      x={cx} y={anchorY}
      text-anchor="start"
      dominant-baseline="middle"
      class="step-label"
      fill={isActive ? "#5A3E28" : "#8A6A4A"}
      transform={`rotate(-90, ${cx}, ${anchorY})`}
    >{d.step}</text>
  {/each}

  <!-- ── Stage group band ───────────────────────────────────────────────── -->
  {#each stageGroups as group}
    {@const gx    = LEFT_AXIS_WIDTH + group.startIndex * STEP_WIDTH}
    {@const gw    = stageWidth(group)}
    {@const midX  = stageX(group)}
    {@const bandY = 22 + STEP_LABEL_HEIGHT}
    <rect
      x={gx + 2} y={bandY}
      width={gw - 4} height={STAGE_BAND_HEIGHT - 2}
      rx="2"
      fill={stageColorMap[group.stage_id]}
      stroke="#DFC3A8"
      stroke-width="0.75"
    />
    <text x={midX} y={bandY + 17} text-anchor="middle" class="stage-label">{group.stage}</text>
  {/each}

  <!-- ── Full-column hit areas ─────────────────────────────────────────── -->
  {#each data as _d, i}
    <rect
      x={LEFT_AXIS_WIDTH + i * STEP_WIDTH} y="22"
      width={STEP_WIDTH} height={SVG_HEIGHT - 22}
      fill="transparent"
      style="cursor: pointer;"
      on:mouseenter={() => hoveredIndex.set(i)}
      on:mouseleave={() => hoveredIndex.set(-1)}
      on:click={() => selectedIndex.set($selectedIndex === i ? -1 : i)}
    />
  {/each}

</svg>

<style>
  .stages-svg {
    display: block;
    background: #F4EFE5;
  }

  .step-label {
    font-size: .825em;
    letter-spacing: 0.04em;
    transition: fill 0.15s ease;
  }

  .stage-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    fill: #7A5A3A;
  }
</style>