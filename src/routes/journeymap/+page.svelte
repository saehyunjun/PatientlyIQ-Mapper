<script lang="ts">
  import JourneyGrid      from '$lib/journeymapper2/JourneyGrid.svelte';
  import JourneyLine      from '$lib/journeymapper2/JourneyLine.svelte';
  import JourneyNodes     from '$lib/journeymapper2/JourneyNodes.svelte';
  import JourneyLegend    from '$lib/journeymapper2/JourneyLegend.svelte';
  import JourneyStages    from '$lib/journeymapper2/JourneyStages.svelte';
  import JourneySentiment from '$lib/journeymapper2/JourneySentiment.svelte';
  import JourneyTooltip   from '$lib/journeymapper2/Journeytooltip.svelte';
  import JourneyDrawer    from '$lib/journeymapper2/JourneyDrawer.svelte';
  import JourneySidebar        from '$lib/journeymapper2/Journeysidebar.svelte';
  import JourneySidebarContent from '$lib/journeymapper2/JourneySidebarContent.svelte';

  import PlutchikWheel from '$lib/journeymapper2/PlutchikWheel.svelte';
  import PlutchikCombinations from '$lib/journeymapper2/PlutchikCombinations.svelte';


  import { STEP_WIDTH, LEFT_AXIS_WIDTH, buildStageColorMap, valueToY } from '$lib/journeymapper2/journeyConfig.js';

  let scrollEl;

  // ── Metrics ────────────────────────────────────────────────────────────────
  const metrics = [
    { key: 'emotional_state',    color: '#9b6bc4', label: 'Emotional State' },
    { key: 'provider_trust',     color: '#3a7fc1', label: 'Trust in Providers' },
    { key: 'medical_confidence', color: '#c8902a', label: 'Confidence in Medical Knowledge' },
  ];

  // ── Journey data ───────────────────────────────────────────────────────────
  const journeyData = [
    {
      stage_id: "1", stage: "Initial Symptoms", step_id: "1",
      step: "Initial Symptom Onset", sentiment: "1", plutchik_score: "alarm",
      emotional_state: "4", provider_trust: "5", medical_confidence: "2"
    },
    {
      stage_id: "1", stage: "Initial Symptoms", step_id: "2",
      step: "Mild Symptom Improvement", sentiment: "2", plutchik_score: "hope",
      emotional_state: "2", provider_trust: "3", medical_confidence: "1"
    },
    {
      stage_id: "2", stage: "Initial Care", step_id: "3",
      step: "Initial Care", sentiment: "1", plutchik_score: "trust",
      emotional_state: "-1", provider_trust: "1", medical_confidence: "-1"
    },
    {
      stage_id: "2", stage: "Initial Care", step_id: "4",
      step: "Continued Regression", sentiment: "-1", plutchik_score: "sadness",
      emotional_state: "-2", provider_trust: "-1", medical_confidence: "-2"
    },
    {
      stage_id: "3", stage: "Neurology", step_id: "5",
      step: "Referral to Neurologist", sentiment: "1", plutchik_score: "anticipation",
      emotional_state: "1", provider_trust: "2", medical_confidence: "0"
    },
    {
      stage_id: "3", stage: "Neurology", step_id: "6",
      step: "Misdiagnosis", sentiment: "-2", plutchik_score: "surprise",
      emotional_state: "3", provider_trust: "-2", medical_confidence: "1"
    },
    {
      stage_id: "4", stage: "Second Opinion", step_id: "7",
      step: "Second Opinion", sentiment: "1", plutchik_score: "hope",
      emotional_state: "2", provider_trust: "1", medical_confidence: "2"
    },
    {
      stage_id: "4", stage: "Diagnosis", step_id: "8",
      step: "Parkinson's Diagnosis", sentiment: "-1", plutchik_score: "grief",
      emotional_state: "-3", provider_trust: "-1", medical_confidence: "-4"
    },
    {
      stage_id: "5", stage: "Community", step_id: "9",
      step: "Joining Online Communities", sentiment: "2", plutchik_score: "joy",
      emotional_state: "3", provider_trust: "2", medical_confidence: "3"
    },
    {
      stage_id: "6", stage: "Trials", step_id: "10",
      step: "Choosing Between Trials", sentiment: "1", plutchik_score: "anticipation",
      emotional_state: "1", provider_trust: "3", medical_confidence: "2"
    }
  ];

  

  // ── Stage color map — shared across all chart components ──────────────────
  $: stageColorMap = buildStageColorMap(journeyData);

  // ── Collision offsets — nudge coincident nodes apart ──────────────────────
  // When two or more metrics share the same Y position at a step, they are
  // spread symmetrically by JITTER pixels so every node remains visible.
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
        group.forEach((mi, slot) => {
          offsets[mi][si] = (slot - half) * JITTER;
        });
      }
    }
    return offsets;
  }

  const nodeOffsets = computeOffsets(journeyData, metrics);

  // ── Persona definition ─────────────────────────────────────────────────────
  const persona = {
    initials:   'MW',
    name:       'Margaret W.',
    role:       'Early-Stage Patient',
    age:        67,
    gender:     'Female',
    occupation: 'Retired Teacher',
    caregiver:  'Adult daughter',
    preference: 'In-person consultations',
    diagnosed:  '18 months after symptom onset',
  };

  // ── Sidebar: single section that mounts the content component ─────────────
  $: sidebarSections = [
    {
      id:        'persona',
      label:     'Persona',
      icon:      '◉',
      component: JourneySidebarContent,
      props:     { persona, data: journeyData, metrics },
    },
  ];
