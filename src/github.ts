export async function fetchUserEvents(username: string) {
  if (!username) {
    console.log("Please provide username.");
    return;
  }

  const url = `https://api.github.com/users/${username}/events`;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "github-activity-cli",
      Accept: "application/vnd.github+json",
    },
  });

  if (res.status === 404) {
    console.log(`User '${username}' not found.`);
    return;
  }

  if (!res.ok) {
    console.log(`Github API error: ${res.status} ${res.statusText}`);
    return;
  }

  return await res.json();
}
