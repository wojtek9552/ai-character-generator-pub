// === CONFIGURATION ===
const backendUrl = "http://localhost:5000"; // [TAG] Backend server URL used for all fetch API calls

// === DATA ===
const GENRES = { // [TAG] Genre → Subgenre dictionary used to populate dropdown menus
  "Hip Hop": ["Boom Bap","Trap","Drill","Lo-Fi Hip Hop","Phonk","Jazz Rap","Conscious","Gangsta","Crunk","Cloud Rap","Emo Rap","UK Hip Hop","Grime","Afro Trap","Latin Trap"],
  "Rap": ["East Coast","West Coast","Southern Rap","Alternative Rap","Hardcore","Freestyle","Battle Rap","Mumble Rap","Experimental Rap"],
  "Pop": ["Dance Pop","Synth Pop","Indie Pop","Electropop","Teen Pop","Pop Rock","Art Pop","K-Pop","J-Pop","Hyperpop","Bedroom Pop","Dream Pop","City Pop"],
  "R&B / Soul": ["Contemporary R&B","Neo Soul","Classic Soul","Motown","Alternative R&B","Quiet Storm","Blue-Eyed Soul","Trap Soul","Funk Soul","Gospel Soul"],
  "Funk": ["P-Funk","Funk Rock","Electro-Funk","G-Funk","Boogie","Funk Carioca","Future Funk"],
  "Disco": ["Classic Disco","Italo Disco","Nu-Disco","Disco House","Space Disco","Hi-NRG"],
  "Reggae": ["Roots Reggae","Dancehall","Dub","Lovers Rock","Reggae Fusion","Rocksteady","Ska","2 Tone"],
  "Afro": ["Afrobeat","Afrobeats","Amapiano","Afro House","Kuduro","Gqom","Highlife","Soukous","Makossa","Bongo Flava"],
  "Latin": ["Reggaeton","Latin Pop","Salsa","Bachata","Merengue","Cumbia","Latin Trap","Dembow","Tango","Bossa Nova","Sertanejo","Corridos Tumbados"],
  "Country": ["Classic Country","Outlaw Country","Country Pop","Bro-Country","Alt-Country","Americana","Bluegrass","Nashville Sound","Honky-Tonk","Country Rock"],
  "Folk": ["Contemporary Folk","Indie Folk","Folk Rock","Celtic Folk","Nordic Folk","Traditional","Singer-Songwriter","Freak Folk"],
  "Blues": ["Delta Blues","Chicago Blues","Texas Blues","Blues Rock","Jump Blues","Soul Blues","Acoustic Blues","Electric Blues"],
  "Gospel": ["Traditional Gospel","Contemporary Gospel","Gospel Choir","Urban Gospel","Southern Gospel"],
  "Rock": ["Classic Rock","Indie Rock","Alternative Rock","Punk Rock","Garage Rock","Grunge","Post-Rock","Progressive Rock","Hard Rock","Arena Rock","Southern Rock","Psychedelic Rock","Art Rock","Stoner Rock","Surf Rock"],
  "Punk": ["Classic Punk","Hardcore Punk","Post-Punk","Pop Punk","Skate Punk","Crust Punk","Anarcho-Punk","Emo","Screamo"],
  "Metal": ["Heavy Metal","Thrash Metal","Death Metal","Black Metal","Metalcore","Hardcore Metal","Djent","Progressive Metal","Power Metal","Symphonic Metal","Doom Metal","Sludge Metal","Nu Metal","Industrial Metal","Folk Metal"],
  "Alternative": ["Shoegaze","Dream Pop","Noise Rock","Indie Pop Rock","Post-Punk Revival","Math Rock","Emo Rock"],
  "Electronic": ["House","Techno","Dubstep","Drum & Bass","Trance","Electro","Breakbeat","UK Garage","Future Garage","IDM","Glitch","Ambient Electronic","Big Beat","Hardstyle","Gabber"],
  "House": ["Deep House","Tech House","Progressive House","Afro House","Tropical House","Future House","Bass House","Disco House","Lo-Fi House","Chicago House","Acid House"],
  "Techno": ["Detroit Techno","Minimal Techno","Melodic Techno","Hard Techno","Industrial Techno","Acid Techno","Dub Techno","Peak Time Techno"],
  "Trance": ["Uplifting Trance","Progressive Trance","Psytrance","Goa Trance","Tech Trance","Vocal Trance"],
  "EDM": ["Festival EDM","Electro House","Progressive EDM","Big Room","Future Rave","Mainstage"],
  "Bass Music": ["Future Bass","Trap (EDM)","Midtempo Bass","Bassline","UK Bass","Brostep","Riddim","Moombahton"],
  "Ambient": ["Dark Ambient","Space Ambient","Drone","Ambient Pop","New Age","Meditation","Healing"],
  "Synthwave": ["Synthwave","Retrowave","Outrun","Darksynth","Vaporwave","Future Synth","Chillwave"],
  "Lo-Fi": ["Lo-Fi Beats","Lo-Fi House","Chillhop","Study Beats","Lo-Fi Jazz","Tape Hiss Aesthetic"],
  "Jazz": ["Swing","Bebop","Cool Jazz","Hard Bop","Smooth Jazz","Fusion","Latin Jazz","Modal Jazz","Free Jazz","Nu Jazz","Vocal Jazz"],
  "Classical": ["Baroque","Classical Era","Romantic","Modern Classical","Minimalism","Contemporary Classical","Solo Piano","String Quartet","Orchestral","Chamber","Choral","Opera","Symphony"],
  "Cinematic": ["Epic","Trailer","Dark Score","Hybrid Orchestral","Ambient Score","Orchestral Adventure","Sci-Fi Score","Horror Score","Fantasy Score","Emotional Piano"]
};
const MUSICAL_KEYS = ["C Major", "C# Major", "Db Major", "D Major", "D# Major", "Eb Major", "E Major", "F Major", "F# Major", "Gb Major", "G Major", "G# Major", "Ab Major", "A Major", "A# Major", "Bb Major", "B Major", "C Minor", "C# Minor", "Db Minor", "D Minor", "D# Minor", "Eb Minor", "E Minor", "F Minor", "F# Minor", "Gb Minor", "G Minor", "G# Minor", "Ab Minor", "A Minor", "A# Minor", "Bb Minor", "B Minor"]; // [TAG] Musical key dropdown options

