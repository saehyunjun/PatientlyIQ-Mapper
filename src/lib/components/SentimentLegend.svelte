<script lang="ts">
    export let innerWidth: number;
    export let innerHeight: number;
</script>

<!-- Legend for the circles -->
<g transform="translate({innerWidth + 0}, {innerHeight + 50})">
    <!-- Legend title -->
    <text 
        font-size="12" 
        font-weight="bold" 
        fill="#333"
        class="text-sm font-bold text-gray-800"
    >
        Sentiment Factors
    </text>
    
    <!-- Individual factor labels -->
    <text 
        x="0" 
        y="25" 
        font-size="8" 
        fill="#333"
        class="text-xs text-gray-700"
    >
        Patient
    </text>
    <text 
        x="50" 
        y="25" 
        font-size="8" 
        fill="#333"
        class="text-xs text-gray-700"
    >
        Care Team
    </text>
    <text 
        x="100" 
        y="25" 
        font-size="8" 
        fill="#333"
        class="text-xs text-gray-700"
    >
        Disease
    </text>
    <text 
        x="170" 
        y="25" 
        font-size="8" 
        font-weight="bold" 
        fill="#333"
        class="text-xs font-bold text-gray-800"
    >
        Overall
    </text>
    
    <!-- Color gradient example -->
    <rect 
        x="0" 
        y="55" 
        width="150" 
        height="10" 
        fill="url(#sentimentGradient)"
        class="rounded-sm"
    />
    <text 
        x="0" 
        y="75" 
        font-size="8" 
        fill="#333"
        class="text-xs text-gray-600"
    >
        -10
    </text>
    <text 
        x="75" 
        y="75" 
        font-size="8" 
        fill="#333"
        class="text-xs text-gray-600"
    >
        0
    </text>
    <text 
        x="150" 
        y="75" 
        font-size="8" 
        fill="#333"
        class="text-xs text-gray-600"
    >
        10
    </text>
</g>

<!-- Define gradient for legend -->
<defs>
    <linearGradient id="sentimentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:rgb(255,0,0);stop-opacity:1" />
        <stop offset="50%" style="stop-color:rgb(255,255,0);stop-opacity:1" />
        <stop offset="100%" style="stop-color:rgb(0,255,0);stop-opacity:1" />
    </linearGradient>
</defs>
