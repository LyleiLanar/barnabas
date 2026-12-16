import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCookies } from "../src/js/core/prefs.js";

test("parseCookies decodes values and skips malformed ones", () => {
  assert.deepEqual(
    parseCookies("barnabas_kovasz_nev=Kenyérke%20II; barnabas_ebren=1; rossz=%E0%A4%A; ures"),
    { barnabas_kovasz_nev: "Kenyérke II", barnabas_ebren: "1" },
  );
});
