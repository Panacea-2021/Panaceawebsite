import { readFile } from "node:fs/promises";
import path from "node:path";

async function loadEnvFile(filePath: string, override: boolean) {
  let text: string;
  try {
    text = await readFile(filePath, "utf8");
  } catch {
    return;
  }

  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (override || process.env[key] === undefined) process.env[key] = value;
  }
}

async function main() {
  const root = process.cwd();
  await loadEnvFile(path.join(root, ".env"), false);
  await loadEnvFile(path.join(root, ".env.local"), true);

  if (!process.env.GEMINI_API_KEY?.trim()) {
    console.error(
      "ERROR: GEMINI_API_KEY is not set. Add it to .env.local before syncing embeddings."
    );
    process.exit(1);
  }

  const force = process.argv.includes("--force");
  const { syncRagIndex } = await import("../src/lib/chatbot/rag");

  const result = await syncRagIndex({ force });
  console.log(JSON.stringify(result, null, 2));

  if (!result.ok) process.exit(1);
}

main().catch((err) => {
  console.error("RAG sync failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
