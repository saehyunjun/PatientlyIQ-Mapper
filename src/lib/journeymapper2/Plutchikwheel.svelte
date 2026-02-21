<script>
    /**
     * PlutchikWheel.svelte
     * Interactive Plutchik Emotion Wheel component.
     *
     * Idle state   — only the 8 primary emotion nodes + labels are visible.
     * Hover/active — reveals all dyad connections touching that emotion:
     *   · Primary dyads  (adjacent pairs)  — short arc along the node ring, label between nodes
     *   · Secondary dyads (one-apart pairs) — arc bowing outside the ring, label at apex
     *   · Tertiary dyads (two-apart pairs)  — straight chord across the interior, label at midpoint
     *
     * All emotion/dyad data sourced from journeyConfig.js.
     */
    import {
      PLUTCHIK_EMOTIONS,
      PLUTCHIK_DYADS,
      EMOTION_BY_ID,
    } from './journeyConfig.js';
  
    export let activeEmotion = null;   // bound emotion id string | null
    export let onSelect      = null;   // callback(id | null)
    export let size          = 400;
  
    // ── Geometry constants ────────────────────────────────────────────────────
    $: cx = size / 2;
    $: cy = size / 2;
  
    $: R_NODE      = size * 0.26;   // centre of each primary emotion circle
    $: R_WEDGE_OUT = size * 0.36;   // outer edge of wedge fill
    $: R_CENTER    = size * 0.125;  // centre hub
    $: R_RING      = size * 0.39;   // decorative grey ring radius
    // Secondary arcs bow outside the node ring — control point sits further out
    $: R_SEC_ARC   = size * 0.50;   // how far out secondary arcs bow
    $: R_SEC_LABEL = size * 0.455;  // label sits near the arc apex
    // Primary dyad label ring (between adjacent nodes, just inside the ring)
    $: R_PRI_LABEL = size * 0.305;
  
    const N      = PLUTCHIK_EMOTIONS.length;  // 8
    const SLICE  = (2 * Math.PI) / N;         // 45°
    const OFFSET = -Math.PI / 2;              // 12 o'clock
  
    function degToRad(deg) { return (deg - 90) * (Math.PI / 180); }
    function polar(rad, r)  { return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)]; }
  
    // Index of an emotion by id (used for geometry, not re-lookups)
    const emotionIndex = Object.fromEntries(PLUTCHIK_EMOTIONS.map((e, i) => [e.id, i]));
  
    // Angle (radians) of the ith emotion node on the wheel
    function nodeAngle(id) { return OFFSET + emotionIndex[id] * SLICE; }
  
    // ── Wedge path builder ────────────────────────────────────────────────────
    function wedgePath(i) {
      const a0 = OFFSET + i * SLICE - SLICE / 2;
      const a1 = OFFSET + i * SLICE + SLICE / 2;
      const [x0i, y0i] = polar(a0, R_CENTER);
      const [x0o, y0o] = polar(a0, R_WEDGE_OUT);
      const [x1o, y1o] = polar(a1, R_WEDGE_OUT);
      const [x1i, y1i] = polar(a1, R_CENTER);
      return [
        `M ${x0i} ${y0i}`,
        `L ${x0o} ${y0o}`,
        `A ${R_WEDGE_OUT} ${R_WEDGE_OUT} 0 0 1 ${x1o} ${y1o}`,
        `L ${x1i} ${y1i}`,
        `A ${R_CENTER} ${R_CENTER} 0 0 0 ${x0i} ${y0i} Z`,
      ].join(' ');
    }
  
    // ── Connection path builders ──────────────────────────────────────────────
  
    /**
     * Primary dyad — a short arc along the node ring between two adjacent nodes.
     * We draw the arc at R_NODE (the node circle centres) so it visibly links them.
     */
    function primaryArcPath(idA, idB) {
      const aA = nodeAngle(idA);
      const aB = nodeAngle(idB);
      // Always take the short arc (adjacent = 45° apart)
      const [x1, y1] = polar(aA, R_NODE);
      const [x2, y2] = polar(aB, R_NODE);
      // Determine sweep direction: go clockwise (sweep=1) if B is 45° ahead of A
      const diff = ((emotionIndex[idB] - emotionIndex[idA]) + N) % N;
      const sweep = diff === 1 ? 1 : 0;
      return `M ${x1} ${y1} A ${R_NODE} ${R_NODE} 0 0 ${sweep} ${x2} ${y2}`;
    }
  
    /**
     * Secondary dyad — a quadratic bezier that bows outside the ring.
     * Control point is pushed outward at the midAngle between the two nodes.
     */
    function secondaryArcPath(idA, idB) {
      const aA  = nodeAngle(idA);
      const aB  = nodeAngle(idB);
      const [x1, y1] = polar(aA, R_NODE);
      const [x2, y2] = polar(aB, R_NODE);
      // Mid angle between the two (taking the short arc outside)
      const diff = ((emotionIndex[idB] - emotionIndex[idA]) + N) % N;
      const midA = aA + (diff <= N / 2 ? 1 : -1) * (diff * SLICE) / 2;
      const [cpx, cpy] = polar(midA, R_SEC_ARC);
      return `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`;
    }
  
    /**
     * Tertiary dyad — straight chord between two non-adjacent nodes.
     */
    function tertiaryLinePath(idA, idB) {
      const [x1, y1] = polar(nodeAngle(idA), R_NODE);
      const [x2, y2] = polar(nodeAngle(idB), R_NODE);
      return `M ${x1} ${y1} L ${x2} ${y2}`;
    }
  
    // Midpoint of a quadratic bezier at t=0.5
    function bezierMid(idA, idB, r) {
      const aA = nodeAngle(idA);
      const aB = nodeAngle(idB);
      const [x1, y1] = polar(aA, R_NODE);
      const [x2, y2] = polar(aB, R_NODE);
      const diff = ((emotionIndex[idB] - emotionIndex[idA]) + N) % N;
      const midA = aA + (diff <= N / 2 ? 1 : -1) * (diff * SLICE) / 2;
      const [cpx, cpy] = polar(midA, r);
      // Quadratic bezier at t=0.5: 0.25*P0 + 0.5*CP + 0.25*P1
      return [
        0.25 * x1 + 0.5 * cpx + 0.25 * x2,
        0.25 * y1 + 0.5 * cpy + 0.25 * y2,
      ];
    }
  
    function lineMid(idA, idB) {
      const [x1, y1] = polar(nodeAngle(idA), R_NODE);
      const [x2, y2] = polar(nodeAngle(idB), R_NODE);
      return [(x1 + x2) / 2, (y1 + y2) / 2];
    }
  
    // ── Reactive: connections for the engaged emotion ─────────────────────────
    // "Engaged" = hovered OR active (active takes precedence for label display)
    $: engagedId = activeEmotion ?? hoveredId;
  
    $: connections = engagedId ? PLUTCHIK_DYADS
      .filter(d => d.primary.includes(engagedId))
      .map(d => {
        const [idA, idB] = d.primary;
        const colorA = EMOTION_BY_ID[idA].color;
        const colorB = EMOTION_BY_ID[idB].color;
  
        let path, labelPos;
  
        if (d.type === 'primary') {
          path     = primaryArcPath(idA, idB);
          const midA = nodeAngle(idA);
          const midB = nodeAngle(idB);
          const diff = ((emotionIndex[idB] - emotionIndex[idA]) + N) % N;
          const mid  = midA + (diff <= N / 2 ? 1 : -1) * (diff * SLICE) / 2;
          labelPos = polar(mid, R_PRI_LABEL);
        } else if (d.type === 'secondary') {
          path     = secondaryArcPath(idA, idB);
          labelPos = bezierMid(idA, idB, R_SEC_LABEL);
        } else {
          // tertiary — straight chord
          path     = tertiaryLinePath(idA, idB);
          labelPos = lineMid(idA, idB);
        }
  
        // Line color: use the engaged emotion's color so the connection reads as "belonging" to it
        const lineColor = EMOTION_BY_ID[engagedId].color;
  
        return { ...d, path, labelPos, lineColor, colorA, colorB };
      })
    : [];
  
    // ── Reactive: primary emotion slices ─────────────────────────────────────
    $: slices = PLUTCHIK_EMOTIONS.map((e, i) => {
      const rad        = OFFSET + i * SLICE;
      const [nx, ny]   = polar(rad, R_NODE);
      const isEngaged  = e.id === engagedId;
      const isActive   = e.id === activeEmotion;
      // Dim unrelated emotions when something is engaged
      const isDimmed   = engagedId && !isEngaged &&
                         !connections.some(c => c.primary.includes(e.id));
      return {
        ...e, i,
        nodeCx: nx, nodeCy: ny,
        wedge: wedgePath(i),
        isActive, isEngaged, isDimmed,
      };
    });
  
    $: activeEmotionData = activeEmotion ? EMOTION_BY_ID[activeEmotion] : null;
  
    // ── Interaction ───────────────────────────────────────────────────────────
    let hoveredId = null;
  
    function handleClick(emotion) {
      activeEmotion = activeEmotion === emotion.id ? null : emotion.id;
      onSelect?.(activeEmotion);
    }
  </script>
  
  <svg
    width={size}
    height={size}
    viewBox="0 0 {size} {size}"
    class="plutchik-wheel"
    aria-label="Plutchik Emotion Wheel"
    role="img"
  >
    <!-- ── Decorative outer ring ──────────────────────────────────────────── -->
    <circle
      {cx} {cy} r={R_RING}
      fill="none"
      stroke="#C4B49A"
      stroke-width={size * 0.036}
      opacity="0.55"
    />
  
    <!-- ── Connection lines (rendered below nodes so nodes sit on top) ─────── -->
    {#each connections as { type, path, labelPos, lineColor, label }}
      {@const isPrimary   = type === 'primary'}
      {@const isSecondary = type === 'secondary'}
      {@const isTertiary  = type === 'tertiary'}
      {@const lx = labelPos[0]}
      {@const ly = labelPos[1]}
  
      <g class="connection" aria-label="{label} connection">
        <path
          d={path}
          fill="none"
          stroke={lineColor}
          stroke-width={isPrimary ? size * 0.005 : isTertiary ? size * 0.005 : size * 0.006}
          opacity={isPrimary ? 0.55 : isSecondary ? 0.7 : 0.45}
          stroke-dasharray={isTertiary ? `${size * 0.02} ${size * 0.015}` : undefined}
        />
  
        <!-- Label pill -->
        <rect
          x={lx - size * 0.072} y={ly - size * 0.022}
          width={size * 0.2}  height={size * 0.044}
          rx={size * 0.008}
          fill="#F4EFE5"
          stroke={lineColor}
          stroke-width={size * 0.003}
          opacity="1"
          z-index=1000
        />
        <text
          x={lx} y={ly}
          text-anchor="middle"
          dominant-baseline="middle"
          fill={lineColor}
          class="connection-label"
          class:connection-label--tertiary={isTertiary}
          font-size={size * 0.026}
          font-weight={isPrimary ? '600' : '400'}
          pointer-events="none"
        >{label}</text>
      </g>
    {/each}
  
    <!-- ── Emotion wedges + nodes ────────────────────────────────────────────── -->
    {#each slices as s}
      {@const hovered  = hoveredId === s.id}
      {@const active   = s.isActive}
      {@const engaged  = s.isEngaged}
      <g
        class="emotion-slice"
        on:mouseenter={() => hoveredId = s.id}
        on:mouseleave={() => hoveredId = null}
        on:click={() => handleClick(s)}
        on:keydown={(e) => e.key === 'Enter' && handleClick(s)}
        role="button"
        tabindex="0"
        aria-label={s.label}
        aria-pressed={active}
        style="cursor: pointer;"
      >
  
        <!-- Active pulse ring -->
        {#if active}
          <circle
            cx={s.nodeCx} cy={s.nodeCy}
            r={size * 0.072}
            fill="none"
            stroke={s.color}
            stroke-width={size * 0.004}
            opacity="0.45"
            stroke-dasharray="{size * 0.012} {size * 0.02}"
          />
        {/if}
  
        <!-- Node circle -->
        <circle
          cx={s.nodeCx} cy={s.nodeCy}
          r={engaged ? size * 0.058 : hovered ? size * 0.054 : size * 0.05}
          fill={s.color}
          opacity={s.isDimmed ? 0.3 : 1}
          stroke="#F4EFE5"
          stroke-width={size * 0.004}
          class="node-circle"
        />
  
        <!-- Primary label — always visible, dims when unrelated -->
        <text
          x={s.nodeCx} y={s.nodeCy}
          text-anchor="middle"
          dominant-baseline="middle"
          fill={s.textColor}
          class="primary-label"
          font-size={size * 0.036}
          font-weight="700"
          letter-spacing="0.02em"
          opacity={s.isDimmed ? 0.35 : 1}
          pointer-events="none"
        >{s.label}</text>
      </g>
    {/each}
  
    <!-- ── Centre hub ─────────────────────────────────────────────────────── -->
   
  
  </svg>
  
  <style>
    .plutchik-wheel {
      display: block;
      overflow: visible;
      user-select: none;
    }
  
    .wedge,
    .node-circle {
      transition: opacity 180ms ease, r 150ms ease;
    }
  
    .emotion-slice:focus { outline: none; }
    .emotion-slice:focus-visible .node-circle {
      stroke: #5A3E28;
      stroke-width: 2px;
    }
  
    .connection {
      pointer-events: none;
    }
  
    .primary-label,
    .hub-label,
    .hub-hint {
      font-family: 'Space Mono', monospace;
      transition: opacity 180ms ease;
    }
  
    .connection-label {
      font-family: 'DM Sans', sans-serif;
      letter-spacing: 0.01em;
    }
  
    .connection-label--tertiary {
      font-style: italic;
    }
  </style>