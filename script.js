function speakText() {
  let text = document.getElementById("text").value;
  let volume = document.getElementById("volume").value;
  let pitch = document.getElementById("pitch").value;
  let language = document.getElementById("language").value;

  let utterance = new SpeechSynthesisUtterance(text);
  utterance.volume = volume;
  utterance.pitch = pitch;
  utterance.lang = language;

  window.speechSynthesis.speak(utterance);
}
