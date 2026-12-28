// API Lab New — core logic (original code, no dependencies).
// Works in the browser (window.PrajiCore) and in Node (module.exports) for tests.
(function (global) {
  "use strict";
  const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"];
  const SECURITY_HEADERS = [
    "strict-transport-security", "content-security-policy", "x-content-type-options",
    "x-frame-options", "referrer-policy", "permissions-policy",
  ];

  function parseHeaders(text) {
    const headers = {};
    (text || "").split(/\n/).forEach((line) => {
      const i = line.indexOf(":");
      if (i > 0) {
        const k = line.slice(0, i).trim(), v = line.slice(i + 1).trim();
        if (k) headers[k] = v;
      }
    });
    return headers;
  }

  function buildRequest({ method, url, headersText, bodyText }) {
    method = (method || "GET").toUpperCase();
    if (!METHODS.includes(method)) throw new Error("Unsupported method: " + method);
    url = (url || "").trim();
    if (!/^https?:\/\//i.test(url)) throw new Error("URL must start with http:// or https://");
    const headers = parseHeaders(headersText);
    let body;
    if (!["GET", "DELETE"].includes(method) && (bodyText || "").trim()) {
      try { JSON.parse(bodyText); } catch (e) { throw new Error("Body is not valid JSON: " + e.message); }
      body = bodyText;
      if (!Object.keys(headers).some((k) => k.toLowerCase() === "content-type"))
        headers["Content-Type"] = "application/json";
    }
    return { method, url, headers, body };
  }

  function prettyJson(text) {
    try { return JSON.stringify(JSON.parse(text), null, 2); } catch { return text; }
  }
  function byteSize(text) { return new TextEncoder().encode(text || "").length; }

  function addHistory(history, entry, cap = 50) {
    return [entry, ...(history || [])].slice(0, cap);
  }

  function exportCollection(name, requests) {
    return JSON.stringify({ app: "api-lab-new", version: 1, name: name || "My collection", requests }, null, 2);
  }
  function importCollection(text) {
    const data = JSON.parse(text);
    if (!data || !Array.isArray(data.requests)) throw new Error("Not an API Lab New collection (missing requests array)");
    data.requests.forEach((r, i) => {
      if (!r.url || !METHODS.includes((r.method || "GET").toUpperCase()))
        throw new Error("Request " + (i + 1) + " is missing a valid method/url");
    });
    return data;
  }

  function checkSecurityHeaders(headerObj) {
    const lower = {};
    Object.entries(headerObj || {}).forEach(([k, v]) => (lower[k.toLowerCase()] = v));
    return SECURITY_HEADERS.map((h) => ({ header: h, present: h in lower, value: lower[h] || null }));
  }

  const SAMPLES = [
    { name: "Get one product (DummyJSON)", method: "GET", url: "https://dummyjson.com/products/1", headersText: "", bodyText: "" },
    { name: "List users (DummyJSON)", method: "GET", url: "https://dummyjson.com/users?limit=3", headersText: "", bodyText: "" },
    { name: "Create post (DummyJSON)", method: "POST", url: "https://dummyjson.com/posts/add", headersText: "", bodyText: '{\n  "title": "Hello from API Lab New",\n  "userId": 1\n}' },
  ];

  const api = { METHODS, SECURITY_HEADERS, SAMPLES, parseHeaders, buildRequest, prettyJson, byteSize, addHistory, exportCollection, importCollection, checkSecurityHeaders };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.PrajiCore = api;
})(typeof window !== "undefined" ? window : globalThis);
