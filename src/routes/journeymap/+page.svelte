<script>
  import JourneyGrid       from '$lib/journeymapper2/JourneyGrid.svelte';
  import JourneyLine       from '$lib/journeymapper2/JourneyLine.svelte';
  import JourneyNodes      from '$lib/journeymapper2/JourneyNodes.svelte';
  import JourneyLegend     from '$lib/journeymapper2/JourneyLegend.svelte';
  import JourneyStages     from '$lib/journeymapper2/JourneyStages.svelte';
  import JourneySentiment  from '$lib/journeymapper2/JourneySentiment.svelte';
  import JourneyTooltip    from '$lib/journeymapper2/JourneyTooltip.svelte';
  import JourneyDrawer     from '$lib/journeymapper2/JourneyDrawer.svelte';
  import JourneySidebar    from '$lib/journeymapper2/JourneySidebar.svelte';
  import StepDetailContent from '$lib/journeymapper2/StepDetailContent.svelte';
  import PlutchikContent   from '$lib/journeymapper2/PlutchikContent.svelte';

  import { STEP_WIDTH, LEFT_AXIS_WIDTH } from '$lib/journeymapper2/journeyConfig.js';
  import { selectedIndex } from '$lib/journeymapper2/journeyStore.js';

  import personaFile from '$lib/journeymapper2/journeyPersonas.json';

  // ── Data from JSON ──────────────────────────────────────────────────────────
  const { metrics, personas } = personaFile;

  // ── Active persona ──────────────────────────────────────────────────────────
  let activePersonaId = personas[0].id;
  $: activePersona  = personas.find(p => p.id === activePersonaId);
  $: journeyData    = activePersona.journey;
  $: personaProfile = activePersona.profile;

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

<div class="journey-wrapper flex flex-col md:flex-row pt-2">

  <!-- ── Sidebar ──────────────────────────────────────────────────────────── -->
  <div class="journey-sidebar flex flex-col mt-16 md:w-1/5">
    <JourneySidebar>
      <svelte:fragment slot="top">

        <!-- Persona switcher tabs -->
        <div class="persona-switcher">
          {#each personas as p}
            <button
              class="persona-tab"
              class:persona-tab--active={p.id === activePersonaId}
              on:click={() => switchPersona(p.id)}
            >
              <span class="tab-initials">{p.profile.initials}</span>
              <span class="tab-meta">
                <span class="tab-name">{p.profile.name}</span>
                <span class="tab-type">{p.type}</span>
              </span>
            </button>
          {/each}
        </div>

        <!-- Active persona profile -->
        <div class="profile-block">
          <div class="profile-header">
            <div class="avatar">{personaProfile.initials}</div>
            <div class="profile-meta">
              <span class="profile-name">{personaProfile.name}</span>
              <span class="profile-role">{personaProfile.role}</span>
            </div>
          </div>
          <div class="detail-block">
            {#each [
              ['Age',        personaProfile.age],
              ['Gender',     personaProfile.gender],
              ['Occupation', personaProfile.occupation],
              ['Caregiver',  personaProfile.caregiver],
              ['Diagnosed',  personaProfile.diagnosed],
              ['Preference', personaProfile.preference],
            ] as [key, val]}
              <div class="detail-row">
                <span class="detail-key">{key}</span>
                <span class="detail-val">{val}</span>
              </div>
            {/each}
          </div>
        </div>

      </svelte:fragment>
    </JourneySidebar>
  </div>

  <!-- ── Journey Index ────────────────────────────────────────────────────── -->
  <div class="journey-index flex flex-col mt-16 md:w-4/5">

    <div class="index-header">
      <div class="section-label text-lg px-8">Journey Index</div>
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

    <JourneyLegend items={metrics} />

    <div class="shared-scroll" bind:this={scrollEl}>
      <JourneyGrid data={journeyData}>
        {#each metrics as m}
          <JourneyLine  data={journeyData} metricKey={m.key} color={m.color} label={m.label} />
        {/each}
        {#each metrics as m}
          <JourneyNodes data={journeyData} metricKey={m.key} color={m.color} />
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

  .journey-wrapper { background: #F4EFE5; color: #5A3E28; }

  /* ── Persona switcher ───────────────────────────────────────── */
  .persona-switcher {
    display: flex;
    flex-direction: column;
    gap: 1px;
    background: #DFC3A8;
    border-bottom: 1px solid #DFC3A8;
  }

  .persona-tab {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    background: #F4EFE5;
    border: none;
    cursor: pointer;
    text-align: left;
    transition: background 0.15s;
    width: 100%;
  }

  .persona-tab:hover { background: #EDE5D8; }

  .persona-tab--active {
    background: #EDE5D8;
    box-shadow: inset 3px 0 0 #C4956A;
  }

  .tab-initials {
    width: 30px; height: 30px;
    border-radius: 50%;
    background: #DFC3A8;
    color: #5A3E28;
    font-family: 'Space Mono', monospace;
    font-size: 9px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: background 0.15s;
  }

  .persona-tab--active .tab-initials { background: #C4956A; color: #F4EFE5; }

  .tab-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }

  .tab-name {
    font-family: 'Space Mono', monospace;
    font-size: 9px; font-weight: 700; color: #5A3E28;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }

  .tab-type {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px; text-transform: uppercase;
    letter-spacing: 0.08em; color: #A08060;
  }

  /* ── Profile block ──────────────────────────────────────────── */
  .profile-block { padding: 0 0 10px; }

  .profile-header {
    display: flex; align-items: center; gap: 10px;
    padding: 12px 14px 10px;
    border-bottom: 1px solid #DFC3A8;
    background: #EDE5D8;
  }

  .avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: #C4956A; color: #F4EFE5;
    font-family: 'Space Mono', monospace;
    font-size: 10px; font-weight: 700; letter-spacing: 0.04em;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .profile-meta { display: flex; flex-direction: column; gap: 3px; min-width: 0; }

  .profile-name {
    font-family: 'Space Mono', monospace;
    font-size: 10px; font-weight: 700; color: #5A3E28; letter-spacing: 0.03em;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }

  .profile-role {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; color: #A08060; letter-spacing: 0.06em; text-transform: uppercase;
  }

  .detail-block { padding: 10px 14px 4px; display: flex; flex-direction: column; gap: 6px; }

  .detail-row { display: flex; align-items: baseline; gap: 6px; }

  .detail-key {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px; font-weight: 500; text-transform: uppercase;
    letter-spacing: 0.07em; color: #BFA080; flex-shrink: 0; width: 72px;
  }

  .detail-val { font-family: 'Space Mono', monospace; font-size: 9px; color: #5A3E28; line-height: 1.5; }

  /* ── Index header ───────────────────────────────────────────── */
  .index-header { display: flex; align-items: center; justify-content: space-between; padding-right: 16px; }

  /* ── About Plutchik button ──────────────────────────────────── */
  .plutchik-btn {
    display: flex; align-items: center; gap: 6px;
    font-family: 'Space Mono', monospace;
    font-size: 9px; letter-spacing: 0.07em; text-transform: uppercase;
    color: #A08060; background: #EDE5D8;
    border: 1px solid #DFC3A8; border-radius: 2px;
    padding: 5px 10px; cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
    white-space: nowrap;
  }

  .plutchik-btn:hover { background: #DFC3A8; color: #5A3E28; border-color: #C4956A; }
  .plutchik-btn--active { background: #C4956A; color: #F4EFE5; border-color: #C4956A; }

  /* ── Scroll container ───────────────────────────────────────── */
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