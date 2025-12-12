window.addEventListener("load", () => {
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === "startNarrationUpload") {
      let narrations = msg.narrations;

      if (narrations) {
        console.log(narrations);
        const addBtn = document.querySelector(
          ".com-read-item div.nr-text-primary"
        );

        let globalIndex = 1;

        //to track voices
        let voiceOrder = [];

        for (let i = 0; i < narrations.length; i++) {
          const voiceName = i % 2 === 0 ? "Carole" : "Michael";
          narrations[i].parts.forEach((narration) => {
            // to add new text area
            addBtn.click();

            //continue with text
            let textArea = document.querySelector(
              `.read-item-text[read-index="${globalIndex}"] > p`
            );

            voiceOrder.push(voiceName);

            //if text is too big (2000 symbols max)

            textArea.innerHTML = narration;
            //console.log(narration.length);

            if (narration.length > 1999) {
              textArea.focus();
              const inputEvent = new Event("input", { bubbles: true });
              textArea.dispatchEvent(inputEvent);
              //console.log(narration.length);
              //func to split text
              const splitText = document.querySelector(
                ".nr-text-primary.nr-text-underline.cursor-pointer"
              );
              //console.log(splitText);
              if (splitText) {
                console.log(globalIndex);
                let beforeSplit = document.querySelectorAll(
                  ".read-item-text > p"
                );
                console.log(beforeSplit.length);
                splitText.click();
                let afterSplit = document.querySelectorAll(
                  ".read-item-text > p"
                );
                console.log(afterSplit.length);
                let newBlocks = afterSplit.length - beforeSplit.length;
                globalIndex += newBlocks;
                console.log(globalIndex);
              }
              //look how to track how many new blocks appear
            }
            globalIndex++;
          });
        }
        const voiceWrapBtn = document.querySelectorAll(
          "button.mat-focus-indicator.mat-menu-trigger.read-item-voice.mat-button.mat-button-base.ng-star-inserted"
        );
        const btnArray = Array.from(voiceWrapBtn);
        btnArray.shift();

        btnArray.forEach((btn, index) => {
          btn.click();

          //if voices list is shown then do logic to pick voice from list
          if (btn.classList.contains("mat-primary")) {
            const voices = document.querySelectorAll(
              "div.nr-editor-voices.ng-star-inserted .editor-voices-select"
            );
            const voiceArray = Array.from(voices);
            if (!voiceOrder[index]) return;
            const voiceName = voiceOrder[index] || "Carole";

            //   console.log(index);
            const voice = voiceArray.find((el) =>
              el.textContent.trim().includes(voiceName)
            );

            //to pick a voice;
            voice.click();

            //to close voices popup
            btn.click();
          }
        });
      }
    }
  });
});

// chrome.runtime.onMessage.addListener((msg) => {
//   if (msg.action === "startNarrationUpload") {
//     let narrations = msg.narrations;

//     if (narrations) {
//       console.log(narrations);

//       const addBtn = document.querySelector(
//         ".com-read-item div.nr-text-primary"
//       );

//       let globalIndex = 1;

//       //to track voices
//       let voiceOrder = [];

//       for (let i = 0; i < narrations.length; i++) {
//         const voiceName = i % 2 === 0 ? "Carole" : "Michael";
//         narrations[i].parts.forEach((narration) => {
//           // to add new text area
//           addBtn.click();

//           //continue with text
//           let textArea = document.querySelector(
//             `.read-item-text[read-index="${globalIndex}"] > p`
//           );

//           voiceOrder.push(voiceName);

//           //if text is too big (2000 symbols max)

//           textArea.innerHTML = narration;

//           if (narration.length > 2000) {
//             const splitText = document.querySelector(
//               ".nr-text-primary.nr-text-underline.cursor-pointer"
//             );
//             if (splitText) {
//               splitText.click();
//             }
//             //look how to track how many new blocks appear
//           }
//           globalIndex++;
//         });
//       }

//       const voiceWrapBtn = document.querySelectorAll(
//         "button.mat-focus-indicator.mat-menu-trigger.read-item-voice.mat-button.mat-button-base.ng-star-inserted"
//       );
//       const btnArray = Array.from(voiceWrapBtn);
//       btnArray.shift();

//       btnArray.forEach((btn, index) => {
//         btn.click();

//         //if voices list is shown then do logic to pick voice from list
//         if (btn.classList.contains("mat-primary")) {
//           const voices = document.querySelectorAll(
//             "div.nr-editor-voices.ng-star-inserted .editor-voices-select"
//           );
//           const voiceArray = Array.from(voices);
//           if (!voiceOrder[index]) return;
//           const voiceName = voiceOrder[index] || "Carole";

//           //   console.log(index);
//           const voice = voiceArray.find((el) =>
//             el.textContent.trim().includes(voiceName)
//           );

//           //to pick a voice;
//           voice.click();

//           //to close voices popup
//           btn.click();
//         }
//       });
//     }
//     const selectAll = document.querySelector("#mat-checkbox-1-input");
//     const openDownloadMenu = document.querySelector(
//       ".mat-focus-indicator.mat-menu-trigger.mat-stroked-button.mat-button-base.mat-primary"
//     );
//     if (msg.isChecked) {
//       selectAll.click();
//       openDownloadMenu.click();
//       const downloadBtn = document.querySelector(
//         ".mat-focus-indicator.btn-editor-download.mat-stroked-button.mat-button-base.mat-primary"
//       );
//       downloadBtn.click();
//     }
//   }
// });
