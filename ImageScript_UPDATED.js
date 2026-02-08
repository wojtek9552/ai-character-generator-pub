console.log("AI Artist script_FINAL v2 loaded");
// ==============================
// Pollinations Image Generator App
// - First image: portrait (text -> image)
// - Storyboard frames: same person (image -> image via model=kontext + image=anchor)
// ==============================

const POLLINATIONS_SECRET_KEY = ""; // [TAG] API key used when requesting Pollinations images
const gatewayBase = "https://gen.pollinations.ai/image/";

// --- Dropdown data (trimmed + AI-friendly) ---
const COUNTRIES = [ // [TAG] Country dropdown options
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
    "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic",
    "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
    "Fiji", "Finland", "France",
    "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guyana",
    "Haiti", "Honduras", "Hungary",
    "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy",
    "Jamaica", "Japan", "Jordan",
    "Kazakhstan", "Kenya", "Kiribati", "Korea (North)", "Korea (South)", "Kuwait", "Kyrgyzstan",
    "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
    "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
    "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway",
    "Oman",
    "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar",
    "Romania", "Russia", "Rwanda",
    "Saint Kitts and Nevis", "Saint Lucia", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
    "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
    "Vanuatu", "Vatican City", "Venezuela", "Vietnam",
    "Yemen",
    "Zambia", "Zimbabwe"];;

const FANTASY_ARCHETYPES = [ // [TAG] Fantasy archetype dropdown options
  "Elf",
  "Wizard",
  "Knight",
  "Vampire",
  "Angel",
  "Demon",
  "Android",
  "Cyberpunk Hacker",
  "Space Explorer",
  "Ancient Mage"
];

// Main instruments only (no props, no cables/amps)
const INSTRUMENTS = [ // [TAG] Instrument dropdown options
  "None",
  "Microphone (Vocals)",
  "Acoustic Guitar",
  "Electric Guitar",
  "Bass Guitar",
  "Piano",
  "Synthesizer",
  "Violin",
  "Saxophone",
  "Flute",
  "Drum Kit"
];

// ~10 core styles
const STYLES = [ // [TAG] Art style dropdown options
  "Cinematic Realistic",
  "Photorealistic",
  "Anime",
  "Manga",
  "Comic Book",
  "Digital Painting",
  "Oil Painting",
  "Watercolor",
  "3D Render",
  "Pixel Art"
];

const STORY_OPTIONS = [ // [TAG] Storyboard shot/preset options
  "Close-up portrait",
  "Medium shot",
  "Full body shot",
  "Wide shot (establishing)",
  "High angle shot",
  "Low angle shot",
  "Profile shot",
  "Three-quarter view"
];

// --- DOM ---
let form, promptOutput, promptPreview, storyGallery, storyDescriptionContainer, mainImage, openImageBtn;

// --- State ---
let lastImageUrl = "";
let globalSeed = Math.floor(Math.random() * 10000000);
let personaReady = false;

// This becomes mandatory reference for all storyboard frames:
let characterAnchorUrl = "";

// Shared storage between Music Persona and Character snapshot
const LINKED_STATE_STORAGE_KEY = "ai_artist_linked_state_v1";

let stored = {
  charDescription: "",
  basePrompt: "",
  negativePrompt: "",
  appearance: "",
  style: "",
  instrument: "",
};

function el(id){ return document.getElementById(id); } // [TAG] Shorthand DOM getter by id

async function fetchImageAsObjectUrl(url) { // [TAG] Fetch image and return a blob object URL (lets you surface API errors)
  // Try to fetch the image so we can read error bodies (JSON) when it fails.
  // NOTE: This requires CORS to allow fetch from your origin.
  const res = await fetch(url, { method: "GET", mode: "cors", credentials: "omit" });
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    const ct = res.headers.get("content-type") || "";
    try {
      if (ct.includes("application/json")) {
        const j = await res.json();
        msg = j?.error?.message || j?.message || msg;
      } else {
        const t = await res.text();
        msg = t?.slice(0, 200) || msg;
      }
    } catch {}
    throw new Error(msg);
  }
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}
function randInt(min, max) { // [TAG] Random integer helper
  return Math.floor(Math.random() * (max - min + 1)) + min;
}




