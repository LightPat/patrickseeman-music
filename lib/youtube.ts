export interface Video {
  id: string;
  title: string;
  url: string;
  published: string;
  thumbnail?: string;
  isShort: boolean;
}

const CHANNEL_ID = 'UCGQu4x8mOyDcHVfivtUO_tQ';
const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

export async function getLatestVideos(limit = 8): Promise<Video[]> {
  try {
    const res = await fetch(RSS_URL, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Failed to fetch YouTube RSS');
    const text = await res.text();

    const entries = text.match(/<entry>([\s\S]*?)<\/entry>/g) || [];
    const videos: Video[] = [];

    for (const entry of entries.slice(0, limit + 10)) {
      const idMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
      const titleMatch = entry.match(/<title>([^<]+)<\/title>/);
      const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);
      const thumbMatch = entry.match(/<media:thumbnail[^>]+url="([^"]+)"[^>]*(?:width="(\d+)")?[^>]*(?:height="(\d+)")?/);
      const linkMatch = entry.match(/<link rel="alternate" href="([^"]+)"/);

      if (!idMatch || !titleMatch || !publishedMatch) continue;

      const id = idMatch[1];
      const title = titleMatch[1];
      const published = publishedMatch[1];
      const thumbnail = thumbMatch ? thumbMatch[1] : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
      const url = linkMatch ? linkMatch[1] : `https://www.youtube.com/watch?v=${id}`;

      // Detect Shorts: prefer thumbnail aspect ratio (height > width), fallback to title heuristics
      let isShort = false;
      if (thumbMatch && thumbMatch[2] && thumbMatch[3]) {
        const w = parseInt(thumbMatch[2], 10);
        const h = parseInt(thumbMatch[3], 10);
        isShort = h > w;
      } else {
        isShort = /short/i.test(title) || title.length < 35;
      }

      videos.push({
        id,
        title,
        url,
        published,
        thumbnail,
        isShort,
      });

      if (videos.length >= limit) break;
    }

    return videos;
  } catch (error) {
    console.error('Error fetching YouTube videos:', error);
    return [];
  }
}
