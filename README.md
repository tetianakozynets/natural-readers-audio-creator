<h1>Natural Readers Narration Uploader: Chrome Extension</h1>

This Chrome extension automatically uploads narration text into NaturalReaders.com and assigns voices to each narration entry. It is designed to speed up workflow for users who work with many narrations and want to automate repetitive tasks.

<h3>⭐ Features</h3>

<ul>
    <li>Upload a .txt file containing narration blocks (“Narration 4A”, “Optional Narration 4b”, etc.)
    </li>
    <li>Parses narrations into a structured format:</li>
    <ul type="disc">
        <li>Supports lettered variations (A, B, C…)</li>
        <li>Supports optional narrations</li>
        <li>Handles narrations without letters</li>
    </ul>
    <li>Automatically inserts narration text into NaturalReaders text fields</li>
    <li>Assigns a voice to all narrations belonging to the same number (e.g., all “4a”, “4b” use the same voice)</li>
    <li>Optional <strong>auto-download</strong> of generated audio files</li>
    <li>Works only on <strong>NaturalReaders.com</strong>, preventing mis-clicks on other sites</li>
</ul>

<h3>📂 How It Works<h3>

<ol>
    <li>Click the upload area or drag-and-drop a .txt file.</li>
    <li>The extension reads the file but does not send it until you click Start.</li>
    <li>After clicking Start, the extension sends the parsed narrations to the background script.</li>
    <li>The content script:
        <ul type="disc">
            <li>Creates text blocks in NaturalReaders</li>
            <li>Fills in narration text</li>
            <li>Applies the correct voice pattern</li>
        </ul>
    </li>
    <li>(Optional) Automatically triggers audio file downloads.</li>
</ol>

<h3>📄 File Format Requirements</h3>

Your .txt file must contain narration sections in this format:

Narration 4a
Your text here...

Optional Narration 4a
Optional text...

Narration 10
Another narration without a letter

“Optional Narration” is supported.

Letters (a, b, c…) are grouped under the same narration number.

Narrations without a letter are treated as "text" under that number.

<h3>🛠 Installation (Developer Mode)</h3>

<ol>
    <li>Installation (Developer Mode)</li>
    <li>Download or clone the extension folder.</li>
    <li>Go to <strong>chrome://extensions/</strong>.</li>
    <li>Enable <strong>Developer Mode</strong>. (top right).</li>
    <li>Click <strong>Load unpacked</strong>.</li>
    <li>Select your extension folder.</li>
</ol>

<h3>⚠ Notes</h3>

<ul>
    <li>Only works on <strong>NaturalReaders.com</strong></li>
    <li>You must upload a .txt before clicking <strong>Start</strong></li>
    <li>Your file is processed <strong>locally</strong>, never uploaded</li>
</ul>
