const genreEl = document.getElementById("genre");
const roomEl = document.getElementById("room");
const outputEl = document.getElementById("output");
const intensityEl = document.getElementById("intensity");
const intensityValueEl = document.getElementById("intensity-value");
const generateButton = document.getElementById("generate");
const resultsEl = document.getElementById("results");

const profiles = {
  rock: { attack: 66, ambience: 34, lowEq: 58, highEq: 52, compression: 48 },
  metal: { attack: 78, ambience: 22, lowEq: 64, highEq: 57, compression: 61 },
  jazz: { attack: 43, ambience: 56, lowEq: 45, highEq: 50, compression: 30 },
  gospel: { attack: 54, ambience: 44, lowEq: 52, highEq: 55, compression: 40 },
  electronic: { attack: 72, ambience: 29, lowEq: 60, highEq: 63, compression: 57 }
};

const roomAdjustments = {
  small: { ambience: -8, lowEq: -4, highEq: 3 },
  medium: { ambience: 0, lowEq: 0, highEq: 0 },
  boomy: { ambience: -12, lowEq: -8, highEq: 2 },
  bright: { ambience: 3, lowEq: 2, highEq: -8 }
};

const outputAdjustments = {
  headphones: { ambience: 8, compression: -6, highEq: 3 },
  pa: { ambience: -6, compression: 6, lowEq: -2 },
  studio: { ambience: 2, compression: -2, highEq: -1 },
  monitor: { ambience: -2, compression: 4, lowEq: 4 }
};

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function buildSettings() {
  const genre = genreEl.value;
  const room = roomEl.value;
  const output = outputEl.value;
  const intensity = Number(intensityEl.value);

  const base = profiles[genre];
  const roomAdj = roomAdjustments[room];
  const outAdj = outputAdjustments[output];

  return {
    attack: clamp(base.attack + roomAdj.highEq * 0.4 + (intensity - 5) * 2),
    ambience: clamp(base.ambience + roomAdj.ambience + outAdj.ambience),
    lowEq: clamp(base.lowEq + roomAdj.lowEq + (outAdj.lowEq || 0)),
    highEq: clamp(base.highEq + roomAdj.highEq + (outAdj.highEq || 0)),
    compression: clamp(base.compression + (outAdj.compression || 0) + (intensity - 5) * 1.5)
  };
}

function renderResults() {
  const settings = buildSettings();

  resultsEl.innerHTML = `
    <h3>Recommended Starting Values</h3>
    <p>Apply these in your V71 kit editor, then fine-tune by ear by +/-5 for your touch.</p>
    <div class="results-grid">
      <div class="result-item">Attack <strong>${settings.attack}</strong></div>
      <div class="result-item">Ambience <strong>${settings.ambience}</strong></div>
      <div class="result-item">Low EQ <strong>${settings.lowEq}</strong></div>
      <div class="result-item">High EQ <strong>${settings.highEq}</strong></div>
      <div class="result-item">Master Compression <strong>${settings.compression}</strong></div>
    </div>
    <p><strong>Tip:</strong> Save this as a user kit variation before making deeper edits.</p>
  `;
}

intensityEl.addEventListener("input", () => {
  intensityValueEl.textContent = intensityEl.value;
});

generateButton.addEventListener("click", renderResults);
