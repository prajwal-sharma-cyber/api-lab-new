# 🧪 API Lab New

**A simple, free API tester that runs in your browser.** Pick a method, paste a URL, press **Send**, and see the response — no install, no sign-up, no account.

Think of it as a tiny, beginner-friendly alternative to heavyweight API tools: everything on one page, in plain language, with a bonus **security-headers quick check** on every response.

> Original project written from scratch. Inspired by the idea of free, open-source, student-friendly API tools — no code or branding copied from any existing tool.

---

## 🎬 Demo video

Watch a 42-second demo: sending a real `GET https://dummyjson.com/products/1` request, reading the 200 OK response, the security-headers check, and history.

**[▶️ Watch the demo video](demo/index.html)** — opens a playable demo page in your browser (also works offline after cloning: open `demo/index.html`).

---

## 👩‍🎓 Who is this for?

- **Students** learning what an API is and wanting to *see* a real request/response.
- **Beginners** who find big API tools overwhelming.
- **IT support / SOC learners** who want a quick way to check an endpoint and its security headers.
- Anyone who needs a fast GET/POST test without installing software.

No coding knowledge needed to use it. If you can copy-paste a URL, you can use this.

---

## 🚀 How to access this project

### Option 1 — Just open the file (easiest, works offline for the UI)

1. Click the green **Code** button on GitHub → **Download ZIP**.
2. Unzip it.
3. Double-click **`index.html`** — it opens in your browser. Done.

### Option 2 — GitHub Pages (playable link)

Repo owner: **Settings → Pages → Deploy from a branch → `main` / (root) → Save.** After about a minute the app is live at
`https://prajwal-sharma-cyber.github.io/api-lab-new/`
*(Only treat that link as live once Pages is enabled and the page loads.)*

### Option 3 — Clone it

```bash
git clone https://github.com/prajwal-sharma-cyber/api-lab-new.git
cd api-lab-new
# then open index.html in your browser
```

**Requirements:** any modern browser (Chrome, Edge, Firefox, Safari). Nothing to install.

---

## ▶️ Your first request (step by step, 30 seconds)

1. Open the app. The URL box already contains `https://dummyjson.com/products/1` — a free practice API.
2. Leave the method as **GET** (GET means "please give me this data").
3. Press **Send ▶**.
4. Look at the **Response** panel:
   - **200** means success 🎉 (404 = not found, 500 = server error).
   - You also see how long it took (**ms**) and the response **size in bytes**.
   - The JSON is formatted neatly so you can read it.
5. Scroll to **🛡 Security headers quick check** — ✅ means the API sent that protective header, ❌ means it's missing.
6. Your request is saved under **History**. Click any history item to load it again.

### Try a POST (sending data)

1. Click the sample **"Create post (DummyJSON)"**.
2. Notice the method changed to **POST** and the **JSON body** box has example data.
3. Press **Send**. DummyJSON pretends to create the post and sends it back with an `id`.

### Add a header

Headers are extra labels on your request. Type one per line in the Headers box, for example:

```
Accept: application/json
Authorization: Bearer YOUR_TOKEN_HERE
```

⚠️ Never paste a real password/token on a shared computer. History is stored only in your browser (`localStorage`), but anyone using that browser profile could see it.

---

## ✨ Features

| Feature | What it does |
|---|---|
| Method selector | GET, POST, PUT, PATCH, DELETE |
| URL bar + Send | Sends a real request with the browser `fetch` API |
| Headers editor | One `Name: value` per line |
| JSON body | Validated before sending; `Content-Type: application/json` added automatically |
| Response panel | Status code, time (ms), size (bytes), pretty-printed JSON |
| Security-headers check | Flags missing HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy |
| History | Last 50 requests saved on your device; click to reload |
| Samples | One-tap DummyJSON examples (GET product, GET users, POST post) |
| Import / Export | Save your requests as a collection JSON file and load them later or share them |
| Friendly errors | Plain-language messages for bad URLs, invalid JSON, and failed/CORS-blocked requests |

### What it looks like

One dark, single page: method + URL + Send at the top, headers and JSON body underneath, sample buttons, then the response with status/time/size, the security-headers checklist (✅/❌), and your history list at the bottom. Works on phone and desktop.

Sample response (trimmed):

```json
{
  "id": 1,
  "title": "Essence Mascara Lash Princess",
  "price": 9.99,
  "rating": 2.56
}
```

---

## ❓ FAQ

**Is it free?** Yes — MIT licensed, use it however you like.

**Do I need an account?** No. There is no server and no sign-up; requests go straight from your browser to the API.

**Why did my request fail with a CORS error?** Some APIs don't allow browser requests from other websites. That's the API's choice, not a bug here. Try the DummyJSON samples to confirm the app works, or use a desktop tool for that API.

**Where is my history stored?** Only in your browser's `localStorage` on this device. **Clear history** deletes it. Nothing is uploaded anywhere.

**Can I share my requests?** Yes — **Export collection** downloads a JSON file; a friend can **Import collection** and load the first request. A starter file is in [`docs/sample-collection.json`](docs/sample-collection.json).

**Is the security-headers check a full audit?** No — it's a quick guide. Browsers hide some headers on cross-origin responses, so a ❌ can occasionally mean "not visible to the browser" rather than truly missing.

**What do the status codes mean?** 2xx = success, 3xx = redirect, 4xx = your request has a problem (400 bad data, 401/403 not allowed, 404 not found), 5xx = the server has a problem.

---

## 🗂 Project structure

```
index.html          the page
style.css           styling (dark, mobile-friendly)
app.js              UI wiring (send, history, import/export)
src/core.js         core logic: request builder, headers, history,
                    collections, security-header check (no dependencies)
tests/core.test.js  automated tests for the core logic
docs/               sample collection JSON
```

## 🧪 Run the tests

```bash
node --test tests/core.test.js
```

## 🛣 Roadmap

- [ ] Query-parameter editor
- [ ] Environment variables (e.g. `{{baseUrl}}`)
- [ ] Response headers tab + copy-as-cURL
- [ ] Dark/light toggle
- [ ] Saved collections with folders

## 📄 Licence

MIT — see [LICENSE](LICENSE). Built by [Prajwal Sharma](https://github.com/prajwal-sharma-cyber), Melbourne — IT support / SOC learner portfolio project.
