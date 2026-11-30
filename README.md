# Nihongo World V5 🇯🇵

A responsive Japanese-learning web application with Nepali explanations, beginner lessons, quizzes, vocabulary search, flashcards, JLPT topic paths, a writing practice canvas, browser speech input/output, and a secure server-side AI tutor.

## Important: what is and isn't automatic
- The site UI and learning tools work locally without an AI key.
- The real AI tutor needs an Gemini API key configured privately on the server.
- A ChatGPT subscription does not include Gemini API usage. Google AI Studio usage is subject to Google’s current quotas and billing terms.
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
   GEMINI_API_KEY=private_key_here
   GEMINI_MODEL=gemini-2.5-flash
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
This project needs a Node.js host because the AI key must remain server-side. Do not use a static-only host such as GitHub Pages for the AI-connected version. Deploy the full folder to a Node.js hosting provider and set `GEMINI_API_KEY`, `GEMINI_MODEL` and `PORT` as private environment variables in the host dashboard. Do not upload `.env`.

## Files
- `index.html` — page structure
- `style.css` — design and responsive layout
- `app.js` — lessons, quizzes, vocabulary, flashcards, writing, voice and progress
- `server.js` — secure AI tutor endpoint
- `package.json` — dependencies and commands
- `.env.example` — private configuration template


## V5 vocabulary library
The Word Universe contains a curated, expandable starter collection grouped by JLPT N5–N1 and topic, with Japanese, romaji, English glosses, and Nepali meanings. It is not an exhaustive dictionary of every Japanese word.


## What's new in V5
- Word Universe: 200 curated entries with Japanese, romaji, English glosses, Nepali meanings, JLPT level, and topic.
- Search across Japanese, romaji, English, Nepali, level, and topic.
- Filter the word list by JLPT N5, N4, N3, N2, N1 and topic.
- Existing V4 learning progress is read as a migration fallback when the V5 progress key is not present.
- Existing lessons, flashcards, JLPT paths, writing practice, speech input/output, and Hana server integration are retained.

The vocabulary is a curated, expandable learning collection, not an exhaustive dictionary of every Japanese word. Word meanings can vary with context.

## Word Universe: large dictionary imports
- Dictionary accepts JSON and CSV vocabulary packs, deduplicates by Japanese headword, supports up to 100,000 imported entries, and stores imports in the current browser's local storage.
- The dictionary uses 100-row pages so large lists remain responsive.
- `dictionary/import-format.json` is a sample import.
- `tools/convert_jmdict.py` converts an EDRDG JMdict XML or `.gz` file into an importable JSON pack with Japanese headwords, kana readings, and English glosses. It intentionally leaves romaji, Nepali meanings and JLPT classification unfilled rather than inventing them.
- JMdict attribution and licence requirements are documented in `dictionary/README.md`. JMdict-derived redistributed data must follow EDRDG's CC BY-SA 4.0 conditions and monthly update requirement.

## Automatic 12,000-entry dictionary

The Word Universe page now requests up to 12,000 real entries from the JMdict English dictionary automatically through `/api/dictionary`. No JSON/CSV import, Python installation, or manual conversion is required. The server downloads the source on first use and caches the parsed entries in memory for that running server process. The website needs an internet connection to retrieve this dictionary. If the EDRDG source cannot be reached, the existing built-in starter vocabulary remains available and the page displays an availability message.

The JMdict source provides Japanese headwords, kana readings, and English glosses. It does not provide Nepali translations or official JLPT level labels for every entry, so those fields are intentionally left blank/Unclassified rather than guessed. The reading column displays kana when romaji is not available.

**Dictionary attribution:** JMdict, Electronic Dictionary Research and Development Group (EDRDG), https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project. The dictionary files are distributed under the Creative Commons Attribution-ShareAlike 4.0 International licence: https://creativecommons.org/licenses/by-sa/4.0/. This project is not endorsed by EDRDG. The dictionary data is served from the official EDRDG download host at runtime.

## Tutor availability

Hana includes a small offline practice mode for basic phrases when no AI provider key is configured. Full generative AI tutoring still requires a private server-side API key and may incur provider charges. Never place a secret key in browser JavaScript or commit it to GitHub. A parent or guardian should handle any account, billing, and secret-key configuration.

## Gemini AI connection (V5.1)
- Hana now sends chat requests to Google Gemini from the server using the private `GEMINI_API_KEY` environment variable.
- The API key must never be placed in `app.js`, `index.html`, or any public GitHub file.
- Default model: `gemini-2.5-flash`; it can be changed with the private `GEMINI_MODEL` environment variable if supported by the account.
- The tutor sends the recent chat history to Gemini so Hana can follow the current conversation. This is session context, not permanent account memory.
- Google API quotas, availability and possible charges depend on the Google account/project. Ask a parent or guardian to manage the account and billing.
