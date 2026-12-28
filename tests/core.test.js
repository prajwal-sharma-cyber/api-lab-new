const test = require("node:test");
const assert = require("node:assert");
const C = require("../src/core.js");

test("buildRequest GET has no body", () => {
  const r = C.buildRequest({ method: "get", url: "https://dummyjson.com/products/1" });
  assert.equal(r.method, "GET"); assert.equal(r.body, undefined);
});
test("buildRequest POST adds JSON content-type", () => {
  const r = C.buildRequest({ method: "POST", url: "https://x.test/a", bodyText: '{"a":1}' });
  assert.equal(r.headers["Content-Type"], "application/json");
});
test("buildRequest rejects bad URL and bad JSON", () => {
  assert.throws(() => C.buildRequest({ method: "GET", url: "dummyjson.com" }), /http/);
  assert.throws(() => C.buildRequest({ method: "POST", url: "https://x.test", bodyText: "{no" }), /JSON/);
});
test("parseHeaders ignores junk lines", () => {
  assert.deepEqual(C.parseHeaders("Accept: application/json\njunk\nX-Test: 1"), { Accept: "application/json", "X-Test": "1" });
});
test("history is capped and newest first", () => {
  let h = []; for (let i = 0; i < 60; i++) h = C.addHistory(h, { n: i });
  assert.equal(h.length, 50); assert.equal(h[0].n, 59);
});
test("collection export/import round-trip", () => {
  const text = C.exportCollection("Demo", C.SAMPLES);
  const col = C.importCollection(text);
  assert.equal(col.name, "Demo"); assert.equal(col.requests.length, 3);
  assert.throws(() => C.importCollection("{}"), /collection/);
});
test("security headers check", () => {
  const out = C.checkSecurityHeaders({ "X-Content-Type-Options": "nosniff" });
  assert.equal(out.find((c) => c.header === "x-content-type-options").present, true);
  assert.equal(out.find((c) => c.header === "content-security-policy").present, false);
});
test("prettyJson formats and passes through non-JSON", () => {
  assert.match(C.prettyJson('{"a":1}'), /\n/);
  assert.equal(C.prettyJson("hello"), "hello");
});
