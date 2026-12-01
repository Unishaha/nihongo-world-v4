# Nihongo World — Hana Ultimate (v6)

Gemini-powered Japanese academy and AI workspace. Existing V5 lessons, quizzes, JLPT paths, vocabulary, dictionary import tools, flashcards, writing practice and progress tracker are retained.

## Included features
- Gemini general AI chat and Japanese tutoring with Nepali explanations.
- Animated CSS-built holographic Hana avatar (stylized 2.5D visual, not a downloaded full 3D model).
- Browser speech recognition and text-to-speech. This is not continuous Gemini Live audio. Microphone support varies by browser and requires permission.
- Smart memory: chat history and learner notes saved in this browser's local storage; editable and clearable. No cloud sync or account database.
- Image understanding: JPG, PNG, WEBP, GIF; document understanding: PDF, TXT, MD and CSV. Binary file size limit 6 MB. DOCX/XLSX/PPTX are not supported.
- Optional Google Search grounding with source links when Gemini returns citations.
- Existing Japanese Academy: lessons, quizzes, flashcards, JLPT N5–N1, dictionary and writing dojo.

## Safety and privacy
A parent/guardian should manage the Google AI Studio account, API key, quotas and any billing. Never share the API key or put it in GitHub, browser code or screenshots. Store it only in Render Environment. Gemini API usage is separate from ChatGPT and availability/pricing/quotas can change. Avoid uploading private documents. Uploaded files are sent to Gemini only when the user sends the message. This public website has no user login or per-user server database; monitor usage and rate limits.

## Update the existing Render deployment
1. Extract this ZIP.
2. Back up the existing GitHub repository or create a branch.
3. Open https://github.com/Unishaha/nihongo-world-v4.
4. Choose Add file → Upload files. Upload the *contents* of the extracted `nihongo-world-v6` folder, not the ZIP.
5. Commit the changes to the branch connected to Render.
6. Open https://dashboard.render.com/ and select `nihongo-world-v4`.
7. In Environment, confirm `GEMINI_API_KEY` is present. Do not reveal its value. This release pins `gemini-3.8-flash` in `server.js`, so an old `GEMINI_MODEL` environment variable cannot override the model. You may delete the old `GEMINI_MODEL` variable in Render, but it is no longer required.
8. Save changes and wait for the service to show Live.
9. Open the site, refresh, and test a simple chat message. Then test search, image/PDF upload, voice, memory, lessons and dictionary.

## Local setup (optional)
1. Install Node.js 20+.
2. Open this folder in VS Code and run `npm install`.
3. Copy `.env.example` to `.env`. A parent/guardian adds the private key locally:
   ```env
   GEMINI_API_KEY=your_private_key
      PORT=3000
   ```
4. Run `npm start` and open http://localhost:3000. Never commit `.env`.

## Troubleshooting
- Key not configured: check Render Environment variable name exactly `GEMINI_API_KEY`.
- 429: quota/rate limit reached; wait and check AI Studio limits.
- 400/403: verify key, project, model access and upload type.
- Build failed: inspect Render Events/Logs; Node 20+ required.
- Mic not available: use current Chrome/Edge, allow microphone, and use HTTPS or localhost.
- No web citations: some questions return no source chunks; turn on Live web search and ask for current information.
- Dictionary unavailable: online JMdict needs outbound internet; built-in words remain.

## Project files
`index.html` UI; `style.css` styling/avatar; `app.js` lessons, progress, chat, memory, voice and uploads; `server.js` secure Gemini API and dictionary; `package.json` dependencies; `.env.example` configuration template; `dictionary/` attribution/import format; `tools/convert_jmdict.py` optional dictionary converter.

## Model fix in this build
The backend uses the fixed model ID `gemini-3.8-flash` for both `/api/health` and tutor requests. This prevents a stale Render `GEMINI_MODEL=gemini-2.5-flash` setting from silently selecting the retired model. The Gemini API key must still be valid and permitted to use the model; the ZIP cannot verify your private Render credentials or quota.
