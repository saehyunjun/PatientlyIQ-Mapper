<script lang="ts">
    import { onMount } from 'svelte';
    
    export let data: any[] = [];
    export let width: number = 800;
    export let height: number = 800;
    
    let svg: SVGSVGElement;
    
    // Chart configuration
    const margin = { top: 40, right: 40, bottom: 40, left: 40 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;
    const centerX = innerWidth / 2;
    const centerY = innerHeight / 2;
    
    // Spiral configuration
    const start = 0;
    const end = 2.25; // Number of full rotations
    const numSpirals = 4; // Number of spiral arms
    const r = Math.min(innerWidth, innerHeight) / 2 - 80;
    
    // Function to get color based on sentiment (-10 to 10) - same as StageRow
    function getSentimentColor(sentiment: number): string {
        // Normalize sentiment from -10 to 10 to 0 to 1
        const normalized = (sentiment + 10) / 20;
        
        // Create color gradient from dark red to bright green
        if (normalized <= 0.5) {
            // Red to yellow (negative to neutral)
            const intensity = normalized * 2;
            const red = 255;
            const green = Math.round(255 * intensity);
            const blue = 0;
            return `rgb(${red}, ${green}, ${blue})`;
        } else {
            // Yellow to green (neutral to positive)
            const intensity = (normalized - 0.5) * 2;
            const red = Math.round(255 * (1 - intensity));
            const green = 255;
            const blue = 0;
            return `rgb(${red}, ${green}, ${blue})`;
        }
    }
    
    // Function to get pastel color for patient factors
    function getPatientColor(sentiment: number): string {
        const normalized = (sentiment + 10) / 20;
        
        if (normalized <= 0.5) {
            // Pastel red to pastel yellow
            const intensity = normalized * 2;
            const red = 255;
            const green = Math.round(200 + 55 * intensity);
            const blue = Math.round(200 + 55 * intensity);
            return `rgb(${red}, ${green}, ${blue})`;
        } else {
            // Pastel yellow to pastel green
            const intensity = (normalized - 0.5) * 2;
            const red = Math.round(255 - 55 * intensity);
            const green = 255;
            const blue = Math.round(200 + 55 * intensity);
            return `rgb(${red}, ${green}, ${blue})`;
        }
    }
    
    // Function to get earthy color for disease factors
    function getDiseaseColor(sentiment: number): string {
        const normalized = (sentiment + 10) / 20;
        
        // Use the earthy color palette from the screenshot
        const colors = [
            '#702917', // Dark Reddish Brown
            '#C94500', // Burnt Orange
            '#EE7A02', // Vibrant Orange
            '#FFA91E', // Golden Yellow/Orange
            '#5A6F1A', // Olive Green
            '#363E0A'  // Dark Olive Green/Brown
        ];
        
        const colorIndex = Math.floor(normalized * (colors.length - 1));
        const color1 = colors[colorIndex];
        const color2 = colors[Math.min(colorIndex + 1, colors.length - 1)];
        
        // Interpolate between colors
        const localNormalized = (normalized * (colors.length - 1)) - colorIndex;
        
        // Simple interpolation
        return localNormalized < 0.5 ? color1 : color2;
    }
    
    // Generate spiral path points
    function generateSpiralPath() {
        const points = [];
        const numPoints = 1000;
        for (let i = 0; i <= numPoints; i++) {
            const t = start + (end - start) * (i / numPoints);
            const radius = 40 + (r - 40) * (t / end);
            const angle = numSpirals * Math.PI * t - Math.PI / 2; // Start from top
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);
            points.push({ x, y, t, radius, angle });
        }
        return points;
    }
    
    // Get position along spiral for a given stage index
    function getSpiralPosition(index: number, totalStages: number) {
        if (totalStages <= 1) {
            return { x: centerX, y: centerY, angle: 0, radius: 40, t: 0 };
        }
        
        // Map stage index to spiral parameter t
        const t = start + (end - start) * (index / (totalStages - 1));
        const radius = 40 + (r - 40) * (t / end);
        const angle = numSpirals * Math.PI * t - Math.PI / 2;
        
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        
        return { x, y, angle, radius, t };
    }
    
    function getBarHeight(intensity: number, maxIntensity: number = 5): number {
        return Math.max((intensity / maxIntensity) * 30, 2); // Max height of 30px
    }
    
    // Generate spiral path for SVG
    $: spiralPoints = generateSpiralPath();
    $: spiralPath = spiralPoints.length > 0 ? 
        `M ${spiralPoints.map(p => `${p.x},${p.y}`).join(' L ')}` : '';
    
    // Process chart data
    $: chartData = data && data.length > 0 ? data.map((item, index) => {
        const position = getSpiralPosition(index, data.length);
        return {
            ...item,
            ...position,
            patientBarHeight: getBarHeight(item.patientIntensity || 0),
            careTeamBarHeight: getBarHeight(item.careTeamIntensity || 0),
            diseaseBarHeight: getBarHeight(item.diseaseIntensity || 0)
        };
    }) : [];
    
    console.log('SerpentChart data:', data);
    console.log('SerpentChart chartData:', chartData);
