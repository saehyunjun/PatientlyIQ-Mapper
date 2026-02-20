<script lang="ts">
  import { onMount, tick, createEventDispatcher, onDestroy } from 'svelte';
  import InfiniteCanvas from 'ef-infinite-canvas';
  import type { InfiniteCanvas as InfiniteCanvasType, Config } from 'ef-infinite-canvas';

  // Props
  export let width = 1200;
  export let height = 800;
  export let className = '';
  export let config: Partial<Config> = {};
  
  // State
  let isTouchDevice = false;
  let initialized = false;
  let isDragging = false;
  
  // Refs
  let container: HTMLDivElement;
  let canvas: HTMLCanvasElement;
  let infiniteCanvas: InfiniteCanvasType | null;
  
  // Event dispatcher
  const dispatch = createEventDispatcher();
  
  // Default configuration
  const defaultConfig: Partial<Config> = {
    rotationEnabled: true,
    greedyGestureHandling: true,
    units: InfiniteCanvas.CANVAS_UNITS
  };
  
  // Merge user config with defaults
  $: mergedConfig = { ...defaultConfig, ...config };
  
  // Navigation control functions - exported for external use
  export function zoomIn() {
    // Note: ef-infinite-canvas handles zoom through user interactions
    // This function is kept for API compatibility but doesn't programmatically change zoom
    console.log('Zoom in - use mouse wheel or pinch gestures to zoom');
  }

  export function zoomOut() {
    // Note: ef-infinite-canvas handles zoom through user interactions
    // This function is kept for API compatibility but doesn't programmatically change zoom
    console.log('Zoom out - use mouse wheel or pinch gestures to zoom');
  }

  export function resetView() {
    // Note: ef-infinite-canvas doesn't support programmatic view reset
    // This function is kept for API compatibility
    console.log('Reset view - ef-infinite-canvas manages view state automatically');
  }

  export function rotateClockwise() {
    // Note: ef-infinite-canvas doesn't support programmatic rotation
    // This function is kept for API compatibility
    console.log('Rotate clockwise - ef-infinite-canvas manages rotation automatically');
  }

  export function rotateCounterClockwise() {
    // Note: ef-infinite-canvas doesn't support programmatic rotation
    // This function is kept for API compatibility
    console.log('Rotate counter-clockwise - ef-infinite-canvas manages rotation automatically');
  }

  // Get the canvas context for drawing
  export function getContext() {
    return infiniteCanvas?.getContext('2d') || null;
  }

  // Get current transformation (read-only)
  export function getTransformation() {
    return infiniteCanvas?.transformation || null;
  }

  // Note: setTransformation is not supported by ef-infinite-canvas
  // The library manages transformations internally based on user interactions

  // Update dimensions when container size changes
  function updateDimensions() {
    if (container && canvas) {
      const rect = container.getBoundingClientRect();
      const isMobile = window.innerWidth < 768;
      
      // Get the parent container's dimensions
      const parentHeight = container.parentElement ? container.parentElement.getBoundingClientRect().height : window.innerHeight;
      
      // Set width based on container width
      width = rect.width || width;
      
      // Set height with a minimum value to prevent shrinking too much
      if (isMobile) {
        // On mobile, use 80vh as minimum height
        height = Math.max(parentHeight, window.innerHeight * 0.8) || height;
      } else {
        // On desktop, use parent height with a minimum of 60vh
        height = Math.max(parentHeight, window.innerHeight * 0.6) || height;
      }
      
      // Update canvas dimensions
      canvas.width = width;
      canvas.height = height;
      
      console.log("Container dimensions:", width, height, "isMobile:", isMobile, "parentHeight:", parentHeight);
    }
  }

  // Initialize the infinite canvas
  async function initializeCanvas() {
    if (!canvas || initialized) return;
    
    try {
      console.log("Initializing InfiniteCanvasWrapper with ef-infinite-canvas");
      
      // Update dimensions based on container
      updateDimensions();
      
      // Create the infinite canvas instance
      infiniteCanvas = new InfiniteCanvas(canvas, mergedConfig);
      
      // Set up event listeners
      if (infiniteCanvas) {
        infiniteCanvas.ontransformationstart = (event) => {
          isDragging = true;
          dispatch('transformationstart', event);
        };
        
        infiniteCanvas.ontransformationchange = (event) => {
          dispatch('transformationchange', event);
        };
        
        infiniteCanvas.ontransformationend = (event) => {
          isDragging = false;
          dispatch('transformationend', event);
        };
        
        infiniteCanvas.ondraw = (event) => {
          dispatch('draw', event);
        };
      }
      
      // Note: ef-infinite-canvas manages the initial view automatically
      // No need to set transformation manually
      
      initialized = true;
      
      // Force a Svelte update to ensure the slot content renders
      await tick();
      
      console.log("InfiniteCanvas initialized successfully");
    } catch (error) {
      console.error("Error initializing InfiniteCanvasWrapper:", error);
    }
  }

  // Handle wheel events to prevent page scrolling
  function handleWheel(event: WheelEvent) {
    // Prevent the default scrolling behavior
    event.preventDefault();
  }

  onMount(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') return;
    
    if (!canvas) {
      console.error("Canvas element not available");
      return;
    }
    
    // Check if we're on a touch device
    isTouchDevice = 'ontouchstart' in window || 
                  navigator.maxTouchPoints > 0 ||
                  (navigator as any).msMaxTouchPoints > 0;
    
    console.log("InfiniteCanvasWrapper mounted, isTouchDevice:", isTouchDevice);
    
    // Initialize the canvas
    initializeCanvas();
    
    // Add wheel event handler to prevent page scrolling
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }
    
    // Add resize observer
    if (container && typeof ResizeObserver !== 'undefined') {
      let prevWidth = width;
      let prevHeight = height;
      
      const resizeObserver = new ResizeObserver(() => {
        const oldWidth = width;
        const oldHeight = height;
        
        updateDimensions();
        
        // If size changed significantly (over 20%), adjust the view
        const widthChange = Math.abs(width - prevWidth) / prevWidth;
        const heightChange = Math.abs(height - prevHeight) / prevHeight;
        
        if (widthChange > 0.2 || heightChange > 0.2) {
          console.log("Significant size change detected, resetting view");
          // Reset view with current scale
          setTimeout(() => {
            resetView();
          }, 100);
          
          // Update previous dimensions
          prevWidth = width;
          prevHeight = height;
        }
      });
      
      resizeObserver.observe(container);
      
      return () => {
        resizeObserver.disconnect();
      };
    }
  });

  onDestroy(() => {
    // Clean up event listeners
    if (container) {
      container.removeEventListener('wheel', handleWheel);
    }
  });

  // Update dimensions when container is available
  $: if (container && !initialized) {
    updateDimensions();
    initializeCanvas();
  }

  // Re-initialize when config changes
  $: if (mergedConfig && initialized) {
    // Recreate the infinite canvas with new config
    if (canvas) {
      initialized = false;
      infiniteCanvas = null;
      setTimeout(() => {
        initializeCanvas();
      }, 100);
    }
  }
</script>

<div 
  bind:this={container} 
  class="infinite-canvas-container {className} bg-slate-950" 
  style="width: 100%; height: 100%; position: relative; overflow: hidden; touch-action: none; -webkit-overflow-scrolling: none;"
>
  <!-- Canvas element for infinite canvas -->
  <canvas 
    bind:this={canvas} 
    {width} 
    {height}
    class="infinite-canvas"
    class:grabbing={isDragging}
    style="display: block; touch-action: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; pointer-events: all;"
    data-touch-device={isTouchDevice}
  ></canvas>
  
  <!-- Slot for additional content -->
  <slot {infiniteCanvas} {getContext} {getTransformation} />
</div>

<style>
  :global(.infinite-canvas-container) {
    width: 100%;
    height: 100%;
    z-index: 0;
    touch-action: none;
    -webkit-user-select: none;
    user-select: none;
  }
  
  .infinite-canvas {
    cursor: grab;
  }
  
  .infinite-canvas.grabbing {
    cursor: grabbing;
  }
  
  /* Ensure the canvas fills parent container and position controls for mobile */
  @media (max-width: 768px) {
    /* Mobile-specific styles */
    :global(.infinite-canvas-container canvas) {
      touch-action: none !important;
    }
  }
</style>
