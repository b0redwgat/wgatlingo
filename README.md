# wgatlingo

[Open the Mandarin course](https://b0redwgat.github.io/wgatlingo/)

A free beginner course in spoken Mandarin and simplified Chinese. No sign-in, ads or energy limits. The 16 units contain 96 lessons, 16 repeatable Legendary challenges, 256 words and phrases, 12 tone examples and 326 traceable characters.

## Start here

- Click **Start** on the path or choose a unit from the colored banner. Learn two phrases at a time with pronunciation, meaning and normal or slow playback. **Try it** starts the questions. **Quick review** brings back the phrases without costing XP. Legendary challenges skip the hints.
- **Practice** includes targeted mistake review, weak words, speaking, listening, pinyin, tones, timed matching, typing and a searchable word bank. Keyboard shortcuts include 1–4 to select an answer and Enter to check or continue.
- **Characters** shows stroke order and lets you trace with a finger, pen or mouse.
- **Practice → Conversations** offers three animated guided calls, four roleplays, four listening stories and optional AI chat. Guided activities use scripted scenarios. You can save a transcript.
- **Profile → Settings → View all 30** opens the [coach gallery](https://b0redwgat.github.io/wgatlingo/coaches.html). Choose **Outfits** to browse all 60 signature looks together. Search by animal, nickname or outfit. Each coach has a classic look and two custom styles. The browser remembers one look per coach, separate from your avatar.
- **Settings** has separate volume controls for Mandarin and effects. The speaker by the lesson hearts opens these same controls. Changing either to 0% mutes it. Dark mode is the default. Characters and lesson controls respect your device’s reduced motion preference.
- Use browser Back and Forward to move between pages, dialogs and an open lesson. Your browser saves the current lesson after each answer. Reload to continue where you left off or use **Save & exit**, then **Resume** on Learn. Typed practice answers and the question order are included in local backups. Voice recordings and live speech transcripts are excluded.
- **Profile → Customize outfit → Avatar** lets you play as any of the 30 characters. Choose either of their signature looks, one of eight shared suits or individual hats, headphones, glasses and clothes. The shared suits support glasses. Signature looks come as complete outfits. You can swipe to change characters. Choose **Equip outfit** to save.
- **Profile** shows XP by day. Use the arrows to compare weeks. **Friends** and **Leaderboards** can refresh all friends added by username in one tap.
- **Friends → Live sync** pairs two devices. Create a room, privately share the eight-character code, compare the numbers on both devices and approve to exchange profiles. Each pairing updates the profiles once. It uses PeerJS Cloud for signaling and Google STUN. Pair only with someone you trust because a direct connection may reveal your network address. Some networks block these connections.
- **Friends → My code** is an alternative for asynchronous sharing. Send each other codes or links and open **Add friend** to preview and save them. Exchange new codes or use Live sync to refresh scores. Visit **Leaderboards** for the weekly standings.

## Storage and voice

Progress lives in this browser. Download a private backup in Settings before switching devices or clearing storage. Friendship features share a display name, character, outfit, random player ID, date, streak and learning statistics. Anyone with a friend code or link can read those fields.

**Profile → Choose username** publishes those same fields under an optional unique @username. Other learners can use **Friends → Add friend** to search for the exact handle. After adding a player, open their profile and choose **Refresh** to fetch their latest public score. A username belongs to one player profile and ignores capitalization. Display names can repeat.

The directory runs on a Cloudflare Worker with SQLite storage. Only your public profile updates there. A username is not a login for restoring lessons. Your private JSON backup contains the key that manages the username. Keep it safe and share only the friend code. Without that key you cannot reclaim the name after clearing data. You can rename or remove your public listing by selecting the handle on Profile. Previously saved copies held by friends remain on their devices.

The default microphone mode uses [browser speech recognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), which may send audio to a service. Use HTTPS, allow the microphone when prompted and try Chrome if your browser lacks recognition. Recognition checks the transcript against a phrase. It does not score the pitch of individual tones. The app does not save voice recordings.

**On-device recognition** downloads roughly 75 MB on first use, then runs [Whisper Tiny](https://huggingface.co/Xenova/whisper-tiny) in the browser using Transformers.js. Audio stays on the device in this mode. You can always use the word tiles or keyboard.

**AI chat** is optional. It needs WebGPU and downloads roughly 1 GB for [Qwen2.5 1.5B](https://huggingface.co/mlc-ai/Qwen2.5-1.5B-Instruct-q4f16_1-MLC) via [WebLLM](https://webllm.mlc.ai/). Model files come from Hugging Face, GitHub and jsDelivr. Generated replies can contain mistakes. Spoken AI replies need a Mandarin system voice. Guided calls and the 268 bundled lesson recordings work without this download.

## Running the site

Serve the project root as static files. For local development, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://localhost:8000). There is no build step. GitHub Pages serves the root of `main`. Change the cache version in `sw.js` when updating cached assets. The service worker caches the course and recordings played on the site, subject to browser storage limits.

The optional directory is deployed separately with `wrangler deploy --config server/wrangler.toml`. For a fork, change the allowed origin in `server/directory.mjs` and the endpoint in `directory.js`. Localhost pages can run the course without connecting to the public directory.

## Credits

Original exercises, artwork and code. Togif is based on a supplied sketch. The course uses [Hanzi Writer](https://hanziwriter.org/) and [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) stroke data. Fonts include Nunito, Baloo 2 and a course subset of Noto Sans SC. See [licenses](licenses/) for notices. Mandarin audio was synthesized with [Kokoro-82M v1.1 Chinese](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) and Misaki.

The learning path, practice features and unlimited challenges were informed by [Duolingo’s Chinese course overview](https://blog.duolingo.com/chinese-languages/), [practice guide](https://blog.duolingo.com/guide-to-duolingo-practice-hub/) and [Super overview](https://www.duolingo.com/help/11/super-duolingo). This is an independent project.
