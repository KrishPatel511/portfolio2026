/* The visitor's rough location, for the map on the About page.
   Vercel adds the visitor's approximate position to every request (city level, from the IP address), so the page
   can ask this same-origin endpoint instead of a third-party lookup site. Nothing is stored or sent anywhere else. */
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  const latitude = Number(req.headers['x-vercel-ip-latitude']);
  const longitude = Number(req.headers['x-vercel-ip-longitude']);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return res.status(200).json({ ok: false });
  }
  return res.status(200).json({ ok: true, latitude, longitude });
}
