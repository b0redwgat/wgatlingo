# wgatlingo

[Open wgatlingo](https://b0redwgat.github.io/wgatlingo/) · [Choose a language](https://b0redwgat.github.io/wgatlingo/#/languages)

Learn 43 languages from English for free. Choose a course by clicking the language name or flag. Your lesson path, mistakes, word bank and unfinished lessons are saved separately for each language. XP, streaks, friends and outfits belong to your profile. No sign-in, ads or energy limits.

The 41 shorter courses each have 36 lessons in six units, 96 words and phrases, six unit guides and six repeatable Legendary challenges. Practice greetings, food, shopping, introductions, planning and travel. The new material has been checked for structure and playable questions. Independent native-speaker review is still needed.

- Afrikaans, Albanian, Arabic, Bengali, Catalan, Croatian, Czech, Danish, Dutch, Estonian, Filipino, Finnish, French and German.
- Greek, Hebrew, Hindi, Hungarian, Icelandic, Indonesian, Irish, Italian, Japanese, Korean, Latvian, Lithuanian, Malay and Norwegian.
- Polish, Brazilian Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swahili, Swedish, Thai, Turkish, Ukrainian, Vietnamese and Welsh.

Japanese has 22 units with 132 lessons, 352 words and phrases and 22 Legendary challenges. Open **Kana & conversations** on Learn to study the two [kana syllabaries](https://www.irodori.jpf.go.jp/assets/data/Kana_all.pdf), long vowels and small kana. The path shows kana readings alongside kanji. You can answer in kana or type the romanization.

Mandarin Chinese has 24 units with 144 lessons, 24 Legendary challenges, 384 words and phrases, 12 tone examples and 365 traceable characters. Open **Tones & conversations** for pitch diagrams and listening drills.

Both courses have eight short guided dialogues under **Dialogs**. Learn both parts, choose a reply, then switch sides and build a reply from memory. Progress saves between steps. The first completion of each extra lesson awards 10 XP.

## How lessons work

Each topic pairs a model situation with a different situation to respond to. A pronunciation cue introduces the first two greetings in each language. The 297 worked examples highlight which part changes and what the pieces mean. Use **Guidebook → How sentences work** to inspect both versions or **Practice → Build sentences** to try one change and then assemble the sentence from memory.

- Missed questions come back after a short gap. **Quick review** and **Explain my answer** show what a form means in context. Completed lessons offer an optional spoken recall prompt with a hidden answer.
- **Review from memory** appears when vocabulary is due. Review intervals increase after successful recall on later days, from 1 to 3, 7, 14 and 30 days. Errors bring the next review back to tomorrow. The intervals are app design choices. New review records start as you answer questions in this version.

The design draws on [ACTFL’s guidance on understandable communication](https://www.actfl.org/news/use-of-the-target-language-in-the-classroom) and [the IES practice guide on worked examples, retrieval and spacing](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf). The Mandarin greeting note follows [The Open University’s pronunciation guide](https://www.open.edu/openlearn/mod/oucontent/view.php?id=106435&section=2.1).

## Start here

- Click **Start** on the path or choose a unit from the colored banner. Learn two phrases at a time with pronunciation, meaning and normal or slow playback. **Try it** starts the questions. **Quick review** brings back the phrases without costing XP. Legendary challenges skip the hints.
- **Practice** includes targeted mistake review, weak words, speaking, listening, timed matching, typing and a searchable word bank. Mandarin includes pinyin and tone quizzes. Courses written in other scripts also offer Latin pronunciation guides. Keyboard shortcuts include 1–4 to select an answer and Enter to check or continue.
- In Mandarin, **Characters** shows stroke order and lets you trace with a finger, pen or mouse.
- In Mandarin, **Practice → Conversations** offers three animated guided calls, four roleplays, four listening stories and optional AI chat. Guided activities use scripted scenarios. You can save a transcript.
- **Profile → Settings → View all 30** opens the [coach gallery](https://b0redwgat.github.io/wgatlingo/coaches.html). Choose **Outfits** to browse all 60 signature looks together. Search by animal, nickname or outfit. Each coach has a classic look and two custom styles. The browser remembers one look per coach, separate from your avatar.
- **Settings** has separate volume controls for voices and effects. The speaker by the lesson hearts opens these same controls. Changing either to 0% mutes it. Dark mode is the default. Characters and lesson controls respect your device’s reduced motion preference.
- Use browser Back and Forward to move between pages, dialogs and an open lesson. Your browser saves the current lesson after each answer. Reload to continue where you left off or use **Save & exit**, then **Resume** on Learn. Typed practice answers and the question order are included in local backups. Voice recordings and live speech transcripts are excluded.
- **Profile → Customize outfit → Avatar** lets you play as any of the 30 characters. Choose either of their signature looks, one of eight shared suits or individual hats, headphones, glasses and clothes. The shared suits support glasses. Signature looks come as complete outfits. You can swipe to change characters. Choose **Equip outfit** to save.
- **Profile** shows XP by day. Use the arrows to compare weeks. **Friends** and **Leaderboards** can refresh all friends added by username in one tap.
- **Friends → Live sync** pairs two devices. Create a room, privately share the eight-character code, compare the numbers on both devices and approve to exchange profiles. Each pairing updates the profiles once. It uses PeerJS Cloud for signaling and Google STUN. Pair only with someone you trust because a direct connection may reveal your network address. Some networks block these connections.
- **Friends → My code** is an alternative for asynchronous sharing. Send each other codes or links and open **Add friend** to preview and save them. Exchange new codes or use Live sync to refresh scores. Visit **Leaderboards** for the weekly standings.

## Storage and voice

Progress lives in this browser. Download a private backup in Settings before switching devices or clearing storage. Friendship features share a display name, character, outfit, random player ID, date, streak and learning statistics. Anyone with a friend code or link can read those fields.

**Profile → Choose username** publishes those same fields under an optional unique @username. Other learners can use **Friends → Add friend** to search for the exact handle. After adding a player, open their profile and choose **Refresh** to fetch their latest public score. A username belongs to one player profile and ignores capitalization. Display names can repeat.

The directory runs on a Cloudflare Worker with SQLite storage. Only your public profile updates there. A username is not a login for restoring lessons. Your private JSON backup contains the key that manages the username. Keep it safe and share only the friend code. Without that key you cannot reclaim the name after clearing data. You can rename or remove your public listing by selecting the handle on Profile. Previously saved copies held by friends remain on their devices.

Mandarin and Japanese have bundled recordings. Other courses use a matching voice from your browser for normal and slow playback. If a voice is unavailable, the lesson switches listening questions to translation. Speech support and pronunciation quality vary by language, device and browser.

The default microphone mode uses [browser speech recognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), which may send audio to a service. Use HTTPS, allow the microphone when prompted and try Chrome if your browser lacks recognition. Recognition checks the transcript against a phrase. It does not score the pitch of individual tones. The app does not save voice recordings.

**On-device recognition** downloads roughly 75 MB on first use, then runs [Whisper Tiny](https://huggingface.co/Xenova/whisper-tiny) in the browser using Transformers.js. Audio stays on the device in this mode. Irish requires browser recognition or text input. You can always use the word tiles or keyboard.

**AI chat** is optional. It needs WebGPU and downloads roughly 1 GB for [Qwen2.5 1.5B](https://huggingface.co/mlc-ai/Qwen2.5-1.5B-Instruct-q4f16_1-MLC) via [WebLLM](https://webllm.mlc.ai/). Model files come from Hugging Face, GitHub and jsDelivr. Generated replies can contain mistakes. Spoken AI replies need a Mandarin system voice. Guided calls and the bundled lesson recordings work without this download.

## Running the site

Serve the project root as static files. For local development, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://localhost:8000). There is no build step. Run `node tests/languages.cjs` to check course structure, answer matching, tile generation and flag assets. Run `node tests/teaching.cjs` to check the worked examples, situations and review schedule. Run `node tests/foundations.cjs` to verify the reading, listening, dialogue and stroke assets. GitHub Pages serves the root of `main`. Change the cache version in `sw.js` when updating cached assets. The service worker caches the course and recordings played on the site, subject to browser storage limits.

The optional directory is deployed separately with `wrangler deploy --config server/wrangler.toml`. For a fork, change the allowed origin in `server/directory.mjs` and the endpoint in `directory.js`. Localhost pages can run the course without connecting to the public directory.

## Credits

Original exercises, artwork and code. Flags from [flag-icons](https://github.com/lipis/flag-icons) are distributed under the [MIT license](assets/flags/LICENSE). Togif is based on a supplied sketch. The course uses [Hanzi Writer](https://hanziwriter.org/) and [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) stroke data. Fonts include Nunito, Baloo 2 and a course subset of Noto Sans SC. See [licenses](licenses/) for notices. Mandarin audio was synthesized with [Kokoro-82M v1.1 Chinese](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) and Misaki. Japanese uses [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) with the jf_alpha voice. These are synthetic voices and can mispronounce words.

The learning path, practice features and unlimited challenges were informed by [Duolingo’s Chinese course overview](https://blog.duolingo.com/chinese-languages/), [practice guide](https://blog.duolingo.com/guide-to-duolingo-practice-hub/) and [Super overview](https://www.duolingo.com/help/11/super-duolingo). This is an independent project.
