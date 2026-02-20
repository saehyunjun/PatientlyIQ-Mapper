<script lang="ts">
import { 
    User,
    Hospital,
    HeartHalf,
    CaretLeft,
    CaretRight
} from 'phosphor-svelte';
import { onMount } from 'svelte';
import { fade } from 'svelte/transition';

export let item: any;
export let yScale: any;
export let innerWidth: number;
export let xStart: number;
export let index: number;

// Carousel state for multiple entries
let currentEntryIndex = 0;
let carouselElement: HTMLElement;

// Function to calculate overall sentiment for a step entry
function calculateStepSentiment(entry: any): number {
    const patientSentiment = parseFloat(entry.PatientFactorsSentiment || entry.patientSentiment || 0);
    const careTeamSentiment = parseFloat(entry.CareTeamFactorsSentiment || entry.careTeamSentiment || 0);
    const diseaseSentiment = parseFloat(entry.DiseaseRelatedFactorsSentiment || entry.diseaseSentiment || 0);
    
    // Simple average of the three sentiment scores
    return (patientSentiment + careTeamSentiment + diseaseSentiment) / 3;
}

// Function to extract quotes and create dedicated quote entries
function createQuoteEntries(entries: any[]): Array<any> {
    const allEntries: Array<any> = [];
    
    entries.forEach((entry, index) => {
        // Add the original step entry
        allEntries.push({
            ...entry,
            type: 'step',
            originalIndex: index
        });
        
        // If there's a quote, create a dedicated quote entry
        const quote = entry.RelevantQuote || entry['Relevant Quote'];
        if (quote && quote.trim() !== '') {
            allEntries.push({
                type: 'quote',
                quote: quote,
                stage: entry.Stage || entry.stage,
                stepId: entry.StageID || entry.stageId || `step-${index}`,
                originalIndex: index,
                // Use the step's sentiment for the quote
                sentiment: calculateStepSentiment(entry)
            });
        }
    });
    
    return allEntries;
}

// Get all entries including quotes
$: allEntries = item.entries ? createQuoteEntries(item.entries) : [item];
$: totalEntries = allEntries.length;

// Get the current entry data
$: currentEntry = allEntries[currentEntryIndex] || item;
$: isQuoteEntry = currentEntry.type === 'quote';

// Handle both old and new data structures
$: patientSentiment = currentEntry.patientSentiment || currentEntry.PatientFactorsSentiment || 0;
$: patientIntensity = currentEntry.patientIntensity || currentEntry.PatientFactorsIntensity || 0;
$: careTeamSentiment = currentEntry.careTeamSentiment || currentEntry.CareTeamFactorsSentiment || 0;
$: careTeamIntensity = currentEntry.careTeamIntensity || currentEntry.CareTeamFactorsIntensity || 0;
$: diseaseSentiment = currentEntry.diseaseSentiment || currentEntry.DiseaseRelatedFactorsSentiment || 0;
$: diseaseIntensity = currentEntry.diseaseIntensity || currentEntry.DiseaseRelatedFactorsIntensity || 0;

// Carousel navigation functions
function nextEntry() {
    if (totalEntries > 1) {
        currentEntryIndex = (currentEntryIndex + 1) % totalEntries;
    }
}

function prevEntry() {
    if (totalEntries > 1) {
        currentEntryIndex = (currentEntryIndex - 1 + totalEntries) % totalEntries;
    }
}

// Color spectrum for sentiment (-10 to 10)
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

// Function to get color based on sentiment (-10 to 10)
function getSentimentColor(sentiment: number): string {
    // Clamp sentiment to -10 to 10 range
    const clampedSentiment = Math.max(-10, Math.min(10, sentiment));
    
    // Map sentiment to spectrum index (0-9)
    // -10 maps to 0, 10 maps to 9
    const index = Math.round((clampedSentiment + 10) / 2);
    
    // Ensure index is within bounds
    const clampedIndex = Math.max(0, Math.min(9, index));
    
    return spectrum10[clampedIndex];
}

