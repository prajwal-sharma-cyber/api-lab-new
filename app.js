const $ = (id) => document.getElementById(id);
const KEY = "api-lab-new-history";
let history = JSON.parse(localStorage.getItem(KEY) || "[]");

function renderHistory() {
  $("history").innerHTML = history.length ? "" : "<li>No requests yet.</li>";
  history.forEach((h) => {
    const li = document.createElement("li");
    li.textContent = `${h.method} ${h.url} — ${h.status}`;
    li.onclick = () => { $("method").value = h.method; $("url").value = h.url; $("headers").value = h.headersText || ""; $("body").value = h.bodyText || ""; };
    $("history").appendChild(li);
  });
}
PrajiCore.SAMPLES.forEach((s) => {
  const b = document.createElement("button"); b.className = "sample"; b.textContent = s.name;
  b.onclick = () => { $("method").value = s.method; $("url").value = s.url; $("headers").value = s.headersText; $("body").value = s.bodyText; };
  $("samples").appendChild(b);
});

$("send").onclick = async () => {
  let req;
  try {
    req = PrajiCore.buildRequest({ method: $("method").value, url: $("url").value, headersText: $("headers").value, bodyText: $("body").value });
  } catch (e) { $("response").textContent = "⚠ " + e.message; return; }
  $("response").textContent = "Sending…";
  const t0 = performance.now();
  try {
    const res = await fetch(req.url, { method: req.method, headers: req.headers, body: req.body });
    const text = await res.text();
    const ms = Math.round(performance.now() - t0);
    $("meta").textContent = `— ${res.status} ${res.statusText} · ${ms} ms · ${PrajiCore.byteSize(text)} bytes`;
    $("response").textContent = PrajiCore.prettyJson(text) || "(empty response)";
    const hdrs = {}; res.headers.forEach((v, k) => (hdrs[k] = v));
    $("secCheck").innerHTML = PrajiCore.checkSecurityHeaders(hdrs)
      .map((c) => `<div class="${c.present ? "ok" : "bad"}">${c.present ? "✅" : "❌"} ${c.header}${c.present ? "" : " — missing"}</div>`).join("")
      + "<p><small>Note: browsers hide some headers cross-origin, so treat this as a quick guide, not a full audit.</small></p>";
    history = PrajiCore.addHistory(history, { ...req, headersText: $("headers").value, bodyText: $("body").value, status: res.status });
  } catch (e) {
    $("meta").textContent = "";
    $("response").textContent = "❌ Request failed: " + e.message + "\n\nCommon causes: the API is down, no internet, or CORS (the API does not allow browser requests from this page). Try a sample request to check.";
    history = PrajiCore.addHistory(history, { ...req, headersText: $("headers").value, bodyText: $("body").value, status: "failed" });
  }
  localStorage.setItem(KEY, JSON.stringify(history)); renderHistory();
};

$("exportBtn").onclick = () => {
  const current = { name: "Current request", method: $("method").value, url: $("url").value, headersText: $("headers").value, bodyText: $("body").value };
  const blob = new Blob([PrajiCore.exportCollection("My collection", [current, ...history])], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "api-lab-new-collection.json"; a.click();
};
$("importFile").onchange = async (e) => {
  try {
    const col = PrajiCore.importCollection(await e.target.files[0].text());
    const r = col.requests[0];
    $("method").value = r.method; $("url").value = r.url; $("headers").value = r.headersText || ""; $("body").value = r.bodyText || "";
    alert(`Imported "${col.name}" (${col.requests.length} requests). First one loaded.`);
  } catch (err) { alert("Import failed: " + err.message); }
};
$("clearHistory").onclick = () => { history = []; localStorage.removeItem(KEY); renderHistory(); };
renderHistory();