const FEELS = ["Straight", "Swing", "Shuffle", "Triplet Feel", "Half-Time", "Double-Time", "Four-on-the-floor", "March", "Waltz Feel", "Bossa Nova Feel", "Jazz Latin", "Galloping Metal"]; // [TAG] Groove/feel dropdown options

// Tempo is now purely a *term*
const TEMPO_TERMS = [ // [TAG] Musical tempo terminology used in UI
  { term: "Larghissimo (24≤ BPM)"},
  { term: "Grave (25–45 BPM)"},
  { term: "Largo (40–60 BPM)"},
  { term: "Larghetto (60–66 BPM)" },
  { term: "Adagio (66–76 BPM)" },
  { term: "Adagietto (72–80 BPM)" },
  { term: "Andante (76–108 BPM)" },
  { term: "Andantino (80–112 BPM)" },
  { term: "Moderato (108–120 BPM)" },
  { term: "Allegretto (112–120 BPM) "},
  { term: "Allegro (120–156 BPM)"},
  { term: "Vivace (156–176 BPM)"},
  { term: "Vivacissimo (172–184 BPM)" },
  { term: "Presto (168–200 BPM)" },
  { term: "Prestissimo (≥ 200 BPM)" }
];

const TIME_SIGNATURE_OPTIONS = ["4/4", "3/4", "2/4", "5/4", "6/8", "7/8"]; // [TAG] Time signature dropdown

const LYRICS_STYLES = ["Narrative", "Poetic", "Storytelling", "Motivational", "Call & Response", "Modern Slang", "Character POV", "Dialogue-style", "Minimal"]; // [TAG] Lyric writing style dropdown

// Singing delivery styles (not singer identity)
const SINGING_STYLES = [ // [TAG] Vocal technique dropdown
  "Default / Any",
  "Belting",
  "Falsetto",
  "Head Voice",
  "Chest Voice",
  "Breathy",
  "Raspy / Gritty",
  "Smooth / Legato",
  "Staccato / Punchy",
  "Vibrato",
  "Straight Tone",
  "Melismatic / Runs",
  "Gospel / Soulful",
  "Operatic / Classical",
  "Scat",
  "Whispery / Intimate",
  "Spoken / Sprechgesang",
  "Rap",
  "Yodel"
];

