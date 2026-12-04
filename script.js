(async function() {
    console.log("Starting Async DOM Batch Processor...");

    // Configuration
    const BATCH_LIMIT = 50;
    const MIN_DELAY_MS = 3500;
    const MAX_DELAY_MS = 7000;
    const STATE_SYNC_DELAY_MS = 1000; 
    
    // Target Elements (Configured for a specific UI layout as an example)
    const BUTTON_SELECTOR = '.ProfileTweet-action--favorite .ProfileTweet-actionButton';
    const CONTAINER_SELECTOR = '.ProfileTweet-action--favorite';
    const ACTIVE_STATE_CLASS = 'favorited';

    const delay = (msMin, msMax) => {
        const ms = Math.floor(Math.random() * (msMax - msMin + 1)) + msMin;
        return new Promise(resolve => setTimeout(resolve, ms));
    };

    let processedCount = 0;
    let actionButtons = document.querySelectorAll(BUTTON_SELECTOR);
    
    // Filter visible elements only
    actionButtons = Array.from(actionButtons).filter(btn => btn.offsetParent !== null);

    if (actionButtons.length === 0) {
        console.log("No valid targets found in the current DOM state.");
        return;
    }

    console.log(`Found ${actionButtons.length} visible targets. Processing batch of ${BATCH_LIMIT}...`);

    for (let i = 0; i < Math.min(actionButtons.length, BATCH_LIMIT); i++) {
        const button = actionButtons[i];
        const container = button.closest(CONTAINER_SELECTOR);
        const isActive = container && container.classList.contains(ACTIVE_STATE_CLASS);

        button.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        if (isActive) {
            console.log(`[${i+1}/${BATCH_LIMIT}] Executing standard action...`);
            button.click();
            await delay(MIN_DELAY_MS, MAX_DELAY_MS);
        } else {
            console.log(`[${i+1}/${BATCH_LIMIT}] UI Desync detected. Forcing state sync...`);
            button.click(); 
            
            await delay(STATE_SYNC_DELAY_MS, STATE_SYNC_DELAY_MS + 500);
            
            console.log(`[${i+1}/${BATCH_LIMIT}] Executing final action...`);
            button.click();
            
            await delay(MIN_DELAY_MS, MAX_DELAY_MS);
        }
        
        processedCount++;
    }

    console.log(`Batch complete! ${processedCount} elements processed successfully.`);
})();
