<script lang="ts">
    import { onMount } from 'svelte';
    import { scaleLinear, scaleBand } from 'd3-scale';

    export let data: any[];

    let svgElement: SVGSVGElement;
    let chartContainer: HTMLDivElement;
    let scrollContainer: HTMLDivElement;

    // Color spectrum for sentiment (-10 to 10) - same as StageRow
    const spectrum10 = [
        '#A12121', // -10 to -8: Extremely Negative
        '#F66964', // -7 to -6: Very Negative
        '#FB8C7F', // -5 to -4: Negative
        '#FEAC99', // -3 to -2: Somewhat Negative
        '#FFCBB4', // -1 to 0: Slightly Negative
        '#ECD8BA', // 1 to 2: Neutral
        '#C6D4AA', // 3 to 4: Slightly Positive
        '#9DCF9A', // 5 to 6: Somewhat Positive
        '#6DC98B', // 7 to 8: Positive
        '#17C37B'  // 9 to 10: Extremely Positive
    ];

    // Function to get color based on sentiment (-10 to 10) - same as StageRow
    function getSentimentColor(sentiment: number): string {
        const clampedSentiment = Math.max(-10, Math.min(10, sentiment));
        const index = Math.round((clampedSentiment + 10) / 2);
        const clampedIndex = Math.max(0, Math.min(9, index));
        return spectrum10[clampedIndex];
    }

    // Function to get circle size based on intensity (0-5) - same as StageRow
    function getCircleSize(intensity: number): number {
        return 10 + (intensity / 5) * 40;
    }

    // Function to get sentiment description - same as StageRow
    function getSentimentDescription(sentiment: number): string {
        if (sentiment >= -10 && sentiment <= -8) return "Extremely Negative";
        if (sentiment >= -7 && sentiment <= -6) return "Very Negative";
        if (sentiment >= -5 && sentiment <= -4) return "Negative";
        if (sentiment >= -3 && sentiment <= -2) return "Somewhat Negative";
        if (sentiment >= -1 && sentiment <= 0) return "Slightly Negative";
        if (sentiment >= 1 && sentiment <= 2) return "Neutral";
        if (sentiment >= 3 && sentiment <= 4) return "Slightly Positive";
        if (sentiment >= 5 && sentiment <= 6) return "Somewhat Positive";
        if (sentiment >= 7 && sentiment <= 8) return "Positive";
        if (sentiment >= 9 && sentiment <= 10) return "Extremely Positive";
        return "Unknown";
    }

    // Function to get intensity description - same as StageRow
    function getIntensityDescription(intensity: number): string {
        if (intensity === 0) return "Very Mild";
        if (intensity === 1) return "Mild";
        if (intensity === 2) return "Moderate";
        if (intensity == 3 ) return "Moderate";
        if (intensity == 4 ) return "Intense";
        if (intensity == 5 ) return "Very Intense";
        return "Unknown";
    }

    // Function to calculate overall score from the three categories - same as StageRow
    function calculateOverallScore(item: any): { sentiment: number, intensity: number } {
        // Handle both old and new data structures
        const patientSentiment = item.patientSentiment || item.PatientFactorsSentiment || 0;
        const patientIntensity = item.patientIntensity || item.PatientFactorsIntensity || 0;
        const careTeamSentiment = item.careTeamSentiment || item.CareTeamFactorsSentiment || 0;
        const careTeamIntensity = item.careTeamIntensity || item.CareTeamFactorsIntensity || 0;
        const diseaseSentiment = item.diseaseSentiment || item.DiseaseRelatedFactorsSentiment || 0;
        const diseaseIntensity = item.diseaseIntensity || item.DiseaseRelatedFactorsIntensity || 0;
        
        const patientWeighted = patientSentiment * patientIntensity;
        const careTeamWeighted = careTeamSentiment * careTeamIntensity;
        const diseaseWeighted = diseaseSentiment * diseaseIntensity;
        
        const totalIntensity = patientIntensity + careTeamIntensity + diseaseIntensity;
        
        const overallSentiment = totalIntensity > 0 
            ? (patientWeighted + careTeamWeighted + diseaseWeighted) / totalIntensity
            : 0;
        
        const overallIntensity = totalIntensity / 3;
        
        return {
            sentiment: Math.round(overallSentiment * 10) / 10,
            intensity: Math.round(overallIntensity * 10) / 10
        };
    }

    let chartData: any[] = [];
    let xScale: any;
    let yScale: any;
    let linePath: string = '';
    let margin: any = { top: 40, right: 40, bottom: 80, left: 120 };
    let chartHeight: number = 400;
    let chartWidth: number = 900;
    let innerWidth: number = 0;
    let innerHeight: number = 0;

    // Reactive statement to ensure chart dimensions are available
    $: if (chartData.length > 0 && chartWidth > 0) {
        innerWidth = chartWidth - margin.left - margin.right;
        innerHeight = chartHeight - margin.top - margin.bottom;
    }

    // Reactive statement to update chart when data changes
    $: if (data && data.length > 0) {
        console.log('Data received:', data.length, 'entries');
        chartData = data.map((item, index) => {
            const overallScore = calculateOverallScore(item);
            return {
                ...item,
                index,
                overallSentiment: overallScore.sentiment,
                overallIntensity: overallScore.intensity
            };
        });
        console.log('Chart data processed:', chartData.length, 'entries');
        
        // Update chart dimensions after data change
        setTimeout(() => {
            updateChartDimensions();
        }, 0);
    }

    onMount(() => {
        // Add resize listener for responsive behavior
        const resizeObserver = new ResizeObserver(() => {
            updateChartDimensions();
        });
        
        if (chartContainer) {
            resizeObserver.observe(chartContainer);
        }

        return () => {
            resizeObserver.disconnect();
        };
    });

    function updateChartDimensions() {
        if (!chartContainer) return;

        console.log('Updating chart dimensions with', chartData.length, 'data points');

        // Chart dimensions
        margin = { top: 40, right: 80, bottom: 120, left: 100 }; // Increased bottom margin for labels
        
        // Use container width or minimum width for small screens
        const containerWidth = chartContainer.clientWidth;
        chartWidth = Math.max(containerWidth, 600); // Minimum width of 600px
        
        // Calculate chart height based on data points for better readability
        const minHeight = 400;
        const heightPerPoint = 8; // Reduced height per data point since we have more points
        chartHeight = Math.max(minHeight, chartData.length * heightPerPoint);
        
        // Calculate inner dimensions
        innerWidth = chartWidth - margin.left - margin.right;
        innerHeight = chartHeight - margin.top - margin.bottom;
        
        console.log('Chart dimensions:', { chartWidth, chartHeight, innerWidth, innerHeight });
        
        // Create scales
        xScale = scaleLinear()
            .domain([0, chartData.length - 1])
            .range([0, innerWidth]);

        yScale = scaleLinear()
            .domain([-10, 10])
            .range([innerHeight, 0]);

        // Create line path
        const linePoints = chartData.map((d, i) => [xScale(i), yScale(d.overallSentiment)]);
        linePath = `M ${linePoints.map(p => p.join(',')).join(' L ')}`;

        // Update SVG dimensions
        if (svgElement) {
            svgElement.setAttribute('width', chartWidth.toString());
            svgElement.setAttribute('height', chartHeight.toString());
        }
        
        console.log('Chart updated with', chartData.length, 'data points');
    }
