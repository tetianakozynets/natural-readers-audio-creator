window.addEventListener("load", () => {
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === "startNarrationUpload") {
      let narrations = msg.narrations;
      const mainVoices = msg.voices;
      if (narrations) {
        console.log(narrations);
        const addBtn = document.querySelector(
          ".com-read-item div.nr-text-primary"
        );

        let globalIndex = 1;

        //to track voices
        let voiceOrder = [];
        const isFirstVoicePrimary = Math.random() < 0.5;

        for (let i = 0; i < narrations.length; i++) {
          let voiceName;

          if (mainVoices === "Carole") {
            voiceName =
              (i % 2 === 0) === isFirstVoicePrimary ? "Carole" : "Michael";
          } else {
            voiceName =
              (i % 2 === 0) === isFirstVoicePrimary ? "Will" : "Arayah";
          }

          narrations[i].parts.forEach((narration) => {
            // continue with text
            let textArea = document.querySelector(
              `.read-item-text[read-index="${globalIndex}"] > p`
            );
            if (!textArea) {
              // to add new text area
              addBtn.click();
              textArea = document.querySelector(
                `.read-item-text[read-index="${globalIndex}"] > p`
              );
            }

            //if text is too big (2000 symbols max)

            textArea.innerHTML = narration;
            //console.log(narration.length);

            if (narration.length > 1999) {
              // to add new text area
              textArea.focus();
              const inputEvent = new Event("input", { bubbles: true });
              textArea.dispatchEvent(inputEvent);
              //console.log(narration.length);

              //func to split text
              const splitText = document.querySelector(
                ".nr-text-primary.nr-text-underline.cursor-pointer"
              );

              if (splitText) {
                console.log(`${globalIndex} needs to be splitted`);
                let beforeSplit = document.querySelectorAll(".read-item-text");
                console.log(`start split`);
                splitText.click();
                let afterSplit = document.querySelectorAll(".read-item-text");
                console.log(`end split`);
                let newBlocks = afterSplit.length - beforeSplit.length;
                globalIndex += newBlocks + 1;
                for (let j = 0; j <= newBlocks; j++) {
                  voiceOrder.push(voiceName);
                }
              }
              //look how to track how many new blocks appear
            } else {
              globalIndex++;
              voiceOrder.push(voiceName);
            }
          });
        }
        const voiceWrapBtn = document.querySelectorAll(
          "button.mat-focus-indicator.mat-menu-trigger.read-item-voice.mat-button.mat-button-base.ng-star-inserted"
        );
        const btnArray = Array.from(voiceWrapBtn);
        btnArray.shift();

        // pick a voice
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

            const voice = voiceArray.find((el) =>
              el.textContent.trim().includes(voiceName)
            );
            //to pick a voice;
            voice.click();

            //to close voices popup
            btn.click();
            // voices logic
            const speedBtns = Array.from(
              document.querySelectorAll(
                "button.mat-focus-indicator.mat-menu-trigger.read-item-speed.mat-button.mat-button-base.ng-star-inserted"
              )
            );
            speedBtns.shift();
            //speed logic
            if (speedBtns[index]) {
              speedBtns[index].click();
            } else {
              console.log("no such element");
            }

            const speedInput = document.querySelector(
              'input[name="speedInput"]'
            );

            const speedRegulators = Array.from(
              document.querySelectorAll(
                ".com-flex-between.ng-star-inserted > button.mat-icon-button.mat-button-base"
              )
            );
            let decreaseBtn;
            let increaseBtn;
            speedRegulators.forEach((button) => {
              if (
                button.children[0].children[0].children[0].getAttribute(
                  "xlink:href"
                ) == "#nr_add"
              ) {
                increaseBtn = button;
              }
              if (
                button.children[0].children[0].children[0].getAttribute(
                  "xlink:href"
                ) == "#nr_remove"
              ) {
                decreaseBtn = button;
              }
            });

            const targetSpeed = voiceName === "Carole" ? 150 : 165;
            const currentSpeed = Number(speedInput.value);
            const diff = Math.abs(targetSpeed - currentSpeed);
            //console.log(`difference: ${diff}`);
            const changeSpeedBtn =
              currentSpeed > targetSpeed ? decreaseBtn : increaseBtn;

            for (let i = 0; i < diff / 5; i++) {
              changeSpeedBtn.click();
            }

            // click to close
            speedBtns[index].click();
          }
        });
      }
    }
  });
});
