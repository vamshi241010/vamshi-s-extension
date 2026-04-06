// chrome.action.onClicked.addListener((tab) => {
//     chrome.scripting.executeScript({
//         target: { tabId: tab.id },
//         world: "MAIN",
//         files: ["script.js"]
//     });
// });


chrome.action.onClicked.addListener((tab) => {
    if (!tab.id) return;

    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        files: ["script.js"]
    });
});