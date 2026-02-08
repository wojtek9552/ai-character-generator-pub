# AI Artist Studio

**AI Artist Studio** is a unified creative suite that combines generative visuals and generative audio into a single web application. It allows users to create consistent character identities with storyboards and compose full songs with lyrics and vocal personas.

## 1. Features

### 1.1 Character Generator (Frontend)

* **Identity Creation**: Define name, age, origin (Real World or Fantasy), and appearance details.
* **Text-to-Image Portraits**: Generates high-quality portraits using the Pollinations AI API (Flux model).
* **Storyboard Generation**: Creates consistent storyboard frames (action shots) using the initial portrait as an anchor reference (Image-to-Image).
* **Linked Personas**: Exports character identity to the Music Generator to create consistent "Singer Personas."

### 1.2 Music Generator (Full Stack)

* **Composition Engine**: Define genre, influences (Artist/Album/Track), tempo, time signature, and key.
* **AI Lyricist**: Auto-generate lyrics based on topic and mood.
* **Vocal Studio**: Choose between male/female vocals or instrumental.
* **Persona System**: Create specific vocal identities based on generated tracks to maintain voice consistency across multiple songs.
* **Audio Generation**: Powered by the SunoAPI via a Python Flask proxy.

---

## 2. Project Structure

```text
/
├── index_UPDATED.html      # Main entry point (UI Layout)
├── style_UPDATED.css       # Unified styling for Character and Music sections
├── ImageScript_UPDATED.js  # Frontend logic for Character generation (Pollinations API)
├── MusicScript.js          # Frontend logic for Music generation (Talks to server.py)
└── server.py               # Backend Proxy Server (Flask) handling SunoAPI requests

```

---

## 3. Prerequisites

* **Python 3.x**: Required to run the backend server.
* **API Keys**:
* **Pollinations AI Key**: (Optional/Paid tier) for faster/private image generation.
* **SunoAPI Key**: Required for music generation (from `sunoapi.org`).



---

## 4. Installation & Setup

### 4.1 Backend Setup (Music API Proxy)

The music generation requires a local Python server to handle requests securely and manage CORS.

1. Install the required Python packages:
```bash
pip install flask flask-cors requests

```


2. Open `server.py` and ensure your SunoAPI key is set:
```python
# Inside server.py
API_KEY = "YOUR_SUNOAPI_KEY_HERE"

```


3. Start the server:
```bash
python server.py

```


> You should see: `[SUCCESS] SERVER RUNNING on http://localhost:5000`



### 4.2 Frontend Configuration

1. Open `ImageScript_UPDATED.js`.
2. (Optional) Update the `POLLINATIONS_SECRET_KEY` if you have your own key:
```javascript
const POLLINATIONS_SECRET_KEY = "YOUR_KEY_HERE";

```


3. Open `MusicScript.js` and ensure the backend URL matches your Python server:
```javascript
const backendUrl = "http://localhost:5000";

```



### 4.3 Running the App

1. Ensure `server.py` is running in a terminal window.
2. Open `index_UPDATED.html` in your web browser.

---

## 5. Usage Guide

### 5.1 Generating a Character

1. **Identity**: Fill out Name, Age, and Origin.
2. **Visuals**: Select an instrument (optional) and describe appearance.
3. Click **Generate First Portrait**.
4. Once the portrait loads, the **Storyboard** section unlocks.
5. Select scenes for frames 1-5 (chosen by the user from 1 to 5 frames max) and click **Generate Storyboard Frames**.

### 5.2 Generating Music

1. **Composition**: Select Genres and add Influences (Artist/Track).
2. **Structure**: Pick Tempo, Key, and Time Signature.
3. **Lyrics**: Write your own or click **Write Lyrics with AI**.
4. **Vocals**: Select Male/Female or Instrumental.
* *Tip*: Use the "Persona Voice Consistency" box to link a character or reuse a previous voice.


5. Click **Generate Song**.
6. Wait for the task to complete; audio links will appear in the slots below.

---

## 6. Troubleshooting

### 6.1 "Failed to fetch" / Network Errors

* Ensure `server.py` is running.
* Check that `MusicScript.js` is pointing to `http://localhost:5000`.

### 6.2 Images not loading (CORS)

* Pollinations sometimes blocks direct canvas access. The app uses `crossOrigin="anonymous"`, but some browser security settings may still flag it.

### 6.3 Music Generation Stuck

* Check the terminal running `server.py` for error logs.
* Ensure your SunoAPI key has sufficient credits.

---

## 7. Security Note

This project contains API keys in the source code for demonstration purposes. **Do not commit real API keys to public repositories.**

* Use Environment Variables (`.env`) for the Python server.
* Use a secure backend proxy for the Frontend keys if deploying publicly.
