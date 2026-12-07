/**
 * Pulls the latest public Instagram posts for one account and saves them locally,
 * so the site never hotlinks Instagram's expiring image URLs.
 *
 *   node scripts/fetch-instagram.mjs <username> [count]
 *
 * Writes images to public/instagram/ and post data to src/lib/instagram.json.
 * Instagram does not offer this as a supported API: it can rate-limit or change
 * the response at any time. On failure the existing JSON is left untouched, so the
 * site keeps showing the last good set of photos.
 */
import { mkdir, writeFile, readdir, unlink } from "node:fs/promises";
import path from "node:path";

const [username, countArg] = process.argv.slice(2);
if (!username) {
  console.error("Usage: node scripts/fetch-instagram.mjs <username> [count]");
  process.exit(1);
}
const count = Number(countArg) || 6;

const root = path.resolve(import.meta.dirname, "..");
const imgDir = path.join(root, "public", "instagram");
const jsonPath = path.join(root, "src", "lib", "instagram.json");

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
  "X-IG-App-ID": "936619743392459", // Instagram's public web app id
  Accept: "*/*",
};

const res = await fetch(`https://i.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(username)}`, { headers });
if (!res.ok) {
  console.error(`Instagram responded ${res.status}. Keeping the existing photos.`);
  process.exit(1);
}
const data = await res.json();
const edges = data?.data?.user?.edge_owner_to_timeline_media?.edges ?? [];
if (!edges.length) {
  console.error("No posts found (account private, renamed or response changed). Keeping the existing photos.");
  process.exit(1);
}

await mkdir(imgDir, { recursive: true });
for (const f of await readdir(imgDir)) if (f.endsWith(".jpg")) await unlink(path.join(imgDir, f));

const posts = [];
for (const { node } of edges.slice(0, count)) {
  const img = await fetch(node.thumbnail_src || node.display_url, { headers: { "User-Agent": headers["User-Agent"] } });
  if (!img.ok) continue;
  const file = `${node.shortcode}.jpg`;
  await writeFile(path.join(imgDir, file), Buffer.from(await img.arrayBuffer()));
  const caption = node.edge_media_to_caption?.edges?.[0]?.node?.text ?? "";
  posts.push({
    src: `/instagram/${file}`,
    href: `https://www.instagram.com/p/${node.shortcode}/`,
    alt: node.accessibility_caption || caption.slice(0, 120) || `Instagram post by ${username}`,
  });
}

await writeFile(jsonPath, JSON.stringify({ username, fetchedAt: new Date().toISOString(), posts }, null, 2) + "\n");
console.log(`Saved ${posts.length} posts from @${username}.`);
