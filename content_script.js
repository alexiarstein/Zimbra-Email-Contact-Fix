// Listener for messages sent from the background script (when the hotkey is pressed)
browser.runtime.onMessage.addListener((message) => {
  if (message.action === "cleanupEmail") {
    // 1. Get the currently active element (the field you clicked on)
    const activeElement = document.activeElement;

    // Check if the active element is a text input, textarea, or content-editable field
    if (activeElement && (activeElement.tagName === 'INPUT' && activeElement.type !== 'hidden' || activeElement.tagName === 'TEXTAREA' || activeElement.isContentEditable)) {
      
      let currentValue = activeElement.value || activeElement.textContent;

      if (!currentValue) {
          console.log("Cleanup Hotkey: Field is empty, nothing to clean.");
          return;
      }

      // 2. Define the Regular Expression
      // It looks for text between angle brackets (< and >) and captures the content inside.
      // Example: "Name" <email@domain.com>  -> captures 'email@domain.com'
      const emailRegex = /<([^>]+)>/;
      
      const match = currentValue.match(emailRegex);

      if (match && match[1]) {
        // If an email address in angle brackets is found:
        const cleanEmail = match[1].trim();

        // 3. Update the field content with the clean email
        if (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA') {
          activeElement.value = cleanEmail;
        } else if (activeElement.isContentEditable) {
          activeElement.textContent = cleanEmail;
        }
        console.log(`Cleanup Hotkey: Cleaned field to: ${cleanEmail}`);

      } else {
        // Fallback: If no angle brackets are found, we try to extract the first quoted string,
        // otherwise we just clean surrounding quotes.
        
        // Regex to find a string quoted in double quotes (excluding the quotes)
        const quotedRegex = /"([^"]+)"/;
        const quotedMatch = currentValue.match(quotedRegex);
        
        if (quotedMatch && quotedMatch[1]) {
             // If we find something in quotes (which might be the email itself)
             const semiCleanEmail = quotedMatch[1].trim();
             if (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA') {
                activeElement.value = semiCleanEmail;
             } else if (activeElement.isContentEditable) {
                activeElement.textContent = semiCleanEmail;
             }
             console.log(`Cleanup Hotkey: Fell back to quoted string cleanup: ${semiCleanEmail}`);
        }
        else {
             // Final fallback: just strip surrounding angle brackets and quotes if they exist
             const finalClean = currentValue.replace(/[<>"]/g, '').trim();
             if (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA') {
                activeElement.value = finalClean;
             } else if (activeElement.isContentEditable) {
                activeElement.textContent = finalClean;
             }
             console.log(`Cleanup Hotkey: Attempted simple strip: ${finalClean}`);
        }
      }
    } else {
      console.log("Cleanup Hotkey: Focused element is not a text field or is null.");
    }
  }
});