// Function to get 50% opacity color for step bars
function getStepBarColor(sentiment: number): string {
    const baseColor = getSentimentColor(sentiment);
    // Convert hex to rgba with 50% opacity
    const r = parseInt(baseColor.slice(1, 3), 16);
    const g = parseInt(baseColor.slice(3, 5), 16);
    const b = parseInt(baseColor.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, 0.5)`;
}

// Function to get circle size based on intensity (0-5)
function getCircleSize(intensity: number): number {
    // Scale intensity from 0-5 to 20-80 pixels (larger range)
    return 20 + (intensity / 5) * 60;
}

// Function to get sentiment description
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

// Function to get intensity description
function getIntensityDescription(intensity: number): string {
    if (intensity === 0) return "Very Mild";
    if (intensity === 1) return "Mild";
    if (intensity === 2) return "Moderate";
    if (intensity == 3 ) return "Moderate";
    if (intensity == 4 ) return "Intense";
    if (intensity == 5 ) return "Very Intense";
    return "Unknown";
}

// Function to calculate overall score from the three categories
function calculateOverallScore(entry: any): { sentiment: number, intensity: number } {
    // Handle both old and new data structures
    const patientSentiment = entry.patientSentiment || entry.PatientFactorsSentiment || 0;
    const patientIntensity = entry.patientIntensity || entry.PatientFactorsIntensity || 0;
    const careTeamSentiment = entry.careTeamSentiment || entry.CareTeamFactorsSentiment || 0;
    const careTeamIntensity = entry.careTeamIntensity || entry.CareTeamFactorsIntensity || 0;
    const diseaseSentiment = entry.diseaseSentiment || entry.DiseaseRelatedFactorsSentiment || 0;
    const diseaseIntensity = entry.diseaseIntensity || entry.DiseaseRelatedFactorsIntensity || 0;
    
    // Weight the sentiment scores by their intensity
    const patientWeighted = patientSentiment * patientIntensity;
    const careTeamWeighted = careTeamSentiment * careTeamIntensity;
    const diseaseWeighted = diseaseSentiment * diseaseIntensity;
    
    // Sum of all intensities for normalization
    const totalIntensity = patientIntensity + careTeamIntensity + diseaseIntensity;
    
    // Calculate weighted average sentiment
    const overallSentiment = totalIntensity > 0 
        ? (patientWeighted + careTeamWeighted + diseaseWeighted) / totalIntensity
        : 0;
    
    // Overall intensity as average of the three
    const overallIntensity = totalIntensity / 3;
    
    return {
        sentiment: Math.round(overallSentiment * 10) / 10, // Round to 1 decimal place
        intensity: Math.round(overallIntensity * 10) / 10
    };
}

// Calculate positions and scores
$: yPos = yScale(item.stage) + yScale.bandwidth();
$: circleYPos = yScale(item.stage) + yScale.bandwidth() / 2;
$: overallScore = calculateOverallScore(currentEntry);

// Determine background color based on index
$: bgColor = index % 2 === 0 ? 'bg-amber-50' : 'bg-slate-50';
</script>

<div class="{bgColor} mb-8 rounded-lg ring-1 ring-slate-100 drop-shadow-sm relative">
    <!-- Stage Header -->
    <div class="flex flex-col mb-2 pb-2">
    
        <!-- Step bars for each entry -->
        {#if item.entries && item.entries.length > 1}
            <div class="flex gap-1 px-4 py-1">
                {#each allEntries as entry, i}
                    {#if entry.type === 'quote'}
                        <!-- Quote entry - show as circle -->
                        <div 
                            class="w-3 h-3 rounded-full transition-all duration-200 cursor-pointer hover:opacity-80 {i === currentEntryIndex ? 'ring-2 ring-offset-2 ring-indigo-500' : ''}"
                            style="background-color: {i === currentEntryIndex ? getSentimentColor(entry.sentiment) : getStepBarColor(entry.sentiment)}"
                            on:click={() => currentEntryIndex = i}
                            title="Quote from Step {entry.originalIndex + 1}"
                        ></div>
                    {:else}
                        <!-- Step entry - show as bar -->
                        <div 
                            class="h-3 flex-1 rounded-lg transition-all duration-200 cursor-pointer hover:opacity-80 {i === currentEntryIndex ? 'ring-2 ring-offset-2 ring-indigo-500' : ''}"
                            style="background-color: {i === currentEntryIndex ? getSentimentColor(calculateStepSentiment(entry)) : getStepBarColor(calculateStepSentiment(entry))}"
                            on:click={() => currentEntryIndex = i}
                            title="Step {entry.originalIndex + 1}: {entry.steps || entry.Steps}"
                        >
                        </div>
                    {/if}
                {/each}
            </div>
        {/if}
        
    <div class="flex flex-col items-start px-4 py-2">   
        <div class="flex flex-row items-center justify-between w-full">
            <h3 class="text-base font-medium text-slate-700">   
                {item.stage}
            </h3>
            <span class="text-xs font-mono font-medium text-slate-600">
                {currentEntryIndex + 1}/{totalEntries}
            </span>
            </div>
            <p class="text-sm text-slate-800">{currentEntry.steps || currentEntry.Steps}</p>
        </div>
    </div>

    <!-- Main Content Grid -->
    {#if isQuoteEntry}
        <!-- Quote-focused layout -->
        <div class="col-span-12 px-8 py-8" transition:fade={{ duration: 200 }}>
            <div class="text-center">
                <div class="text-6xl text-indigo-600 mb-6">"</div>
                <div class="text-lg text-slate-800 leading-relaxed max-w-4xl mx-auto mb-6">
                    {currentEntry.quote}
                </div>
                <div class="text-sm text-slate-600">
                    Quote from {currentEntry.stage} - Step {currentEntry.originalIndex + 1}
                </div>
            </div>
            
            <!-- Navigation arrows for quote cards -->
            {#if totalEntries > 1}
            <div class="flex justify-center mt-8">
                <div class="flex gap-2">
                    <button 
                        class="w-12 h-8 rounded-full bg-indigo-200 hover:bg-indigo-300 text-slate-600 text-xs flex items-center justify-center transition-colors"
                        on:click={prevEntry}
                    >
                        <CaretLeft size={12} class="text-slate-800" />
                    </button>
                    <button 
                        class="w-12 h-8 rounded-full bg-indigo-200 hover:bg-indigo-300 text-slate-600 text-xs flex items-center justify-center transition-colors"
                        on:click={nextEntry}
                    >
                        <CaretRight size={12} class="text-slate-800" />
                    </button>
                </div>
            </div>
            {/if}
        </div>
    {:else}
        <div class="grid grid-cols-12 gap-6 items-start" transition:fade={{ duration: 200 }}>
        <!-- Text Information - Left Side -->
        <div class="col-span-8 space-y-3 px-4">
            <!-- Experience -->
            <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1">
                    <h4 class="text-sm font-medium text-slate-700">Experience</h4>
                </div>
                <p class="text-sm text-slate-600 leading-relaxed">{currentEntry.experience || currentEntry.Experience}</p>
            </div>
            
            <!-- Patient Actions -->
            <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1">
                    <h4 class="text-sm font-medium text-slate-700">Patient Actions</h4>
                </div>
                <p class="text-sm text-slate-600 leading-relaxed">{currentEntry['Patient Actions'] || currentEntry.PatientActions}</p>
            </div>
            
            <!-- Medical Intervention -->
            <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1">
                    <h4 class="text-sm font-medium text-slate-700">Medical Intervention</h4>
                </div>
                <p class="text-sm text-slate-600 leading-relaxed">{currentEntry['Medical Intervention'] || currentEntry.MedicalIntervention}</p>
            </div>
            
            <!-- Pain Points -->
            <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1">
                    <h4 class="text-sm font-medium text-red-700">Pain Points</h4>
                </div>
                <p class="text-sm text-red-600 leading-relaxed">{currentEntry['Pain Points'] || currentEntry.PainPoints}</p>
            </div>
            
            <!-- Bright Spots -->
            <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1">
                    <h4 class="text-sm font-medium text-green-700">Bright Spots</h4>
                </div>
                <p class="text-sm text-green-600 leading-relaxed">{currentEntry['Bright Spots'] || currentEntry.BrightSpots}</p>
            </div>
            
            {#if totalEntries > 1}
            <div class="flex flex-col gap-2 mt-2">
                <div class="flex items-center gap-2">
                    <div class="flex gap-1">
                        <button 
                            class="w-12 h-8 rounded-full bg-indigo-200 hover:bg-indigo-300 text-slate-600 text-xs flex items-center justify-center transition-colors"
                            on:click={prevEntry}
                        >
                            <CaretLeft size={12} class="text-slate-800" />
                        </button>
                        <button 
                            class="w-12 h-8 rounded-full bg-indigo-200 hover:bg-indigo-300 text-slate-600 text-xs flex items-center justify-center transition-colors"
                            on:click={nextEntry}
                        >
                            <CaretRight size={12} class="text-slate-800" />
                        </button>
                    </div>
                </div>
            </div>
            {/if}
        </div>

        <!-- Sentiment Circles - Right Side -->
        <div class="col-span-4" transition:fade={{ duration: 200 }}>
            <!-- Sentiment Circles in Radial Layout -->
            <div class="relative flex justify-center items-center" style="height: 325px">
                <!-- Patient Factors Circle - Center -->
                <div class="absolute flex justify-center items-center group" style="z-index: 10;">
                    <div class="relative">
                        <!-- Gradient circle with sentiment colors -->
                        <div 
                            class="rounded-full relative flex items-center justify-center cursor-pointer"
                            style="
                                width: {getCircleSize(patientIntensity)}px; 
                                height: {getCircleSize(patientIntensity)}px; 
                                background: radial-gradient(circle, {getSentimentColor(patientSentiment)} 0%, {getSentimentColor(Math.max(-10, patientSentiment - 2))} 100%);
                                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                            "
                        >
                            <User size={14} class="text-white filter contrast-125" />
                        </div>
                    </div>
                    <!-- Tooltip -->
                    <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-40">
                        <div class="text-center">
                            <div class="font-medium">Patient Factors</div>
                            <div>Sentiment: {getSentimentDescription(patientSentiment)}</div>
                            <div>Intensity: {getIntensityDescription(patientIntensity)}</div>
                        </div>
                        <!-- Arrow -->
                        <div class="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
                    </div>
                </div>

                <!-- Care Team Factors Circle - Top Right -->
                <div class="absolute flex justify-center items-center group" style="z-index: 0; transform: translate(40px, -60px);">
                    <div class="relative">
                        <!-- Gradient circle with sentiment colors -->
                        <div 
                            class="rounded-full relative flex items-center justify-center cursor-pointer"
                            style="
                                width: {getCircleSize(careTeamIntensity)}px; 
                                height: {getCircleSize(careTeamIntensity)}px; 
                                background: radial-gradient(circle, {getSentimentColor(careTeamSentiment)} 0%, {getSentimentColor(Math.max(-10, careTeamSentiment - 2))} 100%);
                                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                            "
                        >
                            <Hospital size={20} class="text-white filter contrast-125" />
                        </div>
                    </div>
                    <!-- Tooltip -->
                    <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-800 text-slate-50 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-40">
                        <div class="text-center">
                            <div class="font-medium">Care Team Factors</div>
                            <div>Sentiment: {getSentimentDescription(careTeamSentiment)}</div>
                            <div>Intensity: {getIntensityDescription(careTeamIntensity)}</div>
                        </div>
                        <!-- Arrow -->
                        <div class="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
                    </div>
                </div>

                <!-- Disease Related Factors Circle - Bottom Left -->
                <div class="absolute flex justify-center items-center group" style="z-index: 10; transform: translate(-40px, 60px);">
                    <div class="relative">
                        <!-- Gradient circle with sentiment colors -->
                        <div 
                            class="rounded-full relative flex items-center justify-center cursor-pointer"
                            style="
                                width: {getCircleSize(diseaseIntensity)}px; 
                                height: {getCircleSize(diseaseIntensity)}px; 
                                background: radial-gradient(circle, {getSentimentColor(diseaseSentiment)} 0%, {getSentimentColor(Math.max(-10, diseaseSentiment - 2))} 100%);
                                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                            "
                        >
                            <HeartHalf size={20} class="text-white filter contrast-125" />
                        </div>
                    </div>
                    <!-- Tooltip -->
                    <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-40">
                        <div class="text-center">
                            <div class="font-medium">Disease Factors</div>
                            <div>Sentiment: {getSentimentDescription(diseaseSentiment)}</div>
                            <div>Intensity: {getIntensityDescription(diseaseIntensity)}</div>
                        </div>
                        <!-- Arrow -->
                        <div class="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    {/if}
    </div>
