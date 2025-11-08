# Batman Study & Todo App

A Batman-themed productivity application with todo list, study timer, sticky notes, and AI chatbot integration.

## Features

- 🦇 **Todo List**: Track your missions with a Batman-themed task manager
- ⏱️ **Study Timer**: Set custom study sessions and track your progress
- 📝 **Sticky Notes**: Quick notes and reminders with colorful cards
- 🤖 **AI Chatbot**: Chat with Alfred AI assistant powered by Ollama
- 🔐 **Authentication**: Secure login with Firebase Authentication
- 💾 **Cloud Storage**: All data stored in Firebase Realtime Database

## Setup Instructions

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable **Authentication** > **Email/Password** sign-in method
4. Enable **Realtime Database** and set security rules:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

5. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Click on the web app icon (</>)
   - Copy the configuration values

6. Update `utils/firebaseConfig.js` with your actual Firebase credentials:
   - Replace `your-project-id` with your actual Firebase project ID
   - The `databaseURL` must be in format: `https://YOUR-PROJECT-ID-default-rtdb.firebaseio.com`
   - Copy all other values exactly as shown in Firebase Console

Example format:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "my-batman-app.firebaseapp.com",
  databaseURL: "https://my-batman-app-default-rtdb.firebaseio.com",
  projectId: "my-batman-app",
  storageBucket: "my-batman-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcdef"
};
```

**CRITICAL**: The `databaseURL` field must be a valid Firebase Realtime Database URL. If you see an error about parsing the Firebase URL, make sure:
- You've created a Realtime Database in Firebase Console
- The URL follows the format: `https://YOUR-PROJECT-ID-default-rtdb.firebaseio.com`
- Your project region is correct (some regions use different URL formats)

### 2. Ollama Setup (for AI Chatbot)

1. **Install Ollama**:
   ```bash
   # macOS/Linux
   curl -fsSL https://ollama.com/install.sh | sh
   
   # Windows
   # Download from https://ollama.com/download
   ```

2. **Pull a model**:
   ```bash
   ollama pull llama2
   ```

3. **Run Ollama**:
   ```bash
   ollama serve
   ```
   This starts the Ollama server on `http://localhost:11434`

4. **Test the connection**:
   ```bash
   curl http://localhost:11434/api/generate -d '{
     "model": "llama2",
     "prompt": "Hello!",
     "stream": false
   }'
   ```

### 3. Running the Application

Simply open `index.html` in your web browser. No build process or local server required!

## Terminal Commands Summary

### Firebase Setup Commands
No terminal commands needed - all configuration is done through the Firebase Console web interface.

### Ollama Setup Commands

```bash
# Install Ollama (macOS/Linux)
curl -fsSL https://ollama.com/install.sh | sh

# Pull the llama2 model
ollama pull llama2

# Start Ollama server
ollama serve

# Test Ollama (in a new terminal)
curl http://localhost:11434/api/generate -d '{
  "model": "llama2",
  "prompt": "Hello!",
  "stream": false
}'

# Alternative models you can try
ollama pull mistral
ollama pull codellama
ollama pull phi
```

### Common Ollama Commands

```bash
# List installed models
ollama list

# Remove a model
ollama rm llama2

# Show model information
ollama show llama2

# Run interactive chat
ollama run llama2
```

## Usage

1. **Sign Up/Login**: Create an account or login with email and password
2. **Todos**: Add and manage your daily tasks
3. **Timer**: Set study sessions and track your productivity
4. **Notes**: Create quick sticky notes and reminders
5. **Chat**: Ask questions to Alfred AI (requires Ollama running)

## Troubleshooting

### Ollama Connection Issues
- Make sure Ollama is running: `ollama serve`
- Check if the model is downloaded: `ollama list`
- Verify Ollama is accessible: `curl http://localhost:11434`

### Firebase Issues
- Double-check your Firebase configuration in `utils/firebaseConfig.js`
- Ensure Email/Password authentication is enabled
- Verify Realtime Database rules are set correctly

## Notes
- All data is stored per user in Firebase
- Sample tasks are automatically created for new users
- Study sessions are saved with timestamps
- The chatbot works offline with Ollama (no API keys needed)
