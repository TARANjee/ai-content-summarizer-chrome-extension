chrome.runtime.onInstalled.addListener(() => {

    chrome.storage.sync.get(["geminiApikey"], (results) => {
        if(!results.geminiApiKey){
            chrome.tabs.create({url:"options.html"})
        }
    });
})