</script>

<div class="serpent-chart-container">
    <svg 
        bind:this={svg}
        {width} 
        {height}
        class="w-full h-full"
        viewBox="0 0 {width} {height}"
    >
        <!-- Stage circles along spiral (under the stroke) -->
        {#each chartData as item, i}
            <g transform="translate({item.x}, {item.y})">
                <!-- Single circle with gradient blend -->
                <defs>
                    <radialGradient id="gradient-{item.stageId}" cx="50%" cy="30%" r="70%">
                        <!-- Patient factors - top center -->
                        <stop offset="0%" stop-color={getPatientColor(item.patientSentiment || 0)} />
                        <!-- Care team factors - bottom right -->
                        <stop offset="50%" stop-color={getSentimentColor(item.careTeamSentiment || 0)} />
                        <!-- Disease factors - bottom left -->
                        <stop offset="100%" stop-color={getDiseaseColor(item.diseaseSentiment || 0)} />
                    </radialGradient>
                </defs>
                
                <!-- Calculate overall intensity for circle size -->
                <circle 
                    cx="0" 
                    cy="0" 
                    r={Math.max((item.patientIntensity + item.careTeamIntensity + item.diseaseIntensity) / 3 * 3, 5)}
                    fill="url(#gradient-{item.stageId})"
                    opacity="1"
                />
            </g>
        {/each}
        
        <!-- Spiral path (on top of circles) -->
        <path 
            d={spiralPath}
            fill="none"
            stroke="#6b7280"
            stroke-width="1"
            opacity=".5"
            id="spiral-path"
        />
        
        <!-- Text labels following the spiral curve -->
        {#each chartData as item, i}
            <text class="text-sm font-medium fill-gray-700">
                <textPath href="#spiral-path" startOffset="{((item.t / end) * 100)}%" dy="-10">
                    {item.stage}
                </textPath>
            </text>
        {/each}
        
        <!-- Legend -->
        <g transform="translate(20, 20)">
            
            <!-- Color scheme legend -->
            <g transform="translate(0, 20)">
                <text x="0" y="0" class="text-xs font-semibold fill-gray-700">Color Schemes:</text>
                <circle cx="6" cy="8" r="4" fill="rgb(255, 200, 200)" opacity="0.9"/>
                <text x="15" y="12" class="text-xs fill-gray-600">Patient (Pastel)</text>
                <circle cx="70" cy="8" r="4" fill="rgb(255, 0, 0)" opacity="0.8"/>
                <text x="85" y="12" class="text-xs fill-gray-600">Care Team</text>
                <circle cx="140" cy="8" r="4" fill="#702917" opacity="0.7"/>
                <text x="155" y="12" class="text-xs fill-gray-600">Disease (Earthy)</text>
            </g>
            
            <!-- Gradient explanation -->
            <g transform="translate(0, 40)">
                <text x="0" y="0" class="text-xs font-semibold fill-gray-700">Gradient Blend:</text>
                <text x="0" y="12" class="text-xs fill-gray-600">Top-Center = Patient | Bottom-Right = Care Team | Bottom-Left = Disease</text>
                <text x="0" y="24" class="text-xs fill-gray-600">Size = Overall Intensity | Colors = Sentiment Blend</text>
            </g>
        </g>
        
        <!-- Center title -->
        <text 
            x={centerX} 
            y={centerY - r - 20} 
            text-anchor="middle"
            class="text-lg font-bold fill-gray-800"
        >
            Patient Journey Stages
        </text>
    </svg>
</div>

<style>
    .serpent-chart-container {
        @apply bg-white rounded-lg shadow-lg p-4;
    }
</style>
