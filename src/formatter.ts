export function formatActivity(events: any[]): string[] {
  return events.map((event) => {
    const repo = event.repo?.name ?? "unknown";

    switch (event.type) {
      case "PushEvent":
        return `Pushed ${event.payload.commits?.length ?? 0} commits to ${repo}`;

      case "IssuesEvent":
        return `${event.payload.action === "opened" ? "Opened" : "Updated"} an issue in ${repo}`;

      case "WatchEvent":
        return `Starred ${repo}`;

      case "ForkEvent":
        return `Forked ${repo}`;

      case "CreateEvent":
        return `Created ${event.payload.ref_type} in ${repo}`;

      default:
        return `${event.type} in ${repo}`;
    }
  });
}
