<script lang="ts">
    import patientsentimentdata from '../../data/PatientSentimentThree.json';
    import SerpentChart from '$lib/components/SerpentChart.svelte';

    console.log('Raw imported data:', patientsentimentdata);

    // Sort the data by StageID to ensure proper order
    const sortedData = patientsentimentdata.sort((a, b) => parseInt(a.StageID) - parseInt(b.StageID));
    
    console.log('Sorted data:', sortedData);
    
    // Create data structure for the serpent chart
    const chartData = sortedData.map((item) => ({
        stage: item.Stage,
        stageId: parseInt(item.StageID),
        patientSentiment: parseInt(item['Patient Factors Sentiment']),
        patientIntensity: parseInt(item['Patient Factors Intensity']),
        careTeamSentiment: parseInt(item['Care Team Factors Sentiment']),
        careTeamIntensity: parseInt(item['Care Team Factors Intensity']),
        diseaseSentiment: parseInt(item['Disease Related Factors Sentiment']),
        diseaseIntensity: parseInt(item['Disease Related Factors Intensity']),
        steps: item.Steps,
        experience: item.Experience,
        brightSpots: item['Bright Spots'],
        painPoints: item['Pain Points'],
        medicalIntervention: item['Medical Intervention'],
        relevantQuote: item['Relevant Quote']
    }));
    
    console.log('Processed chart data:', chartData);
</script>

<div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Patient Journey Serpent Chart</h1>
            <p class="text-gray-600">
                A spiral visualization of patient sentiment and intensity across different stages of the healthcare journey.
                Each stage is positioned in a counter-clockwise spiral, with sentiment and intensity data represented by colored bars.
            </p>
        </div>

        <!-- Chart Container -->
        <div class="bg-white rounded-xl shadow-lg p-6 mb-8">
            <SerpentChart data={chartData} width={900} height={900} />
        </div>

        <!-- Data Table -->
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Stage Details</h2>
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Stage
                            </th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Patient Sentiment
                            </th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Care Team Sentiment
                            </th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Disease Sentiment
                            </th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Experience
                            </th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        {#each chartData as item}
                            <tr class="hover:bg-gray-50">
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <div class="flex-shrink-0 h-8 w-8">
                                            <div class="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                                <span class="text-sm font-medium text-blue-800">{item.stageId}</span>
                                            </div>
                                        </div>
                                        <div class="ml-4">
                                            <div class="text-sm font-medium text-gray-900">{item.stage}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <div class="flex-shrink-0 h-4 w-4 rounded-full mr-2 {item.patientSentiment > 0 ? 'bg-green-400' : item.patientSentiment < 0 ? 'bg-red-400' : 'bg-gray-400'}"></div>
                                        <span class="text-sm text-gray-900">{item.patientSentiment}</span>
                                    </div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <div class="flex-shrink-0 h-4 w-4 rounded-full mr-2 {item.careTeamSentiment > 0 ? 'bg-green-400' : item.careTeamSentiment < 0 ? 'bg-red-400' : 'bg-gray-400'}"></div>
                                        <span class="text-sm text-gray-900">{item.careTeamSentiment}</span>
                                    </div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <div class="flex-shrink-0 h-4 w-4 rounded-full mr-2 {item.diseaseSentiment > 0 ? 'bg-green-400' : item.diseaseSentiment < 0 ? 'bg-red-400' : 'bg-gray-400'}"></div>
                                        <span class="text-sm text-gray-900">{item.diseaseSentiment}</span>
                                    </div>
                                </td>
                                <td class="px-6 py-4">
                                    <div class="text-sm text-gray-900 max-w-xs truncate" title={item.experience}>
                                        {item.experience}
                                    </div>
                                </td>
                            </tr>
                        {/each}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Legend Explanation -->
        <div class="bg-white rounded-xl shadow-lg p-6 mt-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">How to Read the Chart</h2>
            <div class="grid md:grid-cols-2 gap-6">
                <div>
                    <h3 class="text-lg font-medium text-gray-900 mb-2">Sentiment Colors</h3>
                    <ul class="space-y-2 text-sm text-gray-600">
                        <li class="flex items-center">
                            <div class="w-4 h-4 bg-green-500 rounded mr-2"></div>
                            <span>Green: Positive sentiment</span>
                        </li>
                        <li class="flex items-center">
                            <div class="w-4 h-4 bg-gray-500 rounded mr-2"></div>
                            <span>Gray: Neutral sentiment</span>
                        </li>
                        <li class="flex items-center">
                            <div class="w-4 h-4 bg-red-500 rounded mr-2"></div>
                            <span>Red: Negative sentiment</span>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-lg font-medium text-gray-900 mb-2">Intensity Colors</h3>
                    <ul class="space-y-2 text-sm text-gray-600">
                        <li class="flex items-center">
                            <div class="w-4 h-4 bg-blue-200 rounded mr-2"></div>
                            <span>Light Blue: Low intensity (1-2)</span>
                        </li>
                        <li class="flex items-center">
                            <div class="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                            <span>Blue: Medium intensity (3-4)</span>
                        </li>
                        <li class="flex items-center">
                            <div class="w-4 h-4 bg-blue-800 rounded mr-2"></div>
                            <span>Dark Blue: High intensity (5)</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="mt-4 p-4 bg-blue-50 rounded-lg">
                <p class="text-sm text-blue-800">
                    <strong>Bar Layout:</strong> Each stage shows three bars for sentiment (top) and three bars for intensity (bottom). 
                    From left to right: Patient Factors, Care Team Factors, Disease Related Factors.
                </p>
            </div>
        </div>
    </div>
</div>
