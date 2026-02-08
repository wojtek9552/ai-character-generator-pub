# ==========================================
# SUNOAPI.ORG BRIDGE (API Key Version)
# Run this: python server.py
# ==========================================

import os            # Access environment variables / OS utilities
import requests      # Used to call Suno API from backend
import time          # (Not heavily used here but available for delays/retries)
import json          # Pretty printing + debug dumps
from flask import Flask, request, jsonify  # Flask web server + JSON responses
from flask_cors import CORS                # Allow browser frontend to call backend

# --- CONFIGURATION ---
# PASTE YOUR SUNOAPI.ORG KEY HERE
API_KEY = ""   # Suno API key used for authorization

# --- SETUP ---
app = Flask(__name__)   # Create Flask app instance
CORS(app)               # Enable CORS so frontend (localhost:xxx) can call backend

BASE_URL = "https://api.sunoapi.org/api/v1"  # Base Suno API URL

def get_headers():
    # Helper to generate authorization headers for every Suno request
    return {
        "Authorization": f"Bearer {API_KEY}",   # Bearer token auth
        "Content-Type": "application/json"      # JSON request body
    }

# =========================================================
# 1. GENERATE MUSIC ENDPOINT (Frontend -> Flask -> Suno API)
# =========================================================
@app.route('/generate', methods=['POST'])
def proxy_generate():
    try:
        data = request.json   # Receive JSON from frontend
        
        # Debug logs in terminal
        print(f"[INFO] Music Request: {data.get('title')}")
        print(f"[INFO] Style Tags: {data.get('style')}") 
        
        # NOTE: Voice seed removed. Always generate new song (optional persona)
        url = f"{BASE_URL}/generate"
        
        # Payload sent to Suno API
        payload = {
            "customMode": True,
            "instrumental": data.get('instrumental', False),
            "model": data.get('model', "V4_5"),
            "prompt": data.get('prompt', ""),   # Lyrics text
            "style": data.get('style', ""),     # Music style tags
            "title": data.get('title', "AI Song"),
            "callBackUrl": "https://example.com/callback"  # Required dummy callback
        }

        # Optional Persona injection (same singer illusion)
        persona_id = data.get("personaId")
        if persona_id:
            payload["personaId"] = persona_id

        # Send request to Suno API
        response = requests.post(url, headers=get_headers(), json=payload)
        
        # If Suno returns error → forward it
        if response.status_code != 200:
            print("[ERROR] API Error:", response.text)
            return jsonify(response.json()), response.status_code
            
        # Return Suno response directly to frontend
        return jsonify(response.json())

    except Exception as e:
        print(f"Server Error: {e}")
        return jsonify({"error": str(e)}), 500


# =========================================================
# 1.5 GENERATE PERSONA (Voice Consistency endpoint)
# =========================================================
@app.route('/generate_persona', methods=['POST'])
def proxy_generate_persona():
    try:
        data = request.json or {}
        print(f"[INFO] Persona Request: taskId={data.get('taskId')} audioId={data.get('audioId')}")
        
        url = f"{BASE_URL}/generate/generate-persona"
        response = requests.post(url, headers=get_headers(), json=data)
        
        if response.status_code != 200:
            print("[ERROR] Persona API Error:", response.text)
            
        # Forward response to frontend
        return jsonify(response.json()), response.status_code
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# =========================================================
# 2. GENERATE LYRICS ENDPOINT
# =========================================================
@app.route('/generate_lyrics', methods=['POST'])
def proxy_lyrics():
    try:
        data = request.json
        print(f"[INFO] Lyrics Request: {data.get('prompt')}")
        
        url = f"{BASE_URL}/lyrics"
        payload = {
            "prompt": data.get('prompt', ""),  # Lyrics topic/style description
            "callBackUrl": "https://example.com/callback"
        }
        
        response = requests.post(url, headers=get_headers(), json=payload)
        return jsonify(response.json())

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# =========================================================
# 3. POLL TASK STATUS (Music + Lyrics)
# =========================================================
@app.route('/poll', methods=['GET'])
def proxy_poll():
    try:
        task_id = request.args.get('taskId')   # Task ID to check
        task_type = request.args.get('type', 'music')  # music OR lyrics
        
        # Choose correct endpoint depending on task type
        if task_type == 'lyrics':
            url = f"{BASE_URL}/lyrics/record-info?taskId={task_id}"
        else:
            url = f"{BASE_URL}/generate/record-info?taskId={task_id}"
            
        response = requests.get(url, headers=get_headers())
        data = response.json()
        
        # Debug logging in terminal
        status = "UNKNOWN"
        if data.get('data') and isinstance(data['data'], dict):
             status = data['data'].get('status', 'UNKNOWN')
        
        print(f"[POLL] Task: {task_id} | Status: {status}")
        
        # Dump full response when task succeeds (debugging)
        if status == 'SUCCESS' or status == 'FIRST_SUCCESS':
            print("--- SUCCESS DATA DUMP ---")
            print(json.dumps(data, indent=2))
            print("-------------------------")
        
        return jsonify(data)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# =========================================================
# START SERVER
# =========================================================
if __name__ == '__main__':
    print("[SUCCESS] SERVER RUNNING on http://localhost:5000")
    app.run(port=5000)   # Start Flask server on localhost:5000
