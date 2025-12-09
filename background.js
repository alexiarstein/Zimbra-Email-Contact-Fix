// Zimbra E-Mail contact fixer
// Author: Alexia Michelle <alexia@lexiworks.dev>
// License: GNU GPL 3.0 

// Listener for the 'clean-email' command defined in the manifest.json
browser.commands.onCommand.addListener((command) => {
  if (command === "clean-email") {
    // Get the active tab and send a message to its content script
    browser.tabs.query({active: true, currentWindow: true})
      .then((tabs) => {
        if (tabs[0] && tabs[0].id) {
          // Send a message to the content script to execute the cleanup
          browser.tabs.sendMessage(tabs[0].id, {
            action: "cleanupEmail"
          });
        }
      })
      .catch((error) => {
        console.error(`Error querying tabs: ${error}`);
      });
  }
});
