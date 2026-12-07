/**
 * Extracts a YouTube video ID from standard watch, Shorts, youtu.be, or embed URLs.
 * Returns null for non-YouTube URLs (such as direct MP4/WebM files).
 */
export function getYouTubeVideoId(rawUrl?: string | null): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').replace(/^m\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{6,20}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const segments = parsed.pathname.split('/').filter(Boolean);

      if (segments[0] === 'shorts' || segments[0] === 'embed' || segments[0] === 'live') {
        const id = segments[1];
        return id && /^[a-zA-Z0-9_-]{6,20}$/.test(id) ? id : null;
      }

      if (segments[0] === 'watch') {
        const id = parsed.searchParams.get('v');
        return id && /^[a-zA-Z0-9_-]{6,20}$/.test(id) ? id : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Returns an embeddable YouTube iframe URL for autoplay looped playback, or null if not YouTube.
 */
export function getYouTubeEmbedUrl(rawUrl?: string | null): string | null {
  const id = getYouTubeVideoId(rawUrl);
  if (!id) return null;
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: id,
    playsinline: '1',
    rel: '0',
    modestbranding: '1',
  });
  return `https://www.youtube.com/embed/${id}?${params.toString()}`;
}