function articleFor(word) { // [TAG] Choose "a" or "an" for a given word (simple vowel check)
  const w = String(word || "").trim().toLowerCase();
  if (!w) return "a";
  return /^[aeiou]/.test(w) ? "an" : "a";
}

async function downloadImage(url, filename = "image.png") { // [TAG] Download image to user device
  const u = String(url || "");
  if (!u) return;
  try {
    const res = await fetch(u, { method: "GET", mode: "cors", credentials: "omit" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(objectUrl);
  } catch (e) {
    // Fallback: try native download attribute directly (may be ignored by some browsers for cross-origin URLs)
    const a = document.createElement("a");
    a.href = u;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
}
function normalizeOpenUrl(u) { // [TAG] Remove cache-buster params from URLs for stable opening
  const url = String(u || "");
  // remove cache-buster t=... if present
  return url.replace(/([&?])t=\d+/g, "$1").replace(/[?&]$/, "");
}
function waitForImageLoad(imgEl) { // [TAG] Promise that resolves when <img> finished loading
  return new Promise((resolve, reject) => {
    if (!imgEl) return resolve();
    if (imgEl.complete && imgEl.naturalWidth > 0) return resolve();
    const onLoad = () => { cleanup(); resolve(); };
    const onErr = () => { cleanup(); reject(new Error("Image failed to load.")); };
    const cleanup = () => {
      imgEl.removeEventListener("load", onLoad);
      imgEl.removeEventListener("error", onErr);
    };
    imgEl.addEventListener("load", onLoad);
    imgEl.addEventListener("error", onErr);
  });
}


function populateDropdowns() { // [TAG] Fill dropdowns with options
  const countrySelect = el("countrySelect");
  const fantasySelect = el("fantasySelect");
  const instrumentSelect = el("instrumentSelect");
  const styleSelect = el("style");

  // countries
  COUNTRIES.forEach(c => countrySelect.add(new Option(c, c)));

  // fantasy
  FANTASY_ARCHETYPES.forEach(f => fantasySelect.add(new Option(f, f)));

  // instruments
  instrumentSelect.innerHTML = "";
  INSTRUMENTS.forEach(i => instrumentSelect.add(new Option(i, i === "None" ? "" : i)));

  // styles
  styleSelect.innerHTML = "";
  STYLES.forEach(s => styleSelect.add(new Option(s, s)));
}

function setActiveTab(tab) { // [TAG] Switch between Real vs Fantasy origin tabs
  el("sectionReal").style.display = tab === "real" ? "block" : "none";
  el("sectionFantasy").style.display = tab === "fantasy" ? "block" : "none";
  el("btnReal").className = tab === "real" ? "tab-btn active" : "tab-btn";
  el("btnFantasy").className = tab === "fantasy" ? "tab-btn active" : "tab-btn";
  form.dataset.activeTab = tab;
  updatePromptPreview();
}


// Build URL for Pollinations
function buildPollinationsUrl({ prompt, seed, model = "flux", negative = "", imageRef = "" }) { // [TAG] Build Pollinations request URL with query params
  const safePrompt = (prompt || "").replace(/[?#]/g, "").trim();
  const encodedPrompt = encodeURIComponent(safePrompt);
  const negativePrompt = (negative || "").trim();

  const params = new URLSearchParams();
  params.set("model", model);
  params.set("seed", String(seed));
  params.set("width", "1024");
  params.set("height", "1024");
  params.set("nologo", "true");
  // Per docs: enhance is boolean (string ok in query). We keep it true for variety.
  params.set("enhance", "true");
  if (negativePrompt) params.set("negative_prompt", negativePrompt);
  if (imageRef) params.set("image", imageRef);

  return `${gatewayBase}${encodedPrompt}?${params.toString()}`; // [TAG] Base URL for Pollinations image endpoint
}

async function fetchPollinationsImage({ prompt, seed, negativePrompt = "", mode = "text2img", imageRef = "" }) { // [TAG] Create Pollinations URL for text2img or img2img
  const model = mode === "img2img" ? "kontext" : "flux";
  const baseUrl = buildPollinationsUrl({
    prompt,
    seed,
    model,
    negative: negativePrompt,
    imageRef: mode === "img2img" ? imageRef : ""
  });

  // Build the final URL the browser can load (includes key + cache buster)
  const authUrl = `${baseUrl}&key=${encodeURIComponent(POLLINATIONS_SECRET_KEY.trim())}&t=${Date.now()}`; // [TAG] API key used when requesting Pollinations images

  // Do NOT preload here (preloading can fail if the image isn't ready yet or proxy blocks).
  // Let the <img> element load naturally; this keeps the UI responsive.
  return { url: authUrl, baseUrl };
}


// --- UI logic ---
function updateStoryInputs() { // [TAG] Render storyboard frame inputs based on frame count
  const count = Math.min(Number(el("storyFrames").value || 3), 5);
  storyDescriptionContainer.innerHTML = "";

  for (let i = 0; i < count; i++) {
    storyDescriptionContainer.insertAdjacentHTML("beforeend", `
      <div style="background: #1a1a35; padding: 12px; border-radius: 8px; margin-top: 10px; border: 1px solid #333;">
        <label>Frame ${i + 1}: Scene</label>
        <select id="frameDropdown${i}" ${personaReady ? "" : "disabled"}>
          <option value="">-- Select Pre-made Scene --</option>
          ${STORY_OPTIONS.map(o => `<option value="${o}">${o}</option>`).join("")}
        </select>
        <textarea id="frameCustomPrompt${i}" placeholder="Or describe custom action..." ${personaReady ? "" : "disabled"}></textarea>
      </div>
    `);
  }
}

function setStoryboardEnabled(enabled) { // [TAG] Enable/disable storyboard controls
  personaReady = !!enabled;
  el("storyFrames").disabled = !enabled;
  el("generateStoryBtn").disabled = !enabled;
  updateStoryInputs();
}

// Build the prompt exactly once (used both for preview and for generation)
function buildPersonaPrompts() { // [TAG] Compile character form into base prompt + negative prompt
  const charName = el("charName").value.trim();
  const age = el("charAge").value;
  const gender = el("charGender").value;
  const app = el("appearance").value.trim();
  const style = el("style").value;
  const instrument = el("instrumentSelect").value;

  const activeTab = form.dataset.activeTab || "real";
  const originText = activeTab === "real" ? el("countrySelect").value : el("fantasySelect").value;

  const originClause = activeTab === "real"
    ? `from ${originText} `
    : `who is ${articleFor(originText)} ${originText} `;

  const originDesc = activeTab === "real"
    ? `from ${originText}`
    : `who is ${articleFor(originText)} ${originText}`;

  // Negative prompt (kept)
  let negativePrompt = "blurry, low quality, bad anatomy, text, watermark, split screen";
  let instrumentText = "";

  if (instrument) {
    if (instrument.includes("Vocals") || instrument.includes("Microphone")) {
      instrumentText = "singing into a microphone, dynamic stage lighting";
      negativePrompt += ", guitar, instrument strap, playing instrument, holding guitar, drumsticks";
    } else if (instrument.includes("Drum")) {
      instrumentText = `sitting behind a drum kit, holding drumsticks, dynamic drummer pose`;
      negativePrompt += ", guitar, guitar strap, standing, holding guitar, brass instrument, flute";
    } else if (instrument.includes("Piano") || instrument.includes("Synth")) {
      instrumentText = `sitting and playing ${instrument}, hands on keys`;
      negativePrompt += ", guitar, strap, standing, holding instrument, drumsticks, blowing";
    } else if (instrument.includes("Violin")) {
      instrumentText = `playing violin with a bow, orchestral setting`;
      negativePrompt += ", guitar pick, guitar strap, blowing, drumsticks, piano";
    } else if (instrument.includes("Flute") || instrument.includes("Sax")) {
      instrumentText = `blowing into a ${instrument}, musician pose`;
      negativePrompt += ", guitar, strap, bow, drumsticks, piano, singing";
    } else {
      instrumentText = `playing ${instrument}`;
      negativePrompt += ", guitar, strap";
    }
  } else {
    negativePrompt += ", musical instrument, guitar, strap, microphone, drums, piano, violin";
  }

  // FIRST IMAGE MUST BE A PORTRAIT
  const portraitHint =
    "Portrait photo, headshot or bust, centered composition, clean background, sharp facial details, consistent face.";

  // Main prompt (kept format but with portrait enforcement)
  const basePrompt =
    `I want to generate a ${age} years old ${gender} character named ${charName} ` +
    `${originClause}` +
    `with the following features: ${app}; ` +
    `the character is ${instrumentText || "not holding any instrument"}. ` +
    `${portraitHint} ` +
    `The image style is ${style}.`;

  const charDescription = `${charName}, a ${age} year old ${gender} ${originDesc}. Appearance: ${app}.`;

  return {
    basePrompt,
    charDescription,
    negativePrompt,
    appearance: app,
    style,
    instrument
  };
}

function updatePromptPreview() { // [TAG] Update prompt preview panel
  try {
    const p = buildPersonaPrompts();
    promptPreview.innerText = `[PREVIEW PROMPT]\n${p.basePrompt}\n\n[PREVIEW NEGATIVE]\n${p.negativePrompt}`;
  } catch {
    promptPreview.innerText = "Waiting for input...";
  if (openImageBtn) openImageBtn.style.display = "none";
  }
}

function resetAll(triggeredByLink = false) { // [TAG] Reset character app UI + clear linked state
  lastImageUrl = "";
  globalSeed = Math.floor(Math.random() * 10000000);
  personaReady = false;
  characterAnchorUrl = "";

  stored = { charDescription: "", basePrompt: "", negativePrompt: "", appearance: "", style: "", instrument: "" };

  form.reset();
  form.dataset.activeTab = "real";
  setActiveTab("real");

  promptOutput.innerText = "Waiting for input...";
  promptPreview.innerText = "Waiting for input...";
  if (openImageBtn) openImageBtn.style.display = "none";
  if (mainImage) { mainImage.style.display = "none"; mainImage.removeAttribute("src"); }
  storyGallery.innerHTML = "";
  setStoryboardEnabled(false);
  // Clear persisted linked state (persona + character snapshot)
  try { localStorage.removeItem(LINKED_STATE_STORAGE_KEY); } catch {}

  // Notify the Music app to clear persona as well
  if (!triggeredByLink) {
    try { window.dispatchEvent(new CustomEvent("aiartist:clearLinkedPersona", { detail: { source: "character" } })); } catch {}
  }

}

async function generateFirstImage() { // [TAG] Generate first portrait (text2img + stabilize img2img) and set anchor
  // ensure preview matches output
  updatePromptPreview();

  promptOutput.innerText = "Generating Character Portrait...";
  const firstBtn = el("generateFirstBtn");
  firstBtn.disabled = true;
  firstBtn.classList.add("is-loading");
  firstBtn.innerText = "Generating…";
  el("generateStoryBtn").disabled = true;

  globalSeed = Math.floor(Math.random() * 10000000);

  try {
    const p = buildPersonaPrompts();

    const res = await fetchPollinationsImage({
      prompt: p.basePrompt,
      seed: globalSeed,
      negativePrompt: p.negativePrompt,
      mode: "text2img"
    });

    // Stabilize: run kontext once on the first portrait so the displayed "first image" matches the identity/style baseline used for frames.
    // (Yes, this is an extra request.)
    const stabilizePrompt = `${p.basePrompt} Portrait refinement: same person, consistent face, candid portrait, not looking at the camera.`;
    const stabilizedRes = await fetchPollinationsImage({
      prompt: stabilizePrompt,
      seed: globalSeed,
      negativePrompt: p.negativePrompt,
      mode: "img2img",
      imageRef: `${res.baseUrl}&key=${encodeURIComponent(POLLINATIONS_SECRET_KEY.trim())}` // [TAG] API key used when requesting Pollinations images
    });

    lastImageUrl = stabilizedRes.url;
    if (openImageBtn) {
      openImageBtn.dataset.url = normalizeOpenUrl(lastImageUrl);
      openImageBtn.style.display = "block";
    }

    // Show the generated portrait
    if (mainImage) {
      mainImage.onerror = () => {
        mainImage.style.display = "none";
        alert("Failed to load the generated portrait image.");
      };
      mainImage.onload = () => {
        // Use the final resolved URL the browser actually loaded (may be a redirected/CDN URL)
        // Remove only the cache buster to keep it stable.
        const resolved = mainImage.currentSrc || mainImage.src;
        characterAnchorUrl = resolved.replace(/([&?])t=\d+/g, "").replace(/[?&]$/, "");
        console.log("Anchor set to:", characterAnchorUrl);
        if (openImageBtn) openImageBtn.dataset.url = normalizeOpenUrl(characterAnchorUrl);
      };
            mainImage.src = stabilizedRes.url;
      mainImage.style.display = "block";
      try { await waitForImageLoad(mainImage); } catch {}
    }

    // Anchor for storyboard: use the actual loaded image URL (after redirects), without the cache-buster.
    // This tends to be more reliable for kontext image-to-image.
    characterAnchorUrl = `${stabilizedRes.baseUrl}&key=${encodeURIComponent(POLLINATIONS_SECRET_KEY.trim())}`; // [TAG] API key used when requesting Pollinations images

    stored.charDescription = p.charDescription;
    stored.basePrompt = p.basePrompt;
    stored.negativePrompt = p.negativePrompt;
    stored.appearance = p.appearance;
    stored.style = p.style;
    stored.instrument = p.instrument;

    promptOutput.innerText = `[PROMPT USED]\n${p.basePrompt}\n\n[NEGATIVE]\n${p.negativePrompt}`;

    setStoryboardEnabled(true);
    storyGallery.innerHTML = "";

  } catch (err) {
    promptOutput.innerText = "Error: " + err.message;
    setStoryboardEnabled(false);
  } finally {
    const firstBtn = el("generateFirstBtn");
    if (firstBtn) {
      firstBtn.disabled = false;
      firstBtn.classList.remove("is-loading");
      if (firstBtn.innerText === "Generating…") firstBtn.innerText = "Generate First Portrait";
    }
  }
}


function frameWantsInstrument(text) { // [TAG] Detect if a storyboard frame text explicitly wants instruments
  const t = String(text || "").toLowerCase();
  // If user explicitly mentions instruments or playing/singing, allow instrument.
  const keywords = [
    "instrument","guitar","piano","keyboard","synth","violin","drum","drums","microphone","sing","singing","sax","saxophone","flute","bass"
  ];
  return keywords.some(k => t.includes(k));
}
function buildStoryboardPrompt(act) { // [TAG] Build per-frame prompt using stored character identity + scene
  // More variation: keep identity (face/features) but allow different outfits, poses, angles, and locations.
  const sceneInstrument = stored.instrument ? `Visible ${stored.instrument}.` : "";
  const consistency =
    "Same person as the reference image. Preserve facial identity and key features (face shape, eyes, hair). " +
    "Allow different outfits appropriate to the scene. Encourage new poses, camera angles, and diverse locations. " +
    "Keep the same art style.";

  // Extra cues for variety (these don't change identity because kontext anchors it)
  const varietyCues =
    "Different composition than previous frames, dynamic lighting, varied background, different mood.";

  return `Scene: ${stored.charDescription} is ${act}. Visuals: ${stored.appearance}. ${sceneInstrument} ${consistency} ${varietyCues} Art style: ${stored.style}.`;
}



async function generateStoryboardFrames() { // [TAG] Generate storyboard frames (img2img) using anchor identity
  if (!personaReady || !stored.charDescription || !characterAnchorUrl) {
    alert("Generate the first portrait first.");
    return;
  }

  el("generateStoryBtn").disabled = true;

  try {
    const count = Number(el("storyFrames").value || 3);

    // Collect prompts (keep at least one)
    const framePrompts = [];
    for (let i = 0; i < count; i++) {
      const shot = el(`frameDropdown${i}`).value.trim();
      const act = el(`frameCustomPrompt${i}`).value.trim() || shot;
      if (act) framePrompts.push({ idx: framePrompts.length, act, shot });
    }

    if (!framePrompts.length) {
      storyGallery.innerHTML = '<p style="text-align:center; color:#888;">Add at least one scene description.</p>';
      return;
    }

    // Create grid immediately with placeholders so user always "sees" something happening
    storyGallery.innerHTML = "";
    const storyGrid = document.createElement("div");
    storyGrid.className = "story-grid";
    storyGallery.appendChild(storyGrid);

    const cards = [];
    framePrompts.forEach(({ idx, act, shot = "" }) => {
      const card = document.createElement("div");
      card.className = "story-frame";
      card.innerHTML = `
        <div class="frame-meta">Frame ${idx + 1}</div>
        <div class="frame-placeholder">Generating…</div>
        <img style="display:none; width:100%; border-radius:8px; border:1px solid #444;" alt="Story frame ${idx + 1}">
        <button class="open-img-btn" style="display:none; margin-top:10px;">Download image</button>
      `;
      storyGrid.appendChild(card);
      cards.push({ card, act, shot });
    });

    // Generate each frame (in parallel) and fill its placeholder when ready
    await Promise.all(
      cards.map(async ({ card, act, shot = "" }, idx) => {
        const prompt = buildStoryboardPrompt(act, shot);

        const wantsInstrument = frameWantsInstrument(act);
        let frameNegative = stored.negativePrompt;
        if (!wantsInstrument) {
          frameNegative += ", holding instrument, guitar, strap, microphone, drumsticks, playing instrument, instrument in hands";
        }
        // Avoid direct eye contact unless explicitly requested
        const actLower = String(act || "").toLowerCase();
        if (!actLower.includes("look at camera") && !actLower.includes("looking at the camera")) {
          frameNegative += ", looking at camera, direct eye contact";
        }

        const frameRes = await fetchPollinationsImage({
          prompt,
          seed: randInt(1, 10000000),
          negativePrompt: frameNegative,
          mode: "img2img",
          imageRef: characterAnchorUrl
        });

        const imgEl = card.querySelector("img");
        const ph = card.querySelector(".frame-placeholder");

        try {
          // Fetch to detect errors like 402 (insufficient pollen) and show them clearly.
          const objectUrl = await fetchImageAsObjectUrl(frameRes.url);
          imgEl.src = objectUrl;
          imgEl.style.display = "block";
          const openBtn = card.querySelector(".open-img-btn");
          if (openBtn) {
            openBtn.style.display = "block";
            openBtn.onclick = (ev) => {
              ev.preventDefault();
              downloadImage(normalizeOpenUrl(frameRes.url), `story-frame-${idx + 1}.png`);
            };
          }
          ph.remove();
        } catch (e) {
          ph.innerText = `Failed: ${e.message}`;
          ph.style.color = "#ff6b6b";
        }
      })
    );
  } catch (err) {
    console.error(err);
    storyGallery.innerHTML = `<p style="color:red">Generation Error: ${err.message}</p><p style="color:#888">Open the browser console (F12) to see the failing URL.</p>`;
  } finally {
    el("generateStoryBtn").disabled = false;
  }
}


// --- Wire up UI ---
document.addEventListener("DOMContentLoaded", () => { // [TAG] Init after HTML is ready (wire UI + restore state)
  form = el("characterForm");
  promptOutput = el("promptOutput");
  promptPreview = el("promptPreview");
  storyGallery = el("storyGallery");
  storyDescriptionContainer = el("storyDescriptionInputs");
  mainImage = el("mainImage");
  openImageBtn = el("openImageBtn");

  populateDropdowns();

  // Default tab
  form.dataset.activeTab = "real";

  // Tab buttons
  el("btnReal").addEventListener("click", () => setActiveTab("real"));
  el("btnFantasy").addEventListener("click", () => setActiveTab("fantasy"));

  // Live preview updates
  const previewIds = ["charName","charAge","charGender","countrySelect","fantasySelect","appearance","instrumentSelect","style"];
  previewIds.forEach(id => el(id).addEventListener("input", updatePromptPreview));
  previewIds.forEach(id => el(id).addEventListener("change", updatePromptPreview));
  updatePromptPreview();

  // Story inputs
  el("storyFrames").addEventListener("change", updateStoryInputs);
  updateStoryInputs();

  // Start locked until first image is generated
  setStoryboardEnabled(false);

  // Restore linked persona/character snapshot (if previously saved from Music -> Create Persona)
  (function restoreLinkedCharacterSnapshot() {
    try {
      const saved = localStorage.getItem(LINKED_STATE_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      const snap = parsed && parsed.character;
      if (!snap) return;

      if (snap.portraitUrl) {
        lastImageUrl = snap.portraitUrl;
        mainImage.src = snap.portraitUrl;
        mainImage.style.display = "block";
      }
      if (openImageBtn) {
        const openU = snap.anchorUrl || snap.portraitUrl || "";
        if (openU) {
          openImageBtn.dataset.url = normalizeOpenUrl(openU);
          openImageBtn.style.display = "block";
        }
      }

      if (snap.anchorUrl) characterAnchorUrl = snap.anchorUrl;
      if (snap.stored) stored = { ...stored, ...snap.stored };

      // Allow storyboard generation again if we have the anchor
      if (characterAnchorUrl) setStoryboardEnabled(true);
    } catch (e) {
      console.warn("[LINK] Failed to restore linked character snapshot:", e);
    }
  })();

  // Expose a minimal API so Music can save the Character snapshot when creating a Persona
  window.AIArtistCharacter = { // [TAG] Expose minimal API for Music app to snapshot/reset Character state
    getSnapshot: () => ({
      portraitUrl: (mainImage && mainImage.src) ? (mainImage.currentSrc || mainImage.src) : (lastImageUrl || ""),
      anchorUrl: characterAnchorUrl || "",
      stored: stored || null
    }),
    reset: () => resetAll(true)
  };

  // Listen for clear from Music app (Clear Persona button)
  window.addEventListener("aiartist:clearLinkedPersona", (ev) => {
    const src = ev?.detail?.source;
    if (src === "character") return;
    resetAll(true);
  });


  // Buttons (all interactable)
  el("generateFirstBtn").addEventListener("click", generateFirstImage);
  el("generateStoryBtn").addEventListener("click", generateStoryboardFrames);
  el("resetAllBtn").addEventListener("click", resetAll);

  if (openImageBtn) {
    openImageBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const u = openImageBtn.dataset.url || lastImageUrl;
      if (!u) return alert("No image generated yet!");
      downloadImage(normalizeOpenUrl(u), "portrait.png");
    });
  }
    if (lastImageUrl) {
      navigator.clipboard.writeText(lastImageUrl);
      alert("Image URL copied!");
    } 
  });

  // Prevent accidental submit on Enter
  form.addEventListener("submit", (e) => e.preventDefault());

