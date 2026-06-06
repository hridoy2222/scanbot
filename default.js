const botIcon = document.getElementById("botIcon");
const botPanel = document.getElementById("botPanel");
const closeBtn = document.getElementById("closeBtn");
const scanBtn = document.getElementById("scanBtn");
const voiceBtn = document.getElementById("voiceBtn");
const confirmBtn = document.getElementById("confirmBtn");

const signalBox = document.getElementById("signalBox");
const confidenceText = document.getElementById("confidence");
const timerText = document.getElementById("timer");

let voiceEnabled = true;
let cooldown = false;
let countdown = 60;
let timerInterval = null;

botIcon.onclick = () => {
  botPanel.style.display = "block";
};

closeBtn.onclick = () => {
  botPanel.style.display = "none";
};

voiceBtn.onclick = () => {
  voiceEnabled = !voiceEnabled;
  speak(voiceEnabled ? "Voice alert on" : "Voice alert off");
};

scanBtn.onclick = () => {
  if (cooldown) {
    alert("Cooldown চলছে। একটু অপেক্ষা করুন।");
    return;
  }

  generateSignal();
  startCooldown();
};

confirmBtn.onclick = () => {
  alert("Manual confirm done. Trade নেওয়ার আগে chart আবার check করুন।");
};

function generateSignal() {
  const random = Math.random();

  let signal;
  let confidence;

  if (random > 0.56) {
    signal = "BUY";
    confidence = randomInt(72, 91);
    signalBox.className = "signal-box buy";
  } else if (random < 0.44) {
    signal = "SELL";
    confidence = randomInt(72, 91);
    signalBox.className = "signal-box sell";
  } else {
    signal = "WAIT";
    confidence = randomInt(45, 65);
    signalBox.className = "signal-box wait";
  }

  signalBox.textContent = signal;
  confidenceText.textContent = confidence + "%";

  if (voiceEnabled) {
    speak(signal === "WAIT" ? "Wait. No clear entry." : signal + " signal. Check candle confirmation.");
  }
}

function startCooldown() {
  cooldown = true;
  countdown = 60;
  timerText.textContent = countdown;

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    countdown--;
    timerText.textContent = countdown;

    if (countdown <= 0) {
      clearInterval(timerInterval);
      cooldown = false;
      timerText.textContent = "Ready";
    }
  }, 1000);
}

function speak(text) {
  if (!voiceEnabled) return;

  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "en-US";
  msg.rate = 0.9;
  window.speechSynthesis.speak(msg);
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}