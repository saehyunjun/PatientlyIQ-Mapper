<script lang="ts">
  import Oval from '$lib/components/Oval.svelte';
  
  let selectedTherapeuticArea = 'Neurology';
  let scale = 1;
  
  const therapeuticAreas = [
    'Neurology',
    'Metabolic',
    'Oncology',
    'Hematology',
    'Immunology',
    'Dermatology',
    'Gastroenterology',
    'Pulmonology',
    'Endocrinology',
    'Orthopedics'
  ];
</script>

<svelte:head>
  <title>Oval Component Demo</title>
</svelte:head>

<div class="demo-container">
  <h1 class="demo-title">Oval Component Demo</h1>
  
  <div class="controls">
    <div class="control-group">
      <label for="therapeutic-area">Therapeutic Area:</label>
      <select 
        id="therapeutic-area" 
        bind:value={selectedTherapeuticArea}
        class="select-input"
      >
        {#each therapeuticAreas as area}
          <option value={area}>{area}</option>
        {/each}
      </select>
    </div>
    
    <div class="control-group">
      <label for="scale">Scale:</label>
      <input 
        type="range" 
        id="scale" 
        bind:value={scale} 
        min="0.1" 
        max="5" 
        step="0.1"
        class="range-input"
      />
      <span class="scale-value">{scale}</span>
    </div>
  </div>
  
  <div class="oval-display">
    <Oval 
      therapeuticArea={selectedTherapeuticArea} 
      scale={scale}
      fill="#3b82f6"
      stroke="#1e40af"
      strokeWidth={2}
    />
  </div>
  
  <div class="info-section">
    <h2>Component Features</h2>
    <ul>
      <li>Automatically counts entries from RPDConstellationData.json</li>
      <li>Width is calculated as: count × scale</li>
      <li>Height is automatically set to 1/4 of the width</li>
      <li>Responsive SVG ellipse that scales with the data</li>
      <li>Customizable colors and stroke width</li>
    </ul>
  </div>
</div>

<style>
  .demo-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui, -apple-system, sans-serif;
  }
  
  .demo-title {
    text-align: center;
    color: #1f2937;
    margin-bottom: 2rem;
    font-size: 2.5rem;
    font-weight: 700;
  }
  
  .controls {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
    padding: 1.5rem;
    background-color: #f3f4f6;
    border-radius: 0.5rem;
    flex-wrap: wrap;
  }
  
  .control-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    min-width: 200px;
  }
  
  .control-group label {
    font-weight: 600;
    color: #374151;
    font-size: 0.875rem;
  }
  
  .select-input {
    padding: 0.5rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    background-color: white;
    font-size: 0.875rem;
  }
  
  .range-input {
    width: 150px;
  }
  
  .scale-value {
    font-weight: 600;
    color: #059669;
    font-size: 0.875rem;
  }
  
  .oval-display {
    display: flex;
    justify-content: center;
    margin: 2rem 0;
    padding: 2rem;
    background-color: white;
    border-radius: 0.5rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  }
  
  .info-section {
    margin-top: 2rem;
    padding: 1.5rem;
    background-color: #f9fafb;
    border-radius: 0.5rem;
    border-left: 4px solid #3b82f6;
  }
  
  .info-section h2 {
    color: #1f2937;
    margin-bottom: 1rem;
    font-size: 1.5rem;
  }
  
  .info-section ul {
    color: #4b5563;
    line-height: 1.6;
  }
  
  .info-section li {
    margin-bottom: 0.5rem;
  }
  
  @media (max-width: 768px) {
    .controls {
      flex-direction: column;
      gap: 1rem;
    }
    
    .control-group {
      min-width: auto;
    }
    
    .demo-container {
      padding: 1rem;
    }
  }
</style>
