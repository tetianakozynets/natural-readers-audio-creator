const parseNarrations = (text) => {
  const blocks = text.split(/\[?\s*(?:optional\s+)?narration\s*/i).slice(1);
  const result = [];

  for (let block of blocks) {
    const headerMatch = block.match(/^(\d+)\s*([A-Za-z]?)/i);
    if (!headerMatch) continue;

    const number = headerMatch[1];
    const letter = headerMatch[2].toLowerCase();
    const content = block.replace(headerMatch[0], "").trim();

    let obj = result.find((r) => r.num === number);
    if (!obj) {
      obj = { num: number };
      result.push(obj);
    }

    if (!obj.parts) obj.parts = [];
    obj.parts.push(content);
  }

  return result;
};

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.ping) {
    return;
  }
  if (msg.action === "fileUploaded") {
    console.log("Background received file:", msg.name);
    let data = msg.file;
    let narrations = parseNarrations(data);
    let isChecked = msg.download;
    let voices = msg.voices;
    console.log(narrations);

    chrome.tabs.query({ url: "*://*.naturalreaders.com/*" }, (tabs) => {
      if (!tabs.length) return console.log("❌ No NaturalReaders tab found");
      console.log("Found NR tab:", tabs[0].id);

      chrome.tabs.sendMessage(tabs[0].id, {
        action: "startNarrationUpload",
        narrations,
        isChecked,
        voices,
      });
    });
  }
});