</script>

<div bind:this={chartContainer} class="w-full">
    <h3 class="text-lg font-semibold text-gray-800 mb-4">Sentiment Progression</h3>
    
    <!-- Scrollable container for the chart -->
    <div 
        bind:this={scrollContainer}
        class="border border-gray-200 rounded-lg overflow-auto bg-white"
        style="max-height: 80vh; max-width: 100%;"
    >
        <svg bind:this={svgElement} class="w-full" style="min-width: {chartWidth}px; min-height: {chartHeight}px;">
            <defs>
                <!-- Gradient for the line that follows sentiment colors -->
                <linearGradient id="lineGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" style="stop-color:#A12121;stop-opacity:1" /> <!-- Negative (red) -->
                    <stop offset="25%" style="stop-color:#F66964;stop-opacity:1" /> <!-- Very Negative -->
                    <stop offset="50%" style="stop-color:#ECD8BA;stop-opacity:1" /> <!-- Neutral (beige) -->
                    <stop offset="75%" style="stop-color:#6DC98B;stop-opacity:1" /> <!-- Positive (green) -->
                    <stop offset="100%" style="stop-color:#17C37B;stop-opacity:1" /> <!-- Extremely Positive (bright green) -->
                </linearGradient>
            </defs>
            
            <!-- Grid lines -->
            <g class="grid-lines" style="transform: translate({margin.left}px, {margin.top}px)">
                {#if yScale && innerWidth > 0}
                    {#each Array.from({length: 9}, (_, i) => i) as i}
                        {@const y = yScale(-10 + i * 2.5)}
                        <line 
                            x1="0" 
                            y1={y} 
                            x2={innerWidth} 
                            y2={y} 
                            stroke="#E5E7EB" 
                            stroke-width="1" 
                            stroke-dasharray="2,5"
                        />
                    {/each}
                {/if}
            </g>

            <!-- Y-axis labels -->
            <g class="y-axis-labels" style="transform: translate({margin.left - 20}px, {margin.top}px)">
                {#if yScale && innerHeight > 0}
                    <text x="0" y={yScale(9)} text-anchor="end" dominant-baseline="middle" class="text-2xs font-medium text-slate-500">Positive</text>
                    <text x="0" y={yScale(0)} text-anchor="end" dominant-baseline="middle" class="text-2xs font-medium text-slate-500">Neutral</text>
                    <text x="0" y={yScale(-9)} text-anchor="end" dominant-baseline="middle" class="text-2xs font-medium text-slate-500">Negative</text>
                {/if}
            </g>

            <!-- X-axis entry labels -->
            <g class="x-axis-labels" style="transform: translate({margin.left}px, {chartHeight - 40}px)">
                {#if xScale && chartData.length > 0}
                    {#each chartData as item, i}
                        {@const x = xScale(i)}
                        <!-- Only show labels for every 3rd entry to avoid overcrowding -->
                        {#if i % 3 === 0 || i === chartData.length - 1}
                            <text 
                                x={x} 
                                y="0" 
                                text-anchor="middle" 
                                class="text-2xs font-medium text-gray-700"
                            >
                                {item.StageID}
                            </text>
                            
                            <!-- Stage divider line -->
                            <line 
                                x1={x} 
                                y1="-5" 
                                x2={x} 
                                y2="-15" 
                                stroke="#94A3B8" 
                                stroke-width="1" 
                                stroke-dasharray="2,2"
                            />
                        {/if}
                    {/each}
                {/if}
            </g>

            <!-- Main line -->
            {#if linePath && innerWidth > 0}
                <path 
                    d={linePath} 
                    fill="none" 
                    stroke="url(#lineGradient)" 
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    style="transform: translate({margin.left}px, {margin.top}px)"
                />
            {/if}

            <!-- Data points (circles) -->
            {#if xScale && yScale && chartData.length > 0}
                <!-- Debug info -->
                        <!-- Blurred background circle -->
                        <circle 
                            cx="0" 
                            cy="0" 
                            r={radius} 
                            fill={color}
                            opacity="0.3"
                            filter="blur(12px)"
                        />
                        <!-- Main circle -->
                        <circle 
                            cx="0" 
                            cy="0" 
                            r={radius} 
                            fill={color}
                            class="cursor-pointer"
                        />
                        
                        <!-- Tooltip -->
                        <foreignObject 
                            x="-100" 
                            y="-80" 
                            width="240" 
                            height="500"
                            class="opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50"
                        >
                            <div class="bg-slate-900 text-white text-xs p-3 rounded-lg shadow-lg">
                                <div class="text-center mb-2">
                                    <div class="font-medium text-white">{item.stage}</div>
                                    <div class="text-slate-300 text-2xs">{item.StageID}</div>
                                </div>
                                
                                <!-- Patient Factors -->
                                <div class="mb-2">
                                    <div class="font-medium text-blue-300">Patient Factors</div>
                                    <div class="text-slate-300">
                                        Sentiment: {getSentimentDescription(item.patientSentiment || item.PatientFactorsSentiment)} ({item.patientSentiment || item.PatientFactorsSentiment})
                                    </div>
                                    <div class="text-slate-300">
                                        Intensity: {getIntensityDescription(item.patientIntensity || item.PatientFactorsIntensity)} ({item.patientIntensity || item.PatientFactorsIntensity})
                                    </div>
                                </div>
                                
                                <!-- Care Team Factors -->
                                <div class="mb-2">
                                    <div class="font-medium text-green-300">Care Team Factors</div>
                                    <div class="text-slate-300">
                                        Sentiment: {getSentimentDescription(item.careTeamSentiment || item.CareTeamFactorsSentiment)} ({item.careTeamSentiment || item.CareTeamFactorsSentiment})
                                    </div>
                                    <div class="text-slate-300">
                                        Intensity: {getIntensityDescription(item.careTeamIntensity || item.CareTeamFactorsIntensity)} ({item.careTeamIntensity || item.CareTeamFactorsIntensity})
                                    </div>
                                </div>
                                
                                <!-- Disease Factors -->
                                <div class="mb-2">
                                    <div class="font-medium text-purple-300">Disease Factors</div>
                                    <div class="text-slate-300">
                                        Sentiment: {getSentimentDescription(item.diseaseSentiment || item.DiseaseRelatedFactorsSentiment)} ({item.diseaseSentiment || item.DiseaseRelatedFactorsSentiment})
                                    </div>
                                    <div class="text-slate-300">
                                        Intensity: {getIntensityDescription(item.diseaseIntensity || item.DiseaseRelatedFactorsIntensity)} ({item.diseaseIntensity || item.DiseaseRelatedFactorsIntensity})
                                    </div>
                                </div>
                                
                                <!-- Overall Score -->
                                <div class="border-t border-slate-700 pt-2">
                                    <div class="font-medium text-yellow-300">Overall Score</div>
                                    <div class="text-slate-300">
                                        Sentiment: {getSentimentDescription(item.overallSentiment)} ({item.overallSentiment})
                                    </div>
                                    <div class="text-slate-300">
                                        Intensity: {getIntensityDescription(item.overallIntensity)} ({item.overallIntensity})
                                    </div>
                                </div>
                            </div>
                        </foreignObject>
            {/if}
        </svg>
    </div>
</div>

<style>
    .grid-lines line {
        vector-effect: non-scaling-stroke;
    }
    
    .data-point {
        transition: all 0.2s ease;
    }
    
    .data-point:hover {
        transform: scale(1.1);
    }

    /* Custom scrollbar styling */
    :global(.overflow-auto::-webkit-scrollbar) {
        width: 8px;
        height: 8px;
    }

    :global(.overflow-auto::-webkit-scrollbar-track) {
        background: #f1f5f9;
        border-radius: 4px;
    }

    :global(.overflow-auto::-webkit-scrollbar-thumb) {
        background: #cbd5e1;
        border-radius: 4px;
    }

    :global(.overflow-auto::-webkit-scrollbar-thumb:hover) {
        background: #94a3b8;
    }
</style>
