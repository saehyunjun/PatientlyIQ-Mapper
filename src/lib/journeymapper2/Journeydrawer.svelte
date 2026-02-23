<script>
  import { fly, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();

  /** Controls visibility — bind this from the parent */
  export let open = false;

  /** Short uppercase eyebrow label shown above the title */
  export let eyebrow = '';

  /** Main title shown in the header */
  export let title = '';

  /** Optional drawer width in px */
  export let width = 420;

  export function close() {
    open = false;
    dispatch('close');
  }

  function onKeydown(e) {
    if (e.key === 'Escape') close();
  }
</script>

<svelte:window on:keydown={onKeydown} />

{#if open}
  <!-- Backdrop -->
  <div
    class="backdrop"
    transition:fade={{ duration: 200 }}
    on:click={close}
    aria-hidden="true"
  />

  <!-- Drawer shell -->
  <aside
    class="drawer"
    style="width: {width}px;"
    transition:fly={{ x: width + 40, duration: 320, easing: cubicOut }}
    role="complementary"
    aria-label={title || 'Detail panel'}
  >
    <!-- Header -->
    <div class="drawer-header">
      <div class="header-meta">
        {#if eyebrow}
          <span class="header-eyebrow">{eyebrow}</span>
        {/if}
        {#if title}
          <span class="header-title">{title}</span>
        {/if}
        <!-- Named slot so callers can fully replace the header text region -->
        <slot name="header-meta" />
      </div>

      <div class="header-actions">
        <!-- Optional header-level actions (e.g. nav arrows) -->
        <slot name="header-actions" />

        <button class="close-btn" on:click={close} aria-label="Close panel">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Scrollable body -->
    <div class="drawer-body">
      <slot />
    </div>

    <!-- Footer -->
    {#if $$slots.footer}
      <div class="drawer-footer">
        <slot name="footer" />
      </div>
    {/if}
  </aside>
{/if}

<style>
  /* ── Backdrop ───────────────────────────────────────────────── */
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(90, 62, 40, 0.15);
    backdrop-filter: blur(1px);
    z-index: 200;
    cursor: pointer;
  }

  /* ── Shell ──────────────────────────────────────────────────── */
  .drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 201;
    display: flex;
    flex-direction: column;
    background: #F4EFE5;
    border-left: 1px solid #DFC3A8;
    overflow: hidden;
  }

  /* ── Header ─────────────────────────────────────────────────── */
  .drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px 14px;
    border-bottom: 1px solid #DFC3A8;
    background: #EDE5D8;
    flex-shrink: 0;
    gap: 12px;
  }

  .header-meta {
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 1;
    min-width: 0;
  }

  .header-eyebrow {
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #A08060;
  }

  .header-title {
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    color: #5A3E28;
    letter-spacing: 0.02em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  /* ── Close button ───────────────────────────────────────────── */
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

  /* ── Body ───────────────────────────────────────────────────── */
  .drawer-body {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
  }

  .drawer-body::-webkit-scrollbar { width: 4px; }
  .drawer-body::-webkit-scrollbar-track { background: transparent; }
  .drawer-body::-webkit-scrollbar-thumb { background: #DFC3A8; border-radius: 2px; }

  /* ── Footer ─────────────────────────────────────────────────── */
  .drawer-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    border-top: 1px solid #DFC3A8;
    background: #EDE5D8;
    flex-shrink: 0;
  }
</style>