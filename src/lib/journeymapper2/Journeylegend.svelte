<script>
    export let items = [];
  </script>
  
  <div class="legend">
    {#each items as item}
      <div class="legend-item">
        <svg width="28" height="12" aria-hidden="true">
          <line x1="0" y1="6" x2="28" y2="6" stroke={item.color} stroke-width="6" opacity="0.12" stroke-linecap="round" />
          <line x1="0" y1="6" x2="28" y2="6" stroke={item.color} stroke-width="2" opacity="0.9" stroke-linecap="round" />
          <circle cx="14" cy="6" r="5" fill={item.color} opacity="0.12" />
          <circle cx="14" cy="6" r="3.5" fill="#F4EFE5" stroke={item.color} stroke-width="1.5" />
          <circle cx="14" cy="6" r="1.5" fill={item.color} opacity="0.9" />
        </svg>
        <span>{item.label}</span>
      </div>
    {/each}
  </div>
  
  <style>
    .legend {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 8px 12px;
      background: #EDE5D8;
      border-top: 1px solid #DFC3A8;
      border-bottom: 1px solid #DFC3A8;
      flex-wrap: wrap;
    }
  
    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: 'DM Sans', sans-serif;
      font-size: 11px;
      font-weight: 400;
      color: #7A5A3A;
      letter-spacing: 0.03em;
    }
  
    .legend-item svg {
      flex-shrink: 0;
    }
  </style>