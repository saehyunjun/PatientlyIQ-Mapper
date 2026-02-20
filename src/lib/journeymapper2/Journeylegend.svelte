<script>
    export let items = [];
  </script>
  
  <div class="legend py-2">
    {#each items as item}
      <div class="legend-item">
        <svg width="28" height="" aria-hidden="true">
          <circle cx="6" cy="6" r="1.5" fill={item.color} opacity="0.9" />
        </svg>
        <span>{item.label}</span>
      </div>
    {/each}
  </div>
  
  <style>
    .legend {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
    }
  
    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  
    .legend-item svg {
      flex-shrink: 0;
    }
  </style>