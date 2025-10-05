chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
    adjustElementStyle("*", message.style, message.value);
});

function getFontSize(selector) {
    const elements = document.querySelectorAll(selector);
    const fontSizes = [];
    elements.forEach((element) => {
        if (element.hasAttribute("data-original-font-size")) {
            fontSizes.push(parseInt(element.getAttribute("data-original-font-size")));
        } else {
            element.setAttribute("data-original-font-size", window.getComputedStyle(element).fontSize);
            fontSizes.push(parseInt(window.getComputedStyle(element).fontSize));
        }
    });
    return fontSizes;
}

function getLineHeight(selector) {
    const elements = document.querySelectorAll(selector);
    const lineHeights = [];
    elements.forEach((element) => {
        if (element.hasAttribute("data-original-line-height")) {
            lineHeights.push(parseFloat(element.getAttribute("data-original-line-height")));
        } else {
            let computed = window.getComputedStyle(element).lineHeight;
            let fontSize = parseFloat(window.getComputedStyle(element).fontSize);
            let multiplier;

            if (computed === "normal") {
                multiplier = 1.2; // fallback for "normal"
            } else {
                multiplier = parseFloat(computed) / fontSize; // convert px back to ratio
            }

            element.setAttribute("data-original-line-height", multiplier);
            lineHeights.push(multiplier);
        }
    });
    return lineHeights;
}

function getFontFamily(selector) {
    return document.querySelector(selector).style.fontFamily;
}

function adjustElementStyle(selector, style, value) {
    if (style === "fontSize") {
        const originalFonts = getFontSize(selector);
        const originalLineHeights = getLineHeight(selector); // multipliers
        const elements = document.querySelectorAll(selector);

        for (let i = 0; i < elements.length; i++) {
            let newFontSize = originalFonts[i] + value;
            elements[i].style.fontSize = newFontSize + "px";

            // maintain proportional line-height
            let multiplier = originalLineHeights[i];
            elements[i].style.lineHeight = (newFontSize * multiplier) + "px";
        }
    } else if (style === "lineHeight") {
        const originalLineHeights = getLineHeight(selector); // multipliers
        const elements = document.querySelectorAll(selector);
        for (let i = 0; i < elements.length; i++) {
            let fontSize = parseFloat(window.getComputedStyle(elements[i]).fontSize);
            let newMultiplier = originalLineHeights[i] + value; // adjust multiplier
            elements[i].style.lineHeight = (newMultiplier * fontSize) + "px";
        }
    }

}