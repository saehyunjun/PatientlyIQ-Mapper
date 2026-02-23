<script>
  import JourneyGrid       from '$lib/journeymapper2/JourneyGrid.svelte';
  import JourneyLine       from '$lib/journeymapper2/JourneyLine.svelte';
  import JourneyNodes      from '$lib/journeymapper2/JourneyNodes.svelte';
  import JourneyLegend     from '$lib/journeymapper2/JourneyLegend.svelte';
  import JourneyStages     from '$lib/journeymapper2/JourneyStages.svelte';
  import JourneySentiment  from '$lib/journeymapper2/JourneySentiment.svelte';
  import JourneyTooltip    from '$lib/journeymapper2/JourneyTooltip.svelte';
  import JourneyDrawer     from '$lib/journeymapper2/JourneyDrawer.svelte';
  import StepDetailContent from '$lib/journeymapper2/StepDetailContent.svelte';
  import PlutchikContent   from '$lib/journeymapper2/PlutchikContent.svelte';

  import { STEP_WIDTH, LEFT_AXIS_WIDTH, valueToY } from '$lib/journeymapper2/journeyConfig.js';
  import { hoveredIndex, selectedIndex } from '$lib/journeymapper2/journeyStore.js';

  import personaFile from '$lib/journeymapper2/journeyPersonas.json';

  // ── Data from JSON ──────────────────────────────────────────────────────────
  const { metrics, personas } = personaFile;

  // ── Active persona ──────────────────────────────────────────────────────────
  let activePersonaId = personas[0].id;
  $: activePersona  = personas.find(p => p.id === activePersonaId);
  $: journeyData    = activePersona.journey;
  $: personaProfile = activePersona.profile;

  // ── Line opacity — dim metrics at rest, restore on any column interaction ───
  $: lineOpacity = $hoveredIndex >= 0 || $selectedIndex >= 0 ? 0.9 : 0.22;

  // ── Collision offsets — nudge coincident nodes apart vertically ─────────────
  const JITTER = 7;

  function computeOffsets(data, metrics) {
    const numSteps   = data.length;
    const numMetrics = metrics.length;
    const offsets    = metrics.map(() => new Array(numSteps).fill(0));

    for (let si = 0; si < numSteps; si++) {
      const yGroups = new Map();
      for (let mi = 0; mi < numMetrics; mi++) {
        const key = Math.round(valueToY(data[si][metrics[mi].key]));
        if (!yGroups.has(key)) yGroups.set(key, []);
        yGroups.get(key).push(mi);
      }
      for (const group of yGroups.values()) {
        if (group.length < 2) continue;
        const half = (group.length - 1) / 2;
        group.forEach((mi, slot) => { offsets[mi][si] = (slot - half) * JITTER; });
      }
    }
    return offsets;
  }

  $: nodeOffsets = computeOffsets(journeyData, metrics);

  function switchPersona(id) {
    activePersonaId = id;
    selectedIndex.set(-1);
    if (drawerMode === 'step') drawerMode = null;
  }

  // ── Drawer state ────────────────────────────────────────────────────────────
  let drawerMode = null; // 'step' | 'plutchik' | null
  $: drawerOpen = drawerMode !== null;

  $: if ($selectedIndex >= 0 && drawerMode !== 'step') drawerMode = 'step';

  function handleDrawerClose() {
    drawerMode = null;
    selectedIndex.set(-1);
  }

  $: drawerEyebrow = drawerMode === 'plutchik'
    ? 'Methodology'
    : journeyData[$selectedIndex]?.stage ?? '';

  $: drawerTitle = drawerMode === 'plutchik'
    ? "Plutchik's Wheel of Emotions"
    : drawerMode === 'step' && journeyData[$selectedIndex]
      ? `${$selectedIndex + 1} / ${journeyData.length}`
      : '';

  let scrollEl;
</script>

