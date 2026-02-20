<script lang="ts">
  import { onMount } from 'svelte';
  import RPDConstellationData from '$lib/data/rpdprvdash/RPDConstellationData.json';
  
  export let therapeuticArea: string = 'Neurology';
  export let scale: number = 4;
  export let fill: string = '#fff';
  export let stroke: string = '#1e40af';
  export let strokeWidth: number = 1;
  
  let count = 0;
  let width = 0;
  let height = 0;
  
  onMount(() => {
    // Count entries with the specified therapeutic area
    count = RPDConstellationData.filter(entry => 
      entry.TherapeuticArea1 === therapeuticArea
    ).length;
    
    // Calculate dimensions
    width = count * scale;
    height = width / 4;
  });
  
  $: if (count > 0) {
    width = count * scale;
    height = width / 4;
  }
</script>


  <svg 
    width="{width}" 
    height="{height}" 
    viewBox="0 0 {width} {height}"
    class="oval-svg"
  >
    <ellipse
      cx="{width / 2}"
      cy="{height / 2}"
      rx="{width / 2}"
      ry="{height / 2}"
      fill="{fill}"
      stroke="{stroke}"
      stroke-width="{strokeWidth}"
    />
  </svg>
  

<style>
</style>
