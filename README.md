# Nihongo World — Hana OpenRouter V7 🇯🇵

This release switches the Hana tutor backend from Gemini to OpenRouter while keeping the V6 website UI, lessons, JLPT paths, vocabulary/dictionary, flashcards, writing practice, local chat memory, browser speech input/output, and attachment interface.

## What changed
- AI backend uses OpenRouter Chat Completions (`https://openrouter.ai/api/v1/chat/completions`).
- Default model is `openrouter/free`, OpenRouter's free-model router. Free model availability, rate limits, and supported features can change; this does not guarantee unlimited requests.
- API key stays on the server as `OPENROUTER_API_KEY`; never put it in `app.js`, `index.html`, GitHub, or a screenshot.
- Images are sent as image inputs and PDFs as file inputs. A selected free model/provider must support the requested modality; otherwise Hana returns a readable error. PDF text parsing uses the Cloudflare AI parser option.
- Live web search is available in the backend but is disabled by default (`OPENROUTER_ENABLE_WEB_SEARCH=false`) because OpenRouter web search may have separate charges. Only the account owner/guardian should review and enable it.
- Browser voice remains browser-based speech recognition and speech synthesis; it is not a live audio model connection.
- Memory and chat history remain in each visitor's browser local storage, not a shared cloud database.

## Update the existing GitHub repository and Render service
1. Download and extract this ZIP.
2. Back up your current GitHub repository first (or make a new branch).
3. Open https://github.com/Unishaha/nihongo-world-v4.
4. Open the extracted `nihongo-world-openrouter-v7` folder. Upload the *contents* of that folder to the repository root, replacing the matching project files. Do not upload the ZIP itself.
5. Commit the changes to the branch connected to Render.
6. Open https://dashboard.render.com/ and select the existing Nihongo World web service.
7. In Environment, make sure `OPENROUTER_API_KEY` is present. Keep its value private. Add `OPENROUTER_MODEL` = `openrouter/free` if desired; the code already defaults to this. Do not delete `GEMINI_API_KEY` yet; it is no longer used by this release, but keep it until the new deployment is confirmed.
8. Leave `OPENROUTER_ENABLE_WEB_SEARCH` unset or `false` for now. Enabling it may incur separate search charges and should be reviewed by the account owner/guardian.
9. Save the environment changes if prompted. Wait for Render to show **Live**.
10. Test https://YOUR-SITE/api/health. It should report `provider: OpenRouter`, `aiConfigured: true`, and `model: openrouter/free`. Then open the site and test a short text question.

## Local setup (optional)
- Node.js 20 or newer.
- Run `npm install`, set `OPENROUTER_API_KEY` in a private `.env`, then run `npm start`.
- Never commit `.env`.

## Troubleshooting
- `aiConfigured: false`: the Render variable name must be exactly `OPENROUTER_API_KEY`; save and redeploy.
- 401/403: key or account access rejected.
- 402: account credit/spending limit issue; ask the account owner/guardian to review it.
- 429: OpenRouter model/account rate limit reached.
- 404 on an attachment: the currently routed free model may not support that image/file type; try text chat or a supported model.
- `OPENROUTER/free` may have daily limits or temporary model availability changes.
- If a deploy fails, inspect Render Logs; do not paste API keys into chat.

## Files
- `index.html`, `style.css`, `app.js`: site UI, academy, chat, local memory, browser voice and uploads.
- `server.js`: secure OpenRouter backend and online JMdict endpoint.
- `package.json`: server dependencies.
- `dictionary/`, `tools/`: dictionary data format and converter.
