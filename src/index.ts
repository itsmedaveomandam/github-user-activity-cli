#!/usr/bin/env -S node

import { fetchUserEvents } from "./github.ts";
import { formatActivity } from "./formatter.ts";

const nameArg = process.argv.pop() ?? "";

if (!nameArg.includes("--name")) {
  console.log("Usage: github-user-activity --name=NAME");
  process.exit(1);
}

const username = nameArg.replace("--name=", "");

if (!username) {
  console.log("Usage: github-user-activity --name=NAME");
  process.exit(1);
}

try {
  const events = await fetchUserEvents(username);
  const lines = formatActivity(events);

  if (lines.length === 0) {
    console.log("No recent activity found.");
    process.exit(1);
  }

  for (const line of lines) {
    console.log(`- ${line}`);
  }
} catch (err) {
  console.log("Error:", err.message);
}
