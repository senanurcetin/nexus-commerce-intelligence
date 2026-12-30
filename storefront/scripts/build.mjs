import { cp, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { validateMeasurementId } from "../core.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
// NEXUS_GA4_MEASUREMENT_ID is the name used before the brand rename. It is read
// until the Vercel project has the new variable, so analytics never drops out.
const supplied = (process.env.NEXUSENA_GA4_MEASUREMENT_ID || process.env.NEXUS_GA4_MEASUREMENT_ID || "").trim();
if (supplied && !validateMeasurementId(supplied)) {
  throw new Error("Invalid NEXUSENA_GA4_MEASUREMENT_ID. Expected public GA4 G-XXXXXXXX Measurement ID.");
}
await mkdir(dist, { recursive: true });
for (const file of ["index.html", "styles.css", "app.mjs", "core.mjs", "tracking.mjs", "favicon.svg"]) {
  await cp(resolve(root, file), resolve(dist, file));
}
// Brand remains faithful to the owner's original Google Drive PNG.
// Keep a byte-identical copy inside storefront/ for Vercel rootDirectory isolation.
await cp(resolve(root, "nexusena-logo.png"),
         resolve(dist, "nexusena-logo.png"));
await writeFile(
  resolve(dist, "config.js"),
  "/* Public measurement configuration (never store tokens or secrets here). */\n" +
  "window.NEXUSENA_LAB_CONFIG = Object.freeze({ ga4MeasurementId: " + JSON.stringify(supplied) + " });\n",
  "utf8",
);
console.log("Built NEXUSENA Commerce Lab: " + dist + "; GA4 " + (supplied ? "configured; consent required" : "not configured"));
