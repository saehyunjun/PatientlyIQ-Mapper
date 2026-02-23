<script>
    export let items = [];
  </script>
  
  <div class="legend p-2 gap-4">
    {#each items as item}
      <div class="legend-item">
        <svg width="10" height="10" aria-hidden="true">
          <circle r="15" fill={item.color} opacity="1" />
        </svg>
        <span>{item.label}</span>
      </div>
    {/each}
  </div>
  
  <style>
    .legend {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: baseline;
      flex-wrap: wrap;
    }
  
    .legend-item {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 8px;
    }
  
    .legend-item svg {
      flex-shrink: 0;
    }
  </style>