
import OpenAI from "openai";
import * as dotenv from "dotenv";
import * as path from "path";
import * as fs from "fs";

// Load .env from cwd or repo root only (no personal machine paths).
for (const envPath of [path.resolve(process.cwd(), ".env"), path.resolve(process.cwd(), "..", "..", ".env")]) {
  if (fs.existsSync(envPath) && !dotenv.config({ path: envPath }).error && process.env.META_API_KEY) break;
}

if (!process.env.META_API_KEY) {
  console.error("\n=== DEBUG ===");
  console.error("Tried paths:", possibleEnvPaths);
  console.error("Current dir:", process.cwd());
  console.error("ENV META_API_KEY:", process.env.META_API_KEY ? "SET (hidden)" : "MISSING");
  console.error("Files in cwd:", fs.readdirSync(process.cwd()).slice(0,20));
  console.error("=== END DEBUG ===\n");
  throw new Error("META_API_KEY missing in .env - get it from dev.meta.ai Dashboard. Make sure .env is in repo root and contains META_API_KEY=...");
}

export const meta = new OpenAI({
  apiKey: process.env.META_API_KEY!,
  baseURL: process.env.META_ENDPOINT || "https://api.meta.ai/v1",
});

export const MODELS = {
  spark: process.env.MUSE_SPARK_MODEL || "muse-spark-1.3",
  wonder: process.env.MUSE_WONDER_MODEL || "muse-wonder-1.0",
  code: process.env.MUSE_CODE_MODEL || "muse-spark-1.3" // no muse-code model on the API,
};
