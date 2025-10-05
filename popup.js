// chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
//     chrome.tabs.sendMessage(tabs[0].id, {
//         action: 'doSomething',
//         data: 'some data'
//     });
// });

document.addEventListener("DOMContentLoaded", function() {
    document.querySelector("#fontSizeInput").addEventListener("input", function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            chrome.tabs.sendMessage(tabs[0].id, {
                style: "fontSize",
                value: parseFloat(document.querySelector("#fontSizeInput").value)
            });
        });
    });
    document.querySelector("#lineHeightInput").addEventListener("input", function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            chrome.tabs.sendMessage(tabs[0].id, {
                style: "lineHeight",
                value: parseFloat(document.querySelector("#lineHeightInput").value)
            });
        });
    });
    // document.querySelector("#fontSizeInput").addEventListener("input", function() {
    //     chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    //         chrome.tabs.sendMessage(tabs[0].id, {
    //             style: "fontSize",
    //             value: parseFloat(document.querySelector("#fontSizeInput").value)
    //         });
    //     });
    // });
});
