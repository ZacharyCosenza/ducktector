import { AudioClassifier, FilesetResolver } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@1.4.0/audio_bundle.mjs";

const WASM_PATH = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@1.4.0/wasm";
const MODEL_PATH = "https://storage.googleapis.com/mediapipe-models/audio_classifier/yamnet/float32/1/yamnet.tflite";
const SAMPLE_RATE = 16000;
const WINDOW_SAMPLES = 16384; // ~1 s of audio; YAMNet needs 0.975 s
const UPDATE_MS = 250;
const SMOOTHING = 0.15; // lower = duck moves more slowly

const scene = document.getElementById("scene");
const scoreEl = document.getElementById("score");
const toggle = document.getElementById("toggle");
const statusEl = document.getElementById("status");

let classifier = null;
let session = null;
let smoothed = 0;

async function loadClassifier() {
  const wasm = await FilesetResolver.forAudioTasks(WASM_PATH);
  return AudioClassifier.createFromOptions(wasm, {
    baseOptions: { modelAssetPath: MODEL_PATH },
    categoryAllowlist: ["Duck", "Quack"],
  });
}

function duckScore(results) {
  const categories = results.at(-1)?.classifications[0]?.categories ?? [];
  const score = (name) => categories.find((c) => c.categoryName === name)?.score ?? 0;
  return (score("Duck") + score("Quack")) / 2;
}

function show(score) {
  smoothed += SMOOTHING * (score - smoothed);
  scoreEl.textContent = `${Math.round(score * 100)}%`;
  scene.style.setProperty("--emerge", smoothed.toFixed(3));
}

async function start() {
  toggle.disabled = true;
  statusEl.textContent = "Loading model…";
  classifier ??= await loadClassifier();

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
  });
  const context = new AudioContext({ sampleRate: SAMPLE_RATE });
  const analyser = new AnalyserNode(context, { fftSize: WINDOW_SAMPLES });
  context.createMediaStreamSource(stream).connect(analyser);

  const samples = new Float32Array(WINDOW_SAMPLES);
  const timer = setInterval(() => {
    analyser.getFloatTimeDomainData(samples);
    show(duckScore(classifier.classify(samples, SAMPLE_RATE)));
  }, UPDATE_MS);

  session = { stream, context, timer };
  statusEl.textContent = "Listening for ducks…";
  toggle.textContent = "Stop";
  toggle.disabled = false;
}

function stop() {
  clearInterval(session.timer);
  session.stream.getTracks().forEach((track) => track.stop());
  session.context.close();
  session = null;

  smoothed = 0;
  show(0);
  statusEl.textContent = "";
  toggle.textContent = "Start listening";
}

toggle.addEventListener("click", async () => {
  if (session) {
    stop();
    return;
  }
  try {
    await start();
  } catch (error) {
    statusEl.textContent = `Couldn't start: ${error.message}`;
    toggle.disabled = false;
  }
});
