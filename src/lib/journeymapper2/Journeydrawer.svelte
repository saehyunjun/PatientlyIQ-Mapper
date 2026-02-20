<script>
    import { fly, fade } from 'svelte/transition';
    import { cubicOut } from 'svelte/easing';
    import { selectedIndex } from './journeyStore.js';
  
    export let data    = [];
    export let metrics = [];
  
    $: step = $selectedIndex >= 0 ? data[$selectedIndex] : null;
    $: total = data.length;
    $: isFirst = $selectedIndex <= 0;
    $: isLast  = $selectedIndex >= total - 1;
  
    function close() { selectedIndex.set(-1); }
    function prev()  { if (!isFirst) selectedIndex.update(i => i - 1); }
    function next()  { if (!isLast)  selectedIndex.update(i => i + 1); }
  
    function onKeydown(e) {
      if (!step) return;
      if (e.key === 'Escape')     close();
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
    }
  
    // Sentiment color helper — mirrors JourneySentiment
    function sentimentToColor(val) {
      const n = Math.max(-5, Math.min(5, parseFloat(val)));
      const t = (n + 5) / 10;
      let r, g, b;
      if (t < 0.5) {
        const u = t / 0.5;
        r = Math.round(192 + (212 - 192) * u);
        g = Math.round(57  + (138 - 57)  * u);
        b = Math.round(43  + (27  - 43)  * u);
      } else {
        const u = (t - 0.5) / 0.5;
        r = Math.round(212 + (39  - 212) * u);
        g = Math.round(138 + (174 - 138) * u);
        b = Math.round(27  + (96  - 27)  * u);
      }
      return `rgb(${r},${g},${b})`;
    }
  
    // Normalize a value to a 0-100 percentage for the bar
    function toPercent(val) {
      return ((parseFloat(val) + 5) / 10) * 100;
    }
  </script>
  
  <svelte:window on:keydown={onKeydown} />
  
  {#if step}
    <!-- Backdrop -->
    <div
      class="backdrop"
      transition:fade={{ duration: 200 }}
      on:click={close}
      aria-hidden="true"
    />
  
    <!-- Drawer -->
    <aside
      class="drawer"
      transition:fly={{ x: 360, duration: 320, easing: cubicOut }}
      aria-label="Step detail"
      role="complementary"
    >
      <!-- Header -->
      <div class="drawer-header">
        <div class="step-meta">
          <span class="stage-tag">{step.stage}</span>
          <span class="step-count">{$selectedIndex + 1} / {total}</span>
        </div>
        <button class="close-btn" on:click={close} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
  
      <!-- Step name -->
      <div class="drawer-body">
        <h2 class="step-name">{step.step}</h2>
  
        <!-- Sentiment bar -->
        <div class="sentiment-section">
          <span class="section-heading">Overall Sentiment</span>
          <div class="sentiment-bar-track">
            <div
              class="sentiment-bar-fill"
              style="width: {toPercent(step.sentiment)}%; background: {sentimentToColor(step.sentiment)};"
            />
            <span class="sentiment-value" style="color: {sentimentToColor(step.sentiment)};">
              {parseFloat(step.sentiment) > 0 ? '+' : ''}{step.sentiment}
            </span>
          </div>
        </div>
  
        <!-- Divider -->
        <div class="divider" />
  
        <!-- Metric bars -->
        <div class="metrics-section">
          <span class="section-heading">Index Metrics</span>
          {#each metrics as m}
            {@const pct = toPercent(step[m.key])}
            {@const val = parseFloat(step[m.key])}
            <div class="metric-row">
              <div class="metric-label-row">
                <span class="metric-dot" style="background: {m.color};" />
                <span class="metric-name">{m.label}</span>
                <span class="metric-value" style="color: {m.color};">
                  {val > 0 ? '+' : ''}{val}
                </span>
              </div>
              <div class="metric-bar-track">
                <!-- Zero centre marker -->
                <div class="zero-mark" />
                <div
                  class="metric-bar-fill"
                  style="
                    width: {Math.abs(pct - 50)}%;
                    left: {val >= 0 ? '50%' : `${pct}%`};
                    background: {m.color};
                  "
                />
              </div>
            </div>
          {/each}
        </div>
  
        <!-- Divider -->
        <div class="divider" />
  
        <!-- Emotion tag -->
        <div class="emotion-section">
          <span class="section-heading">Emotional State</span>
          <span class="plutchik-tag">{step.plutchik_score}</span>
        </div>
      </div>
  
      <!-- Navigation footer -->
      <div class="drawer-footer">
        <button class="nav-btn" on:click={prev} disabled={isFirst} aria-label="Previous step">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Prev
        </button>
        <div class="step-dots">
          {#each data as _, i}
            <button
              class="step-dot"
              class:active={i === $selectedIndex}
              on:click={() => selectedIndex.set(i)}
              aria-label="Go to step {i + 1}"
            />
          {/each}
        </div>
        <button class="nav-btn" on:click={next} disabled={isLast} aria-label="Next step">
          Next
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </aside>
  {/if}
  
  <style>
    /* ── Backdrop ────────────────────────────────────────────────────────── */
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(90, 62, 40, 0.15);
      backdrop-filter: blur(1px);
      z-index: 200;
      cursor: pointer;
    }
  
    /* ── Drawer shell ────────────────────────────────────────────────────── */
    .drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 340px;
      z-index: 201;
      display: flex;
      flex-direction: column;
      background: #F4EFE5;
      border-left: 1px solid #DFC3A8;
      box-shadow: -8px 0 40px rgba(160, 100, 60, 0.12);
      font-family: 'DM Sans', sans-serif;
      overflow: hidden;
    }
  
    /* ── Header ─────────────────────────────────────────────────────────── */
    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px 14px;
      border-bottom: 1px solid #DFC3A8;
      background: #EDE5D8;
      flex-shrink: 0;
    }
  
    .step-meta {
      display: flex;
      align-items: center;
      gap: 10px;
    }
  
    .stage-tag {
      font-family: 'Space Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #A08060;
      background: #F4EFE5;
      border: 1px solid #DFC3A8;
      border-radius: 2px;
      padding: 2px 7px;
    }
  
    .step-count {
      font-family: 'Space Mono', monospace;
      font-size: 9px;
      color: #BFA080;
      letter-spacing: 0.05em;
    }
  
    .close-btn {
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: 1px solid #DFC3A8;
      border-radius: 2px;
      color: #A08060;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
    }
  
    .close-btn:hover {
      background: #DFC3A8;
      color: #5A3E28;
    }
  
    /* ── Body ────────────────────────────────────────────────────────────── */
    .drawer-body {
      flex: 1;
      overflow-y: auto;
      padding: 24px 20px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
  
    .step-name {
      font-family: 'Space Mono', monospace;
      font-size: 15px;
      font-weight: normal;
      color: #5A3E28;
      line-height: 1.5;
      letter-spacing: 0.02em;
      margin: 0;
    }
  
    .divider {
      height: 1px;
      background: #DFC3A8;
      margin: 0 -20px;
    }
  
    .section-heading {
      display: block;
      font-family: 'DM Sans', sans-serif;
      font-size: 9px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #A08060;
      margin-bottom: 10px;
    }
  
    /* ── Sentiment bar ───────────────────────────────────────────────────── */
    .sentiment-section {
      display: flex;
      flex-direction: column;
    }
  
    .sentiment-bar-track {
      position: relative;
      height: 6px;
      background: #EDE5D8;
      border-radius: 3px;
      overflow: visible;
      display: flex;
      align-items: center;
    }
  
    .sentiment-bar-fill {
      height: 100%;
      border-radius: 3px;
      transition: width 0.3s ease;
    }
  
    .sentiment-value {
      position: absolute;
      right: 0;
      font-family: 'Space Mono', monospace;
      font-size: 11px;
      font-weight: bold;
      transform: translateX(calc(100% + 8px));
    }
  
    /* ── Metric bars ─────────────────────────────────────────────────────── */
    .metrics-section {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
  
    .metric-row {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
  
    .metric-label-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  
    .metric-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
      opacity: 0.9;
    }
  
    .metric-name {
      font-size: 11px;
      color: #7A5A3A;
      flex: 1;
    }
  
    .metric-value {
      font-family: 'Space Mono', monospace;
      font-size: 11px;
      font-weight: bold;
    }
  
    .metric-bar-track {
      position: relative;
      height: 4px;
      background: #EDE5D8;
      border-radius: 2px;
      overflow: hidden;
    }
  
    .zero-mark {
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 1px;
      background: #DFC3A8;
      z-index: 1;
    }
  
    .metric-bar-fill {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 2px;
      transition: width 0.3s ease, left 0.3s ease;
      opacity: 0.85;
    }
  
    /* ── Emotion tag ─────────────────────────────────────────────────────── */
    .emotion-section {
      display: flex;
      flex-direction: column;
    }
  
    .plutchik-tag {
      display: inline-block;
      font-family: 'Space Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: capitalize;
      color: #7A5A3A;
      background: #EDE5D8;
      border: 1px solid #DFC3A8;
      border-radius: 2px;
      padding: 5px 10px;
      align-self: flex-start;
    }
  
    /* ── Footer navigation ───────────────────────────────────────────────── */
    .drawer-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 20px;
      border-top: 1px solid #DFC3A8;
      background: #EDE5D8;
      flex-shrink: 0;
    }
  
    .nav-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      font-family: 'Space Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.05em;
      color: #8A6A4A;
      background: none;
      border: 1px solid #DFC3A8;
      border-radius: 2px;
      padding: 5px 10px;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
    }
  
    .nav-btn:hover:not(:disabled) {
      background: #F4EFE5;
      color: #5A3E28;
    }
  
    .nav-btn:disabled {
      opacity: 0.35;
      cursor: default;
    }
  
    .step-dots {
      display: flex;
      gap: 5px;
      align-items: center;
    }
  
    .step-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #DFC3A8;
      border: none;
      padding: 0;
      cursor: pointer;
      transition: background 0.15s, transform 0.15s;
    }
  
    .step-dot.active {
      background: #A08060;
      transform: scale(1.4);
    }
  
    .step-dot:hover:not(.active) {
      background: #BFA080;
    }
  </style>