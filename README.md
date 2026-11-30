# Nihongo World V4 🇯🇵

A responsive Japanese-learning web application with Nepali explanations, beginner lessons, quizzes, vocabulary search, flashcards, JLPT topic paths, a writing practice canvas, browser speech input/output, and a secure server-side AI tutor.

## Important: what is and isn't automatic
- The site UI and learning tools work locally without an AI key.
- The real AI tutor needs an OpenAI API key configured privately on the server.
- A ChatGPT subscription does not include API usage; API usage may be billed separately.
- Ask a parent or guardian to manage the API account, billing and deployment. Never share the key with anyone or paste it into browser files.
- Browser speech uses the device's built-in Japanese speech voices. Microphone transcription is browser-dependent and works best in current Chrome/Edge on localhost or HTTPS.
- Progress is saved in this browser using localStorage. User accounts and cloud sync are not included.

## Run locally
1. Install Node.js 20 or newer.
2. Extract this ZIP and open the `nihongo-world-v4` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Copy `.env.example` and rename the copy to `.env`.
6. A parent/guardian should add the private API key in `.env`:
   ```
   OPENAI_API_KEY=private_key_here
   OPENAI_MODEL=gpt-5.5
   PORT=3000
   ```
7. Run `npm start`.
8. Open `http://localhost:3000`.

## Features
- Dashboard with XP, streak, lesson completion and daily practice time
- 10 starter lessons with study cards and quizzes
- AI Japanese tutor with Nepali explanations, conversation history, level selector and prompt suggestions
- Browser microphone input and Japanese speech playback
- Flashcards and word bank with search and pronunciation
- JLPT N5–N1 topic roadmaps and XP unlock thresholds
- Hiragana, Katakana and starter Kanji writing canvas with clear, undo and practice tracking
- Responsive layout for desktop and mobile
- Rate-limited tutor API endpoint and security headers

## Deploy
This project needs a Node.js host because the AI key must remain server-side. Do not use a static-only host such as GitHub Pages for the AI-connected version. Deploy the full folder to a Node.js hosting provider and set `OPENAI_API_KEY`, `OPENAI_MODEL` and `PORT` as private environment variables in the host dashboard. Do not upload `.env`.

## Files
- `index.html` — page structure
- `style.css` — design and responsive layout
- `app.js` — lessons, quizzes, vocabulary, flashcards, writing, voice and progress
- `server.js` — secure AI tutor endpoint
- `package.json` — dependencies and commands
- `.env.example` — private configuration template
