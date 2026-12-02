/** Turn any common YouTube URL into a privacy-enhanced, no-autoplay embed URL. */
export function youtubeEmbedUrl(url: string) {
  try {
    const u = new URL(url);
    let id: string | null = null;
    if (u.hostname === "youtu.be") id = u.pathname.slice(1);
    else if (u.hostname.endsWith("youtube.com") || u.hostname.endsWith("youtube-nocookie.com")) {
      id = u.searchParams.get("v") ?? u.pathname.match(/\/(embed|shorts|live)\/([^/?]+)/)?.[2] ?? null;
    }
    if (!id || !/^[\w-]{6,20}$/.test(id)) return null;
    return { id, embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1&modestbranding=1` };
  } catch {
    return null;
  }
}
