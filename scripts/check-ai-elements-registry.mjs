import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

// ponytail: hardcoded from Vercel AI Elements all.json; update when upstream adds components.
const expected = [
  "agent",
  "artifact",
  "attachments",
  "audio-player",
  "canvas",
  "chain-of-thought",
  "checkpoint",
  "code-block",
  "commit",
  "confirmation",
  "connection",
  "context",
  "controls",
  "conversation",
  "edge",
  "environment-variables",
  "file-tree",
  "image",
  "inline-citation",
  "jsx-preview",
  "message",
  "mic-selector",
  "model-selector",
  "node",
  "open-in-chat",
  "package-info",
  "panel",
  "persona",
  "plan",
  "prompt-input",
  "queue",
  "reasoning",
  "sandbox",
  "schema-display",
  "shimmer",
  "snippet",
  "sources",
  "speech-input",
  "stack-trace",
  "suggestion",
  "task",
  "terminal",
  "test-results",
  "tool",
  "toolbar",
  "transcription",
  "voice-selector",
  "web-preview",
];

const registry = JSON.parse(readFileSync("registry.json", "utf8"));
const items = new Map(registry.items.map((item) => [item.name, item]));
const errors = [];

for (const name of expected) {
  const item = items.get(name);

  if (!item) {
    errors.push(`${name}: missing registry item`);
    continue;
  }

  if (item.type !== "registry:component") {
    errors.push(`${name}: expected registry:component, got ${item.type}`);
  }

  const file = item.files?.[0];
  const expectedPath = `registry/ai-elements/${name}.tsx`;
  const expectedTarget = `src/components/ai-elements/${name}.tsx`;

  if (item.files?.length !== 1) {
    errors.push(`${name}: expected exactly one file`);
  }

  if (file?.path !== expectedPath) {
    errors.push(
      `${name}: expected file path ${expectedPath}, got ${file?.path}`,
    );
  }

  if (file?.target !== expectedTarget) {
    errors.push(
      `${name}: expected file target ${expectedTarget}, got ${file?.target}`,
    );
  }

  if (!existsSync(join(process.cwd(), expectedPath))) {
    errors.push(`${name}: missing ${expectedPath}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`AI Elements registry ok: ${expected.length} components`);
