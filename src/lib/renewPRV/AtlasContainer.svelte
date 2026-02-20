<script lang="ts">
    import InfiniteCanvasWrapper from "$lib/renewPRV/InfiniteCanvasWrapper.svelte";
    import RPDConstellationData from '$lib/data/rpdprvdash/RPDConstellationData.json';
    import { getTherapeuticAreaColor } from '$lib/rpdprvdash/utils/colorDefinitions';
    import type { InfiniteCanvas as InfiniteCanvasType } from 'ef-infinite-canvas';
    
    let canvasRef: any;
    let infiniteCanvas: InfiniteCanvasType | null = null;

    // Count all therapeutic areas and sort by count (smallest to largest)
    const therapeuticAreaCounts = RPDConstellationData.reduce((acc, entry) => {
      if (entry.TherapeuticArea1 && entry.TherapeuticArea1 !== '') {
        acc[entry.TherapeuticArea1] = (acc[entry.TherapeuticArea1] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    // Convert to array and sort by count (smallest first for center positioning)
    const sortedTherapeuticAreas = Object.entries(therapeuticAreaCounts)
      .sort(([,a], [,b]) => a - b);

    // Calculate Oval dimensions and positioning
    const scale = 2;
    const centerX = 900; // Canvas center X
    const centerY = 900; // Canvas center Y
    const minWidth = 75; // Minimum width for any oval
    const minWidthIncrease = 25; // Minimum width increase between ovals
    const orbitSpacing = 120; // Space between orbital paths

    function handleDraw() {
      const ctx = canvasRef?.getContext();

        
        // Draw star in the center
        drawStar(ctx, centerX, centerY, 20, 10, 5);
        
        // Draw orbital paths (ovals) around the central star
        let previousWidth = 0;
        sortedTherapeuticAreas.forEach(([area, count], index) => {
          // Calculate width with minimum constraints
          let ovalWidth = Math.max(count * scale, minWidth);
          
          // Ensure this oval is at least 25px wider than the previous one
          if (index > 0) {
            ovalWidth = Math.max(ovalWidth, previousWidth + minWidthIncrease);
          }
          
          const ovalHeight = ovalWidth / 4;
          
          // Calculate orbital radius - each therapeutic area gets its own orbital path
          const orbitRadius = (index + 1) * orbitSpacing;
          
          // Draw the orbital path as an ellipse centered on the star
          // This creates the solar system effect where each oval represents an orbital path
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, orbitRadius, orbitRadius * 0.6, 0, 0, 2 * Math.PI);
          ctx.fillStyle = 'transparent'; // No fill
          ctx.strokeStyle = getTherapeuticAreaColor(area).stroke;
          ctx.lineWidth = 2;
          ctx.stroke();
          
          
          ctx.fillStyle = getTherapeuticAreaColor(area).stroke;
        
          // Update previous width for next iteration
          previousWidth = ovalWidth;
        });
      }
    
    // Function to draw a star
    function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, outerRadius: number, innerRadius: number, spikes: number) {
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
      ctx.fillStyle = '#FFD700'; // Gold color for the star
      ctx.fill();
      ctx.strokeStyle = '#FFA500'; // Orange stroke
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    function handleCanvasReady(event: CustomEvent) {
      infiniteCanvas = event.detail;
      console.log('Canvas ready:', infiniteCanvas);
    }
  
  </script>
  

    <InfiniteCanvasWrapper 
    bind:this={canvasRef}
    width={1800} 
    height={1800}
    config={{ rotationEnabled: true, greedyGestureHandling: true }}
    on:draw={handleDraw}
    on:transformationend={handleCanvasReady}
  />

<style>
</style>
