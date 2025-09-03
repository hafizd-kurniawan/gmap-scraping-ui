/**
 * @typedef {import('../../frontend/node_modules/botasaurus-controls/dist/index').Controls} Controls
 */

/**
 * @param {Controls} controls
 */
function getInput(controls) {
    controls
        // Search Query Input
        .text('search_query', { 
            isRequired: true, 
            defaultValue: "cafe", 
            placeholder: "e.g., restaurant, cafe, hotel, etc.",
            label: "Search Query",
            helpText: "What type of business are you looking for?"
        })
        // Location Input
        .text('location', { 
            isRequired: true, 
            defaultValue: "tangerang", 
            placeholder: "e.g., Jakarta, Bandung, Surabaya, etc.",
            label: "Location",
            helpText: "City or area where you want to search"
        })
        // Max Results Input
        .number('max_results', { 
            isRequired: false, 
            defaultValue: 50,
            min: 1,
            max: 500,
            placeholder: "50",
            label: "Maximum Results",
            helpText: "Maximum number of results to scrape (1-500)"
        })
}
