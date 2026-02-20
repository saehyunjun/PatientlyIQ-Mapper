<script lang="ts">
  import Oval from '$lib/components/Oval.svelte';
</script>

<svelte:head>
  <title>Oval Test - Neurology</title>
</svelte:head>

<div class="test-container">
  <h1>Oval Component Test</h1>
  <p>Testing with Neurology therapeutic area</p>
  
  <div class="oval-wrapper">
    <Oval 
      therapeuticArea="Neurology"
      scale={1}
      fill="#8b5cf6"
      stroke="#7c3aed"
      strokeWidth={3}
    />
  </div>
  
  <div class="test-info">
    <h2>Test Results</h2>
    <p>This component should display an ellipse with:</p>
    <ul>
      <li>Width = count of Neurology entries × scale (1)</li>
      <li>Height = width ÷ 4</li>
      <li>Purple fill and stroke colors</li>
    </ul>
  </div>
</div>

<style>
  .test-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem;
    text-align: center;
  }
  
  h1 {
    color: #1f2937;
    margin-bottom: 1rem;
  }
  
  p {
    color: #6b7280;
    margin-bottom: 2rem;
  }
  
  .oval-wrapper {
    margin: 2rem 0;
    padding: 2rem;
    background-color: #f9fafb;
    border-radius: 0.5rem;
  }
  
  .test-info {
    text-align: left;
    background-color: #f3f4f6;
    padding: 1.5rem;
    border-radius: 0.5rem;
    margin-top: 2rem;
  }
  
  .test-info h2 {
    color: #1f2937;
    margin-bottom: 1rem;
  }
  
  .test-info ul {
    color: #4b5563;
    line-height: 1.6;
  }
  
  .test-info li {
    margin-bottom: 0.5rem;
  }
</style>
