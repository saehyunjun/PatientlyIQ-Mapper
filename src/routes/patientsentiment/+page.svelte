<script lang="ts">
    import patientsentimentdata from '../data/PatientSentimentThree.json';
    import {
        Chart,
        Svg,
        Grid,
        Axis,
        Text
    } from 'layerchart';
    import { scaleLinear, scaleBand } from 'd3-scale';
    import StageRow from '$lib/components/StageRow.svelte';
    import SentimentLegend from '$lib/components/SentimentLegend.svelte';
    import SentimentLineChart from '$lib/components/SentimentLineChart.svelte';

    let currentTab = $state('summary');
    let isDrawerOpen = false;

    function toggleDrawer() {
        isDrawerOpen = !isDrawerOpen;
    }   

    // Sort the data by StageID to ensure proper order
    const sortedData = patientsentimentdata.sort((a, b) => parseInt(a.StageID) - parseInt(b.StageID));
    
    // Group data by stage
    const groupedByStage = sortedData.reduce((acc, item) => {
        const stage = item.Stage;
        if (!acc[stage]) {
            acc[stage] = [];
        }
        acc[stage].push({
            stage: item.Stage,
            stageId: parseInt(item.StageID),
            value: 1, // dummy value for the chart
            // Include sentiment and intensity data for the three factors
            patientSentiment: parseInt(item['PatientFactorsSentiment']),
            patientIntensity: parseInt(item['PatientFactorsIntensity']),
            careTeamSentiment: parseInt(item['CareTeamFactorsSentiment']),
            careTeamIntensity: parseInt(item['CareTeamFactorsIntensity']),
            diseaseSentiment: parseInt(item['DiseaseRelatedFactorsSentiment']),
            diseaseIntensity: parseInt(item['DiseaseRelatedFactorsIntensity']),
            steps: item.Steps,
            experience: item.Experience,
            'Patient Actions': item['PatientActions'],
            'Medical Intervention': item['MedicalIntervention'],
            'Pain Points': item['PainPoints'],
            'Bright Spots': item['BrightSpots'],
            'Relevant Quote': item['RelevantQuote']
        });
        return acc;
    }, {});

    // Convert grouped data to array format for the chart
    const chartData = Object.entries(groupedByStage).map(([stage, entries], index) => ({
        stage,
        entries,
        index,
        // Use the first entry for the main display (header info)
        ...entries[0]
    }));
    
    console.log('Grouped chart data:', chartData);

    // Define chart dimensions
    const margin = { top: 20, right: 500, bottom: 40, left: 100 }; // Increased right margin for circles
    const width = 1500; // Increased width to accommodate circles
    const height = 800;
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Create scales
    const yScale = scaleBand()
        .domain(chartData.map(d => d.stage))
        .range([0, innerHeight])
        .padding(0.1);

    // Since we're now using Tailwind grid positioning, we don't need xScale or xStart
    // The grid will handle the positioning automatically
</script>

<div class="bg-gray-100 rounded-lg p-5 min-h-screen">
    <div class="flex justify-between items-center mb-4">
        <h1 class="text-lg font-bold text-gray-800">Patient Journey Visualization</h1>
        <a 
            href="/patientsentiment/serpent" 
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
            View Serpent Chart
        </a>
    </div>

    <!-- Sentiment Line Chart -->
    <div class="mb-8">
        <SentimentLineChart data={chartData} />
    </div>

    <!-- Render each stage row using the StageRow component -->
    {#each chartData as item, i}
        <StageRow {item} {yScale} {innerWidth} xStart={0} index={i} />
    {/each}
</div>

<style>
    :global(.layerchart-axis text) {
        font-size: 8px;
        fill: #666;
    }
</style>