document.addEventListener("DOMContentLoaded", () => { // [TAG] Runs once HTML is fully loaded

  const clean = (s) => (s || "").toString().trim(); // [TAG] Helper: trim any string safely
  const nonEmpty = (arr) => arr.map(clean).filter(Boolean); // [TAG] Remove empty strings from arrays

  const dom = { // [TAG] Cache ALL DOM elements once for performance

    // Composition
    genreContainer: document.getElementById("genre-container"),
    addGenreBtn: document.getElementById("add-genre-btn"),
    influencesContainer: document.getElementById("influences-container"),
    influenceArtists: document.getElementById("influence-artists"),
    influenceAlbums: document.getElementById("influence-albums"),
    influenceTracks: document.getElementById("influence-tracks"),
    addInfluenceArtistBtn: document.getElementById("add-influence-artist-btn"),
    addInfluenceAlbumBtn: document.getElementById("add-influence-album-btn"),
    addInfluenceTrackBtn: document.getElementById("add-influence-track-btn"),

    // Song controls
    singingStyle: document.getElementById("singing-style"),
    tempoTerm: document.getElementById("tempo-term"),
    timeSig: document.getElementById("time-sig"),
    songKey: document.getElementById("song-key"),
    songFeel: document.getElementById("song-feel"),
    songDesc: document.getElementById("song-desc"),

    // Lyrics
    lyricsKeywords: document.getElementById("lyrics-keywords"),
    lyricsStyle: document.getElementById("lyrics-style"),
    lyricsTextarea: document.getElementById("lyrics"),
    lyricsBtn: document.getElementById("lyrics-btn"),

    // Generate button
    genBtn: document.getElementById("generate-btn"),
    btnText: document.getElementById("btn-text"),
    btnLoader: document.getElementById("btn-loader"),

    // Vocal section
    vocalStyle: document.getElementById("vocal-style"),
    instrumental: document.getElementById("instrumental-toggle"),

    // Persona system
    personaEnabled: document.getElementById("persona-enabled"),
    personaStatus: document.getElementById("persona-status"),
    personaTrack: document.getElementById("persona-track"),
    personaName: document.getElementById("persona-name"),
    personaDesc: document.getElementById("persona-desc"),
    createPersonaBtn: document.getElementById("create-persona-btn"),
    clearPersonaBtn: document.getElementById("clear-persona-btn"),

    // Output area
    preview: document.getElementById("prompt-preview"),
    msg: document.getElementById("message-box"),
    audioContainer: document.getElementById("audio-container"),
    slot1: document.getElementById("audio-slot-1"),
    slot2: document.getElementById("audio-slot-2")
  };
  // =============================
  // DYNAMIC UI BUILDERS
  // =============================

  function createGenreRow(allowRemove = true) { // [TAG] Creates a row containing a genre dropdown (+ remove button)
    const row = document.createElement("div");
    row.className = "genre-row";
    row.style.display = "flex";
    row.style.gap = "0.5rem";

    const select = document.createElement("select");
    select.className = "form-select";

    // Fill dropdown with every Genre + Subgenre combination
    for (const g in GENRES) {
      GENRES[g].forEach(sub => {
        const option = document.createElement("option");
        option.value = `${g} (${sub})`;
        option.textContent = `${g} - ${sub}`;
        select.appendChild(option);
      });
    }

    // Remove button
    const rmBtn = document.createElement("button");
    rmBtn.className = "secondary-btn";
    rmBtn.textContent = "✖";
    rmBtn.onclick = () => { row.remove(); updatePreview(); };

    if (allowRemove) row.append(select, rmBtn);
    else row.append(select);

    return row;
  }

  function createInfluenceItemRow(kind) { // [TAG] Creates an input row for Artist / Album / Track influence
    const row = document.createElement("div");
    row.className = "genre-row influence-item-row";

    const input = document.createElement("input");
    input.className = "form-input";

    if (kind === "artist") input.placeholder = "Artist (e.g. Daft Punk)";
    if (kind === "album") input.placeholder = "Album (e.g. Discovery)";
    if (kind === "track") input.placeholder = "Track (e.g. One More Time)";

    input.setAttribute("data-influence-kind", kind);

    const rmBtn = document.createElement("button");
    rmBtn.className = "secondary-btn";
    rmBtn.textContent = "✖";
    rmBtn.title = "Remove";
    rmBtn.onclick = () => { row.remove(); updatePreview(); };

    row.append(input, rmBtn);
    return row;
  }

  // =============================
  // MUSIC PROMPT BUILDER
  // =============================
  function buildMusicPrompt() { // [TAG] Converts UI selections → Suno STYLE prompt

      const genreChoices = nonEmpty(
        Array.from(dom.genreContainer.querySelectorAll("select")).map(s => s.value)
      );

      const artistInfl = nonEmpty(
        Array.from(dom.influenceArtists?.querySelectorAll("input") || []).map(i => i.value)
      );
      const albumInfl = nonEmpty(
        Array.from(dom.influenceAlbums?.querySelectorAll("input") || []).map(i => i.value)
      );
      const trackInfl = nonEmpty(
        Array.from(dom.influenceTracks?.querySelectorAll("input") || []).map(i => i.value)
      );

      const genreStr = genreChoices.length ? genreChoices.join(", ") : "any genre";

      const singingStyle = clean(dom.singingStyle?.value) || "Default / Any";
      const tempo = clean(dom.tempoTerm?.value) || "any";
      const timeSignature = clean(dom.timeSig?.value) || "4/4";
      const key = clean(dom.songKey?.value) || "any key";
      const feelRaw = clean(dom.songFeel?.value);
      const instructions = clean(dom.songDesc?.value) || "none";

      const instrumentalOnly = !!dom.instrumental.checked;
      const vocalStyle = instrumentalOnly ? "instrumental" : (clean(dom.vocalStyle.value) || "vocals");

      let intro = `I want to generate a ${genreStr} track`;

      if (artistInfl.length) intro += `, influenced by the artist ${artistInfl.join(" / ")}`;
      if (albumInfl.length) intro += `, influenced by the album ${albumInfl.join(" / ")}`;
      if (trackInfl.length) intro += `, influenced by the song ${trackInfl.join(" / ")}`;

      intro += ".";

      const feelClause = feelRaw ? ` and the feel has to be ${feelRaw}` : "";

      const structureSentence = instrumentalOnly
        ? `With a ${tempo} tempo, the time signature is ${timeSignature}, the key has to be ${key}${feelClause}.`
        : `The singing style of the track is ${singingStyle}, with a ${tempo} tempo, the time signature is ${timeSignature}, the key has to be ${key}${feelClause}.`;

      const voiceSentence = instrumentalOnly
        ? "No voice, instrumental only."
        : `The voice has to be a ${vocalStyle}.`;

      return `${intro} ${structureSentence} Also create the track according to the following instructions: ${instructions}. ${voiceSentence}`;
  }
  // =============================
  // LYRICS PROMPT BUILDER
  // =============================
  function buildLyricsPrompt() { // [TAG] Converts UI selections → Lyrics-generation prompt
    const genreChoices = nonEmpty(
      Array.from(dom.genreContainer.querySelectorAll("select")).map(s => s.value)
    );
    const genreStr = genreChoices.length ? genreChoices.join(", ") : "any genre";

    const writingStyle = clean(dom.lyricsStyle?.value) || "any";
    const topicLang = clean(dom.lyricsKeywords?.value) || "any topic/language";

    return `Generate lyrics for a ${genreStr} track. The lyrics has to be written in a ${writingStyle} style and about: ${topicLang}.`;
  }

  function updatePreview() { // [TAG] Updates the Prompt Preview UI box with final prompts
    const musicP = buildMusicPrompt();
    const lyricsP = buildLyricsPrompt();

    // Preview must show the exact prompts being sent.
    dom.preview.textContent = `${musicP}\n\n${lyricsP}`;
  }

  // =============================
  // PERSONA (Voice Consistency)
  // =============================

  const PERSONA_STORAGE_KEY = "ai_artist_persona_v1"; // [TAG] LocalStorage key where persona state is saved
  const LINKED_STATE_STORAGE_KEY = "ai_artist_linked_state_v1"; // [TAG] LocalStorage key linking persona + character snapshot

  let personaState = { // [TAG] Persona data (used to reuse singer voice via personaId)
    personaId: "",
    name: "",
    description: "",
    enabled: false,
    sourceTaskId: "",
    sourceAudioId: "",
    // Linked Character snapshot (first portrait + anchor URL)
    linkedPortraitUrl: "",
    linkedAnchorUrl: "",
    linkedCharacterStored: null
  };

  // Load persona state from localStorage (if it exists)
  try {
    const saved = localStorage.getItem(PERSONA_STORAGE_KEY);
    if (saved) personaState = { ...personaState, ...JSON.parse(saved) };
  } catch (e) {
    console.warn("[PERSONA] Failed to load saved persona:", e);
  }

  function savePersonaState() { // [TAG] Persist personaState in localStorage + refresh persona UI
    try {
      localStorage.setItem(PERSONA_STORAGE_KEY, JSON.stringify(personaState));
    } catch (e) {
      console.warn("[PERSONA] Failed to save persona:", e);
    }
    updatePersonaUI();
  }

  function getCharacterSnapshotForLinking() { // [TAG] Reads snapshot from Character app via window API
    try {
      if (window.AIArtistCharacter && typeof window.AIArtistCharacter.getSnapshot === "function") {
        return window.AIArtistCharacter.getSnapshot();
      }
    } catch (e) {
      console.warn("[LINK] Failed to read character snapshot from window:", e);
    }
    return null;
  }

  function saveLinkedState() { // [TAG] Stores persona + character snapshot together (sync between apps)
    try {
      const characterSnap = getCharacterSnapshotForLinking();
      const payload = {
        persona: personaState,
        character: characterSnap
      };
      localStorage.setItem(LINKED_STATE_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn("[LINK] Failed to save linked state:", e);
    }
  }

  function clearLinkedStateStorage() { // [TAG] Removes linked persona+character record from localStorage
    try { localStorage.removeItem(LINKED_STATE_STORAGE_KEY); } catch {}
  }

  function updatePersonaUI() { // [TAG] Updates persona UI status label + enable toggle state
    if (!dom.personaStatus) return;

    const hasPersona = !!personaState.personaId;
    dom.personaEnabled.disabled = !hasPersona;
    dom.personaEnabled.checked = hasPersona ? !!personaState.enabled : false;

    if (hasPersona) {
      dom.personaStatus.textContent = `Active Persona: ${personaState.name || personaState.personaId}`;
      dom.personaStatus.classList.add("persona-status--active");
    } else {
      dom.personaStatus.textContent = "No active persona.";
      dom.personaStatus.classList.remove("persona-status--active");
    }
  }
  async function createPersonaFromSelectedTrack() { // [TAG] Calls backend to create Persona from Track 1/2 (voice consistency)
    if (!dom.createPersonaBtn) return;

    const trackIndex = dom.personaTrack?.value;
    if (trackIndex === "") {
      dom.msg.textContent = "Select Track 1 or Track 2 first.";
      return;
    }

    const clips = window.__lastMusicClips || []; // [TAG] Cached tracks from last successful generation
    const clip = clips[Number(trackIndex)];
    const taskId = window.__lastMusicTaskId || ""; // [TAG] Cached taskId from last generation

    if (!taskId || !clip || !clip.id) {
      dom.msg.textContent = "Generate a song first (wait until Track links appear), then select the track.";
      return;
    }

    const payload = { // [TAG] Payload sent to backend /generate_persona endpoint
      taskId: taskId,
      audioId: clip.id, // [TAG] Suno uses audioId (track ID)
      name: (dom.personaName?.value || "").trim() || "AI Artist Persona",
      description: (dom.personaDesc?.value || "").trim() || "Consistent singing persona based on the selected track."
    };

    dom.createPersonaBtn.disabled = true;
    dom.createPersonaBtn.textContent = "Creating Persona...";

    try {
      const res = await fetch(backendUrl + "/generate_persona", { // [TAG] Calls your backend server (UNCHANGED)
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (data.code !== 200 || !data.data || !data.data.personaId) {
        const msg = data.msg || data.error || "Persona creation failed.";
        throw new Error(msg);
      }

      // Replace active persona (overwrite with newly created persona)
      personaState.personaId = data.data.personaId;
      personaState.name = data.data.name || payload.name;
      personaState.description = data.data.description || payload.description;
      personaState.enabled = true;
      personaState.sourceTaskId = payload.taskId;
      personaState.sourceAudioId = payload.audioId;

      // Link and persist current Character portrait + anchor (shared between apps)
      const charSnap = getCharacterSnapshotForLinking();
      if (charSnap) {
        personaState.linkedPortraitUrl = charSnap.portraitUrl || personaState.linkedPortraitUrl || "";
        personaState.linkedAnchorUrl = charSnap.anchorUrl || personaState.linkedAnchorUrl || "";
        personaState.linkedCharacterStored = charSnap.stored || personaState.linkedCharacterStored || null;
      }

      savePersonaState(); // [TAG] Save persona locally and refresh UI
      dom.msg.textContent = `Persona set: ${personaState.name}. Future generations will use it (when enabled).`;
      saveLinkedState(); // [TAG] Save combined persona+character snapshot
    } catch (e) {
      console.error(e);
      dom.msg.textContent = "Persona Error: " + e.message;
    } finally {
      dom.createPersonaBtn.disabled = false;
      dom.createPersonaBtn.textContent = "Create / Replace Persona from Selected Track";
    }
  }

  function clearPersona(triggeredByLink = false) { // [TAG] Reset personaState, clear storage, notify Character app if needed
    personaState = {
      personaId: "",
      name: "",
      description: "",
      enabled: false,
      sourceTaskId: "",
      sourceAudioId: "",
      linkedPortraitUrl: "",
      linkedAnchorUrl: "",
      linkedCharacterStored: null
    };
    savePersonaState();
    clearLinkedStateStorage();
    dom.msg.textContent = "Persona cleared.";

    // Notify Character app so both stay in sync (unless Character triggered it)
    if (!triggeredByLink) {
      try { window.dispatchEvent(new CustomEvent("aiartist:clearLinkedPersona", { detail: { source: "music" } })); } catch {}
    }
  }

  // Persona enable toggle
  if (dom.personaEnabled) {
    dom.personaEnabled.addEventListener("change", () => {
      personaState.enabled = dom.personaEnabled.checked && !!personaState.personaId;
      savePersonaState();
    });
  }

  // Persona buttons
  if (dom.createPersonaBtn) {
    dom.createPersonaBtn.addEventListener("click", createPersonaFromSelectedTrack);
  }

  if (dom.clearPersonaBtn) {
    dom.clearPersonaBtn.addEventListener("click", clearPersona);
  }

  // Listen for reset from Character app and clear persona in sync
  window.addEventListener("aiartist:clearLinkedPersona", (ev) => { // [TAG] Sync clear events between Character and Music apps
    const src = ev?.detail?.source;
    if (src === "music") return;
    clearPersona(true);
  });
  // =============================
  // INIT STATIC SELECTS (dropdowns)
  // =============================

  if (dom.singingStyle) { // [TAG] Populate Singing Style dropdown
    dom.singingStyle.innerHTML = SINGING_STYLES.map(s => `<option>${s}</option>`).join("");
    dom.singingStyle.value = "Default / Any";
  }

  if (dom.tempoTerm) { // [TAG] Populate Tempo Term dropdown
    dom.tempoTerm.innerHTML = TEMPO_TERMS.map(t => `<option value="${t.term}">${t.term}</option>`).join("");
    dom.tempoTerm.value = TEMPO_TERMS[0]?.term || "";
  }

  if (dom.timeSig) { // [TAG] Populate Time Signature dropdown
    dom.timeSig.innerHTML = TIME_SIGNATURE_OPTIONS.map(ts => `<option value="${ts}">${ts}</option>`).join("");
    dom.timeSig.value = "4/4";
  }

  if (dom.songKey) { // [TAG] Populate Song Key dropdown (keeps first "Key" option)
    dom.songKey.insertAdjacentHTML("beforeend", MUSICAL_KEYS.map(k => `<option>${k}</option>`).join(""));
  }

  if (dom.songFeel) { // [TAG] Populate Feel dropdown
    dom.songFeel.insertAdjacentHTML("beforeend", FEELS.map(f => `<option>${f}</option>`).join(""));
  }

  if (dom.lyricsStyle) { // [TAG] Populate Lyrics Style dropdown
    dom.lyricsStyle.innerHTML = LYRICS_STYLES.map(s => `<option>${s}</option>`).join("");
  }

  // =============================
  // INIT DYNAMIC LISTS
  // =============================

  dom.genreContainer.appendChild(createGenreRow(false)); // [TAG] Add first genre row (non-removable)

  if (dom.addGenreBtn) { // [TAG] Disable/hide "Add Genre" button (locked to 1 row)
    dom.addGenreBtn.style.display = "none";
    dom.addGenreBtn.disabled = true;
  }

  dom.influenceArtists?.appendChild(createInfluenceItemRow("artist")); // [TAG] Add first Artist influence input row

  // Add buttons for extra influence rows
  dom.addInfluenceArtistBtn.onclick = () => { // [TAG] Add another Artist influence input
    dom.influenceArtists.appendChild(createInfluenceItemRow("artist"));
    updatePreview();
  };
  dom.addInfluenceAlbumBtn.onclick = () => { // [TAG] Add another Album influence input
    dom.influenceAlbums.appendChild(createInfluenceItemRow("album"));
    updatePreview();
  };
  dom.addInfluenceTrackBtn.onclick = () => { // [TAG] Add another Track influence input
    dom.influenceTracks.appendChild(createInfluenceItemRow("track"));
    updatePreview();
  };

  // =============================
  // LISTENERS (auto-update preview)
  // =============================

  dom.genreContainer.addEventListener("change", updatePreview); // [TAG] Update preview when genre dropdown changes
  dom.influencesContainer.addEventListener("input", updatePreview); // [TAG] Update preview as user types influences

  // Attach listeners for multiple controls (select/change vs textarea/input)
  [
    dom.singingStyle, dom.tempoTerm, dom.timeSig, dom.songKey, dom.songFeel, dom.songDesc,
    dom.lyricsKeywords, dom.lyricsStyle, dom.vocalStyle, dom.instrumental
  ].forEach(el => {
    if (!el) return;
    const evt = (el.tagName === "SELECT" || el.type === "checkbox") ? "change" : "input";
    el.addEventListener(evt, updatePreview); // [TAG] Any edit triggers preview refresh
  });

  // =============================
  // API & LOGIC
  // =============================
  // =============================
  // GENERATE MUSIC (CALLS SERVER)
  // =============================
  async function generateMusic() { // [TAG] Sends music generation request to backend server
    const styleString = buildMusicPrompt(); // [TAG] Final STYLE prompt
    const lyrics = dom.lyricsTextarea.value; // [TAG] Lyrics text (optional)

    setLoading(true); // [TAG] Disable Generate button + show loader
    dom.msg.textContent = "";
    dom.audioContainer.classList.add("hidden");

    dom.slot1.innerHTML = '<div class="placeholder-text">Waiting...</div>';
    dom.slot2.innerHTML = '<div class="placeholder-text">Waiting...</div>';

    const payload = { // [TAG] Payload sent to backend /generate endpoint
      prompt: lyrics,
      style: styleString,
      title: "AI Song",
      instrumental: dom.instrumental.checked,
      model: "V4_5"
    };

    // Inject Persona if enabled (voice consistency)
    if (personaState && personaState.enabled && personaState.personaId) {
      payload.personaId = personaState.personaId; // [TAG] Add personaId to payload
    }

    console.log("[SENDING MUSIC]", payload);

    try {
      const response = await fetch(backendUrl + "/generate", { // [TAG] Calls YOUR backend (UNCHANGED)
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.code !== 200 || !data.data || !data.data.taskId) {
        throw new Error(data.msg || data.error || "Failed to start task.");
      }

      dom.msg.textContent = `Task Started (${data.data.taskId})...`;
      pollTask(data.data.taskId, "music"); // [TAG] Start polling for result
    } catch (e) {
      console.error(e);
      dom.msg.textContent = "Error: " + e.message;
      setLoading(false);
    }
  }

  // =============================
  // GENERATE LYRICS (CALLS SERVER)
  // =============================
  async function generateLyrics() { // [TAG] Sends lyrics generation request to backend
    const topic = buildLyricsPrompt();

    if (dom.lyricsBtn) {
      dom.lyricsBtn.innerText = "Writing...";
      dom.lyricsBtn.disabled = true;
    }

    dom.msg.textContent = "Generating Lyrics...";
    console.log("[SENDING LYRICS]", topic);

    try {
      const response = await fetch(backendUrl + "/generate_lyrics", { // [TAG] Calls backend endpoint
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: topic })
      });

      const data = await response.json();

      if (data.code !== 200 || !data.data || !data.data.taskId) {
        throw new Error(data.msg || "Failed to start lyrics task.");
      }

      pollTask(data.data.taskId, "lyrics"); // [TAG] Start polling for lyrics result
    } catch (e) {
      dom.msg.textContent = "Lyrics Error: " + e.message;
      resetLyricsBtn();
    }
  }
  // =============================
  // CLIP FINDER (fallback parser)
  // =============================
  function findClips(obj, found = []) { // [TAG] Recursively searches a response object to find audio clip entries
    if (!obj || typeof obj !== "object") return found;

    let validUrl = null;
    if (obj.audio_url) validUrl = obj.audio_url;
    else if (obj.audioUrl) validUrl = obj.audioUrl;
    else if (obj.url && typeof obj.url === "string" && (obj.url.includes(".mp3") || obj.url.includes(".wav"))) validUrl = obj.url;

    if (validUrl && typeof validUrl === "string" && validUrl.length > 5) {
      obj.audio_url = validUrl;
      if (obj.imageUrl) obj.image_url = obj.imageUrl;
      if (!obj.id && obj.clip_id) obj.id = obj.clip_id;
      found.push(obj);
    }

    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) findClips(obj[key], found);
    }

    return found;
  }

  // =============================
  // POLLING (backend /poll endpoint)
  // =============================
  async function pollTask(taskId, type) { // [TAG] Polls backend until music/lyrics task is ready
    let attempts = 0;

    const interval = setInterval(async () => { // [TAG] Poll every 5 seconds
      attempts++;

      try {
        const res = await fetch(`${backendUrl}/poll?taskId=${taskId}&type=${type}`); // [TAG] Backend poll call
        const result = await res.json();

        let status = "UNKNOWN";
        if (result.data && result.data.status) status = result.data.status;

        // =============================
        // MUSIC TASK HANDLING
        // =============================
        if (type === "music") {
          let clips = [];

          // Primary expected format (sunoData array)
          if (result.data && result.data.response && Array.isArray(result.data.response.sunoData)) {
            clips = result.data.response.sunoData;
          } else {
            // Fallback: scan whole response object
            clips = findClips(result);
          }

          const validClips = clips.filter(c => (c.audio_url || c.audioUrl) && (c.audio_url || c.audioUrl).length > 5);

          if (validClips.length > 0) {
            // Cache clips/taskId so Persona creation can use them later
            window.__lastMusicTaskId = taskId; // [TAG] Used by createPersonaFromSelectedTrack()
            window.__lastMusicClips = validClips; // [TAG] Used by createPersonaFromSelectedTrack()

            if (validClips[0]) updateSlotUI(dom.slot1, validClips[0], "Track 1"); // [TAG] Render Track 1
            if (validClips[1]) updateSlotUI(dom.slot2, validClips[1], "Track 2"); // [TAG] Render Track 2

            dom.audioContainer.classList.remove("hidden"); // [TAG] Show audio area

            if (status === "SUCCESS") {
              dom.msg.textContent = "Complete!";
              clearInterval(interval);
              setLoading(false);
            } else {
              dom.msg.textContent = "Audio Link Received...";
              // If at least 2 tracks exist, stop early
              if (validClips.length >= 2) {
                clearInterval(interval);
                setLoading(false);
              }
            }
          } else {
            dom.msg.textContent = `Status: ${status} (${attempts})`;
          }

        // =============================
        // LYRICS TASK HANDLING
        // =============================
        } else if (type === "lyrics") {
          if (status === "SUCCESS") {
            const r = result.data?.response?.data;
            let text = "";

            if (Array.isArray(r)) text = r[0].text;
            else if (r?.text) text = r.text;

            if (text) dom.lyricsTextarea.value = text; // [TAG] Insert generated lyrics into textarea

            clearInterval(interval);
            resetLyricsBtn();
          }
        }

        // Stop polling after too many attempts
        if (attempts >= 100) clearInterval(interval);

      } catch (e) {
        console.error(e);
      }
    }, 5000);
  }
  // =============================
  // SLOT UI RENDERER
  // =============================
  function updateSlotUI(slotDiv, clip, trackName) { // [TAG] Renders Track 1/2 UI (image, id, open link)
    if (!slotDiv || !clip) return;

    const url = clip.audio_url || clip.audioUrl || ""; // [TAG] MP3/WAV URL for playback
    const id = clip.id || "Unknown"; // [TAG] Track ID used for Persona creation
    const imageUrl = clip.image_url || clip.imageUrl || ""; // [TAG] Artwork image URL
    const safeId = id.replace(/['"\\]/g, ""); // [TAG] Clean ID to avoid breaking HTML string

    const imageHtml = imageUrl ? `<img src="${imageUrl}" class="track-image">` : ""; // [TAG] Only show image if present

    slotDiv.innerHTML = `
      <div style="overflow:hidden; margin-bottom:10px;">
        ${imageHtml}
        <span class="slot-label" style="color:#f59e0b; font-weight:bold;">${trackName}</span>
      </div>
      <div class="id-badge">
        <strong>ID:</strong> ${safeId.substring(0,8)}...
        <button class="copy-btn" onclick="navigator.clipboard.writeText('${safeId}').then(()=>alert('Copied'))">Copy</button>
      </div>
      <a href="${url}" target="_blank" class="link-btn">🎵 Open Song</a>
    `;
  }

  // =============================
  // LOADING STATE (Generate button)
  // =============================
  function setLoading(isLoading) { // [TAG] Toggles Generate button disabled + swaps text/loader
    dom.genBtn.disabled = isLoading;
    if (isLoading) {
      dom.btnText.classList.add("hidden");
      dom.btnLoader.classList.remove("hidden");
    } else {
      dom.btnText.classList.remove("hidden");
      dom.btnLoader.classList.add("hidden");
    }
  }

  // =============================
  // RESET LYRICS BUTTON
  // =============================
  function resetLyricsBtn() { // [TAG] Restores lyrics button after completion/error
    dom.lyricsBtn.innerText = "Write Lyrics with AI";
    dom.lyricsBtn.disabled = false;
  }

  // =============================
  // FINAL EVENT WIRING
  // =============================
  dom.genBtn.addEventListener("click", generateMusic); // [TAG] Generate Song button
  dom.lyricsBtn.addEventListener("click", generateLyrics); // [TAG] Write Lyrics button

  updatePersonaUI(); // [TAG] Refresh persona status UI on load
  updatePreview(); // [TAG] Render initial prompt preview on load
}); // [TAG] End DOMContentLoaded init
