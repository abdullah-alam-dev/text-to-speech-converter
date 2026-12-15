let speech = new SpeechSynthesisUtterance();

let voices = [];
let voiceSelect = document.querySelector("select");

function loadVoices() {
  voices = window.speechSynthesis.getVoices();
  if (!voices.length) return;
  speech.voice = voices[voiceSelect.value] || voices[0];

  voiceSelect.innerHTML = "";
  voices.forEach((voice, i) => (voiceSelect.options[i] = new Option(voice.name, i)));
  voiceSelect.value = voices.indexOf(speech.voice);
}

// Some browsers (Firefox, Safari, cached Chrome) already have voices loaded and never fire
// "voiceschanged", so load once now and again whenever the list changes.
loadVoices();
window.speechSynthesis.onvoiceschanged = loadVoices;

voiceSelect.addEventListener("change", () => {
  speech.voice = voices[voiceSelect.value];
});

document.querySelector("button").addEventListener("click", () => {
  speech.text = document.querySelector("textarea").value;
  // Stop anything still playing so repeated clicks don't queue up the same text
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
});
