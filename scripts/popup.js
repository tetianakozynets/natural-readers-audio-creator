console.log("POPUP.JS LOADED");
chrome.runtime.sendMessage({ ping: true });

let selectedFileContent = null;
let selectedFileName = "";
const uploadArea = document.querySelector(".upload-area");
const uploadInput = document.getElementById("file-input");
const fileImg = document.querySelector(".img-file");
const uploadImg = document.querySelector(".img-upload");
const instruction = document.querySelector(".instruction");
const fileNameVar = document.querySelector(".file-name");
const container = document.querySelector(".container");
const startBtn = document.querySelector("#start-btn");
const autoDownload = document.querySelector("#autoDownload");

uploadArea.addEventListener("click", () => uploadInput.click());

uploadArea.addEventListener("dragover", (event) => {
  event.preventDefault();
  uploadArea.classList.add("dragover");
});

uploadArea.addEventListener("dragleave", () => {
  uploadArea.classList.remove("dragover");
});

uploadArea.addEventListener("drop", (event) => {
  event.preventDefault();
  uploadArea.classList.remove("dragover");

  const files = event.dataTransfer.files;
  if (files.length > 0) {
    handleFile(files[0]);
  }
});

startBtn.addEventListener("click", (e) => {
  const voiceCheckbox = document.querySelector(
    '.voices-box input[name="flexRadioDefault"]:checked'
  );

  if (!selectedFileContent) {
    alert("Please upload a file first!");
    return;
  }
  chrome.runtime.sendMessage({
    action: "fileUploaded",
    file: selectedFileContent,
    name: selectedFileName,
    download: autoDownload.checked,
    voices: voiceCheckbox.value || "Carole",
  });

  console.log("File sent to background after Start click");
  window.close();
});

uploadInput.addEventListener("change", (event) => {
  const files = uploadInput.files;
  if (files.length > 0) {
    handleFile(files[0]);
  }
  uploadInput.value = "";
});

function handleFile(file) {
  const fileName = file.name || "";
  const lower = fileName.toLowerCase();

  if (!lower.endsWith(".txt")) {
    alert("Only .txt file is allowed");
    return;
  }

  console.log("Accepted file:", fileName);

  fileImg.classList.remove("hidden");
  uploadImg.classList.add("hidden");
  instruction.textContent = "File uploaded";
  instruction.style.fontSize = "1.5em";
  instruction.style.color = "#3d4145";
  instruction.style.fontWeight = "500";
  fileNameVar.textContent = fileName;
  uploadArea.style.backgroundColor = "rgba(0,0,0,0.1)";

  const reader = new FileReader();

  reader.onload = () => {
    selectedFileContent = reader.result; // store but don't send
    selectedFileName = file.name;
  };

  reader.onerror = () => {
    console.log("Error reading the file. Please try again.", "error");
  };

  reader.readAsText(file);
}

chrome.tabs.query({ active: true, lastFocusedWindow: true }, function (tabs) {
  const url = tabs[0].url;
  console.log("Current URL:", url);
  if (!url.includes("naturalreaders.com")) {
    container.innerHTML =
      "<p class='title' style='color:red'>This extension only works at <br> Natural Readers.com</p>";
  }
});