</script>

<!-- ── Page shell ──────────────────────────────────────────────────────────── -->
<div class="journey-wrapper">

  <!-- ── Collapsible sidebar ──────────────────────────────────────────────── -->
  <JourneySidebar
    title="Journey Persona"
    sections={sidebarSections}
    defaultOpen={true}
    expandedWidth={240}
    collapsedWidth={44}
    side="left"
  >
    <div slot="footer">Journey Mapper · v2.0</div>
  </JourneySidebar>

  <!-- ── Journey index panel ──────────────────────────────────────────────── -->

  <div class="journey-index">
    <PlutchikWheel  />
    <PlutchikCombinations />

    <div class="index-header">
      <span class="index-title">Journey Index</span>
      <span class="index-meta">{journeyData.length} steps · 6 stages</span>
    </div>

    <JourneyLegend items={metrics} />

    <!-- Single shared scroll container — all SVGs share the same coordinate space -->
    <div class="shared-scroll" bind:this={scrollEl}>

      <JourneyGrid data={journeyData} {stageColorMap}>
        {#each metrics as m}
          <JourneyLine  data={journeyData} metricKey={m.key} color={m.color} label={m.label} />
        {/each}
        {#each metrics as m, mi}
          <JourneyNodes data={journeyData} metricKey={m.key} color={m.color} offsets={nodeOffsets[mi]} />
        {/each}
      </JourneyGrid>

      <JourneyStages data={journeyData} />

      <JourneySentiment data={journeyData} {stageColorMap} />

      <JourneyTooltip
        data={journeyData}
        metrics={metrics}
        anchorEl={scrollEl}
      />

    </div>

    <JourneyDrawer data={journeyData} metrics={metrics} />

  </div>

</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

  :global(body) {
    background: #F4EFE5;
    margin: 0;
    padding: 0;
  }

  /* ── Outer wrapper: sidebar + content side by side ── */
  .journey-wrapper {
    display: flex;
    flex-direction: row;
    align-items: stretch;
    min-height: 100vh;
    background: #EDE5D8;
    color: #5A3E28;
  }

  /* ── Journey index grows to fill remaining width ── */
  .journey-index {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0; /* prevent flex child overflow */
  }

  /* ── Index header bar ── */
  .index-header {
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding: 10px 16px 8px;
    border-bottom: 1px solid #DFC3A8;
    flex-shrink: 0;
  }

  .index-title {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #7A5A3A;
  }

  .index-meta {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    color: #BFA080;
    letter-spacing: 0.04em;
  }

  /* ── Shared scroll — both SVGs scroll together horizontally ── */
  .shared-scroll {
    flex: 1;
    overflow-x: auto;
    overflow-y: visible;
    position: relative;
  }
</style>