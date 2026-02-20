# StageRow Carousel Implementation

## Overview
The StageRow component has been enhanced to handle multiple entries for the same stage using an intuitive carousel interface. This allows users to navigate through different perspectives or time points within each stage of the patient journey.

## Features

### 1. **Automatic Data Grouping**
- Multiple entries for the same stage are automatically grouped together
- Each stage row now contains an `entries` array with all related data
- The first entry is used for the main display while preserving all entries for navigation

### 2. **Carousel Navigation**
- **Previous/Next Buttons**: Circular navigation buttons with hover effects
- **Entry Counter**: Shows "Entry X of Y" for clear position awareness
- **Visual Indicators**: Clickable dots below navigation showing current entry position
- **Smooth Transitions**: 200ms fade transition when switching between entries

### 3. **Dynamic Content Updates**
- All text content updates dynamically (experience, actions, interventions, etc.)
- Sentiment visualization circles update to reflect current entry data
- Tooltips show current entry's sentiment and intensity values
- Background color and overall sentiment score update per entry

## Implementation Details

### Data Structure
```typescript
// Before: Single entry per stage
const chartData = sortedData.map(item => ({ ...item }));

// After: Grouped by stage with entries array
const groupedByStage = sortedData.reduce((acc, item) => {
    const stage = item.Stage;
    if (!acc[stage]) acc[stage] = [];
    acc[stage].push({ ...item });
    return acc;
}, {});

const chartData = Object.entries(groupedByStage).map(([stage, entries], index) => ({
    stage,
    entries,
    index,
    ...entries[0] // Use first entry for main display
}));
```

### Component State
```typescript
// Carousel state for multiple entries
let currentEntryIndex = 0;
let carouselElement: HTMLElement;

// Get the current entry data
$: currentEntry = item.entries ? item.entries[currentEntryIndex] : item;
$: totalEntries = item.entries ? item.entries.length : 1;
```

### Navigation Functions
```typescript
function nextEntry() {
    if (item.entries && item.entries.length > 1) {
        currentEntryIndex = (currentEntryIndex + 1) % item.entries.length;
    }
}

function prevEntry() {
    if (item.entries && item.entries.length > 1) {
        currentEntryIndex = (currentEntryIndex - 1 + item.entries.length) % item.entries.length;
    }
}
```

## Usage Example

### Stages with Multiple Entries
- **Onset**: 4 entries (1a, 1b, 1c, 1d) - Different perspectives on symptom onset
- **Diagnosis**: 4 entries (2a, 2b, 2c, 2d) - Various diagnostic steps and experiences
- **Maintenance**: 4 entries (3a, 3b, 3c, 3d) - Different aspects of ongoing care
- **Wait/Wonder**: 3 entries (4a, 4b, 4c) - Various waiting period experiences

### User Experience
1. Users see a single row per stage (e.g., "Onset")
2. If the stage has multiple entries, navigation controls appear
3. Users can click through entries using arrows or dots
4. Content smoothly transitions between entries
5. Sentiment visualization updates to show current entry's data

## Styling

### Tailwind CSS Classes Used
- **Navigation**: `bg-slate-200 hover:bg-slate-300`, `rounded-full`, `transition-colors`
- **Indicators**: `w-2 h-2`, `bg-slate-600` (active), `bg-slate-300` (inactive)
- **Transitions**: `transition:fade={{ duration: 200 }}`
- **Layout**: `flex flex-col gap-2`, `justify-center`, `items-center`

### Responsive Design
- Navigation controls adapt to different screen sizes
- Touch-friendly button sizes for mobile devices
- Consistent spacing and typography across viewports

## Benefits

1. **Reduced Visual Clutter**: Multiple entries per stage are consolidated into single rows
2. **Improved Navigation**: Users can easily explore different perspectives within each stage
3. **Better Data Organization**: Related information is logically grouped
4. **Enhanced User Experience**: Smooth transitions and intuitive controls
5. **Maintained Functionality**: All existing features (sentiment visualization, tooltips) work with the carousel

## Future Enhancements

- **Keyboard Navigation**: Arrow key support for accessibility
- **Auto-play Option**: Optional automatic cycling through entries
- **Entry Preview**: Hover tooltips showing entry summaries
- **Search/Filter**: Ability to search within specific stages or entries
- **Export Functionality**: Export individual entries or complete stage data