<div class="journey-wrapper">

  <!-- ── Top navigation bar ───────────────────────────────────────────────── -->
  <nav class="journey-nav">

    <!-- Left: page identity -->
    <div class="nav-left">
      <span class="nav-title">Journey Index</span>
      <span class="nav-divider" aria-hidden="true" />
      <JourneyLegend items={metrics} />
    </div>

    <!-- Centre: persona tabs -->
    <div class="nav-personas">
      {#each personas as p}
        <button
          class="persona-tab"
          class:persona-tab--active={p.id === activePersonaId}
          on:click={() => switchPersona(p.id)}
          aria-pressed={p.id === activePersonaId}
        >
          <span class="tab-avatar">{p.profile.initials}</span>
          <span class="tab-meta">
            <span class="tab-name">{p.profile.name}</span>
            <span class="tab-type">{p.type}</span>
          </span>
        </button>
      {/each}
    </div>

    <!-- Right: actions -->
    <div class="nav-right">
      <button
        class="plutchik-btn"
        class:plutchik-btn--active={drawerMode === 'plutchik'}
        on:click={() => {
          drawerMode = drawerMode === 'plutchik' ? null : 'plutchik';
          selectedIndex.set(-1);
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <circle cx="6"    cy="6"    r="1.5"  fill="currentColor" opacity="0.9"/>
          <circle cx="6"    cy="2"    r="1.25" fill="currentColor" opacity="0.55"/>
          <circle cx="6"    cy="10"   r="1.25" fill="currentColor" opacity="0.55"/>
          <circle cx="2"    cy="6"    r="1.25" fill="currentColor" opacity="0.55"/>
          <circle cx="10"   cy="6"    r="1.25" fill="currentColor" opacity="0.55"/>
          <circle cx="2.93" cy="2.93" r="1.1"  fill="currentColor" opacity="0.35"/>
          <circle cx="9.07" cy="2.93" r="1.1"  fill="currentColor" opacity="0.35"/>
          <circle cx="2.93" cy="9.07" r="1.1"  fill="currentColor" opacity="0.35"/>
          <circle cx="9.07" cy="9.07" r="1.1"  fill="currentColor" opacity="0.35"/>
        </svg>
        About Plutchik
      </button>
    </div>

  </nav>

  <!-- ── Active persona info strip ────────────────────────────────────────── -->
  <div class="persona-strip">
    <div class="strip-avatar">{personaProfile.initials}</div>
    <div class="strip-name-block">
      <span class="strip-name">{personaProfile.name}</span>
      <span class="strip-role">{personaProfile.role}</span>
    </div>
    <div class="strip-divider" aria-hidden="true" />
    {#each [
      ['Age',        personaProfile.age],
      ['Occupation', personaProfile.occupation],
      ['Preference', personaProfile.preference],
      ['Diagnosed',  personaProfile.diagnosed],
    ] as [key, val]}
      <div class="strip-field">
        <span class="strip-key">{key}</span>
        <span class="strip-val">{val}</span>
      </div>
    {/each}
  </div>

  <!-- ── Chart area ────────────────────────────────────────────────────────── -->
  <div class="journey-index">
    <div class="shared-scroll" bind:this={scrollEl}>
      <JourneyGrid data={journeyData}>

        <!-- Sentiment line — always full opacity, renders below metric lines -->
        <JourneyLine
        data={journeyData}
        metricKey="sentiment"
        label="Overall Sentiment"
        opacity={1}
        useGradient={true}
      />

        <!-- Metric lines — dim at rest, brighten on column hover/select -->
        {#each metrics as m}
          <JourneyLine
            data={journeyData}
            metricKey={m.key}
            color={m.color}
            label={m.label}
            opacity={lineOpacity}
          />
        {/each}

        <!-- Nodes always render at full interactive opacity -->
        {#each metrics as m, mi}
        <JourneyNodes
          data={journeyData}
          metricKey={m.key}
          color={m.color}
          offsets={nodeOffsets[mi]}
          opacity={lineOpacity}
        />
      {/each}

      </JourneyGrid>
      <JourneyStages data={journeyData} />
      <JourneySentiment data={journeyData} />
      <JourneyTooltip
        data={journeyData}
        metrics={metrics}
        anchorEl={scrollEl}
        stepWidth={STEP_WIDTH}
        axisWidth={LEFT_AXIS_WIDTH}
      />
    </div>
  </div>

</div>

<!-- ── Single shared drawer ────────────────────────────────────────────────── -->
<JourneyDrawer
  bind:open={drawerOpen}
  eyebrow={drawerEyebrow}
  title={drawerTitle}
  on:close={handleDrawerClose}
>
  {#if drawerMode === 'step'}
    <StepDetailContent data={journeyData} metrics={metrics} />
  {:else if drawerMode === 'plutchik'}
    <PlutchikContent />
  {/if}

  <svelte:fragment slot="footer">
    {#if drawerMode === 'step'}
      <button
        class="nav-btn"
        disabled={$selectedIndex <= 0}
        on:click={() => selectedIndex.update(i => i - 1)}
        aria-label="Previous step"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8L10 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Prev
      </button>
      <div class="step-dots">
        {#each journeyData as _, i}
          <button
            class="step-dot"
            class:active={i === $selectedIndex}
            on:click={() => selectedIndex.set(i)}
            aria-label="Go to step {i + 1}"
          />
        {/each}
      </div>
      <button
        class="nav-btn"
        disabled={$selectedIndex >= journeyData.length - 1}
        on:click={() => selectedIndex.update(i => i + 1)}
        aria-label="Next step"
      >
        Next
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

    {:else if drawerMode === 'plutchik'}
      <span class="cite">
        Plutchik, R. (1980). <em>Emotion: A Psychoevolutionary Synthesis.</em> Harper & Row.
      </span>
      <button class="cite-close-btn" on:click={handleDrawerClose}>Close</button>
    {/if}
  </svelte:fragment>
</JourneyDrawer>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

  :global(body) { background: #F4EFE5; margin: 0; padding: 0; }

  .journey-wrapper {
    display: flex;
    flex-direction: column;
    background: #F4EFE5;
    color: #5A3E28;
    min-height: 100vh;
  }

  /* ── Navigation bar ─────────────────────────────────────────── */
  .journey-nav {
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    gap: 0;
    height: 52px;
    background: #EDE5D8;
    border-bottom: 1px solid #DFC3A8;
    padding: 0 16px 0 20px;
  }

  /* Left: title + legend */
  .nav-left {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
  }

  .nav-title {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #7A5A3A;
    white-space: nowrap;
  }

  .nav-divider {
    width: 1px;
    height: 20px;
    background: #DFC3A8;
    flex-shrink: 0;
  }

  /* Centre: persona tabs — flex-grows to fill remaining space */
  .nav-personas {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 1;
    justify-content: center;
    padding: 0 16px;
  }

  .persona-tab {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 12px 5px 7px;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 3px;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
    white-space: nowrap;
  }

  .persona-tab:hover {
    background: #F4EFE5;
    border-color: #DFC3A8;
  }

  .persona-tab--active {
    background: #F4EFE5;
    border-color: #C4956A;
    box-shadow: 0 1px 3px rgba(90,62,40,0.08);
  }

  .tab-avatar {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #DFC3A8;
    color: #5A3E28;
    font-family: 'Space Mono', monospace;
    font-size: 8px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.15s, color 0.15s;
  }

  .persona-tab--active .tab-avatar {
    background: #C4956A;
    color: #F4EFE5;
  }

  .tab-meta {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
  }

  .tab-name {
    font-family: 'Space Mono', monospace;
    font-size: 9px;
    font-weight: 700;
    color: #5A3E28;
    line-height: 1.2;
  }

  .tab-type {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #A08060;
    line-height: 1.2;
  }

  /* Right: action buttons */
  .nav-right {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  /* ── About Plutchik button ──────────────────────────────────── */
  .plutchik-btn {
    display: flex; align-items: center; gap: 6px;
    font-family: 'Space Mono', monospace;
    font-size: 9px; letter-spacing: 0.07em; text-transform: uppercase;
    color: #A08060; background: #F4EFE5;
    border: 1px solid #DFC3A8; border-radius: 2px;
    padding: 5px 10px; cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
    white-space: nowrap;
  }

  .plutchik-btn:hover   { background: #DFC3A8; color: #5A3E28; border-color: #C4956A; }
  .plutchik-btn--active { background: #C4956A; color: #F4EFE5; border-color: #C4956A; }

  /* ── Persona info strip ─────────────────────────────────────── */
  .persona-strip {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 8px 20px;
    background: #F4EFE5;
    border-bottom: 1px solid #DFC3A8;
    flex-wrap: wrap;
  }

  .strip-avatar {
    width: 30px; height: 30px;
    border-radius: 50%;
    background: #C4956A; color: #F4EFE5;
    font-family: 'Space Mono', monospace;
    font-size: 9px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .strip-name-block {
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
  }

  .strip-name {
    font-family: 'Space Mono', monospace;
    font-size: 10px; font-weight: 700; color: #5A3E28;
    letter-spacing: 0.02em;
  }

  .strip-role {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px; text-transform: uppercase;
    letter-spacing: 0.08em; color: #A08060;
  }

  .strip-divider {
    width: 1px; height: 24px;
    background: #DFC3A8; flex-shrink: 0;
  }

  .strip-field {
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
  }

  .strip-key {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px; font-weight: 500;
    text-transform: uppercase; letter-spacing: 0.08em;
    color: #BFA080;
  }

  .strip-val {
    font-family: 'Space Mono', monospace;
    font-size: 9px; color: #5A3E28;
  }

  /* ── Chart area ─────────────────────────────────────────────── */
  .journey-index { display: flex; flex-direction: column; }

  .shared-scroll { overflow-x: auto; overflow-y: visible; background: #F4EFE5; position: relative; }

  /* ── Drawer footer: step nav ────────────────────────────────── */
  .nav-btn {
    display: flex; align-items: center; gap: 6px;
    font-family: 'Space Mono', monospace;
    font-size: 10px; letter-spacing: 0.05em;
    color: #8A6A4A; background: none;
    border: 1px solid #DFC3A8; border-radius: 2px;
    padding: 5px 10px; cursor: pointer;
    transition: background 0.15s, color 0.15s;
  }

  .nav-btn:hover:not(:disabled) { background: #F4EFE5; color: #5A3E28; }
  .nav-btn:disabled { opacity: 0.35; cursor: default; }

  .step-dots { display: flex; gap: 5px; align-items: center; }

  .step-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: #DFC3A8; border: none; padding: 0; cursor: pointer;
    transition: background 0.15s, transform 0.15s;
  }

  .step-dot.active { background: #A08060; transform: scale(1.4); }
  .step-dot:hover:not(.active) { background: #BFA080; }

  /* ── Drawer footer: Plutchik citation ──────────────────────── */
  .cite {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; color: #BFA080; font-style: italic; line-height: 1.5; flex: 1;
  }

  .cite em { font-style: normal; text-decoration: underline; text-decoration-style: dotted; text-underline-offset: 2px; }

  .cite-close-btn {
    font-family: 'Space Mono', monospace;
    font-size: 9px; letter-spacing: 0.05em;
    color: #8A6A4A; background: none;
    border: 1px solid #DFC3A8; border-radius: 2px;
    padding: 5px 10px; cursor: pointer; white-space: nowrap;
    transition: background 0.15s, color 0.15s; flex-shrink: 0;
  }

  .cite-close-btn:hover { background: #F4EFE5; color: #5A3E28; }
</style>