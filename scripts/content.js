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
        narrations[i].parts.forEach((content) => {
          // to add new text area
          addBtn.click();

          //continue with text
          let textArea = document.querySelector(
            `.read-item-text[read-index="${globalIndex}"] > p`
          );

          voiceOrder.push(voiceName);

          textArea.innerHTML = content;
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
    const selectAll = document.querySelector("#mat-checkbox-1-input");
    const downloadBtn = document.querySelector(
      ".mat-focus-indicator mat-menu-trigger mat-stroked-button mat-button-base mat-primary cdk-focused cdk-mouse-focused"
    );
    if (msg.isChecked) {
      selectAll.click();
      downloadBtn.click();
    }
  }
});
