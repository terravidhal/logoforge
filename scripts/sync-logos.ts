/**
 * Copies the generated SVGs from logos-data/logos (the future public repo,
 * mounted as a submodule) into public/logos so the site serves them at
 * /logos/<slug>/<variant>.svg. Runs before `dev` and `build`.
 */
import { cp, rm } from "node:fs/promises";
import path from "node:path";

const from = path.join(process.cwd(), "logos-data", "logos");
const to = path.join(process.cwd(), "public", "logos");

async function main() {
  await rm(to, { recursive: true, force: true });
  await cp(from, to, { recursive: true });
  console.log("✓ logos synced to public/logos");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
