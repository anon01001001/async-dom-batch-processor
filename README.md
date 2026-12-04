# Async DOM Batch Processor

A vanilla JavaScript utility designed to process repetitive UI interactions asynchronously. This project was built to study DOM manipulation, asynchronous loops, and rate-limiting techniques directly in the browser.

## Technical Concepts Explored
- **Rate Limiting:** Implements randomized delays using `Promises` and `setTimeout` to mimic human interaction and avoid API rate limits.
- **State Synchronization:** Detects "ghost states" (where the UI visual state is desynced from the server state) and forces a double-toggle to guarantee the correct payload is sent.
- **Batch Processing:** Limits execution to small batches (e.g., 50 elements) to prevent browser memory leaks and ensure stable execution on dynamic single-page applications (SPAs).

## Usage
This script is designed to be executed in the browser's Developer Console. By modifying the `BUTTON_SELECTOR`, `CONTAINER_SELECTOR`, and `ACTIVE_STATE_CLASS` constants, this utility can be adapted to automate actions on various web interfaces.
