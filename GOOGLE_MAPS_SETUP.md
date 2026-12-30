# Google Maps setup

Both pages load `maps.js`. The server returns a public browser key from `/api/config`. Do not put a server API token in GOOGLE_MAPS_BROWSER_KEY.

1. In [Google Cloud Console](https://console.cloud.google.com/google/maps-apis/credentials), select your billing-enabled project. Use a new browser key for the deployment. The previous hardcoded key is still in the original Git history.
2. Restrict by websites to the exact service origin, for example `https://YOUR-SERVICE.onrender.com/*`. For local tests allow `http://localhost:5510/*` on a separate development key. Avoid hosting-provider wildcards.
3. Enable and allow only the Maps JavaScript API, Places API (New), Routes API and Geocoding API. Set quotas and billing alerts. Follow [Google's key security guidance](https://developers.google.com/maps/api-security-best-practices).
4. Set GOOGLE_MAPS_BROWSER_KEY in the server environment. For a local check, put the key in the ignored `.env` file. Restart the server. See [README](README.md) for the live check.
5. On the final HTTPS host test an address search, select the result, check a route, drag the pickup pin, confirm the label and compare driver motion with the admin panel. Verify location permission on both phones.

| Feature | Code | Failure behavior |
| --- | --- | --- |
| Tiles and overlays | maps.js, js/app/core.js, js/admin/map.js | App flags the unavailable map. Admin may show an OpenStreetMap reference iframe without live markers. |
| Search and place details | js/app/booking.js | Static saved places and manual selection remain available. |
| Address at coordinates | js/app/home.js, js/admin/map.js | Nearby Places may return a landmark instead of the exact address. Check the pickup pin. |
| Distance and duration | js/app/core.js, js/app/booking.js | Estimates can be shown while the road route is unavailable. |
| Location | js/app/home.js, js/app/driver-home.js | Requires permission and a recent device fix. Keep the app open. |

The localhost test loaded Google tiles, autocomplete, place details, a driving route and a nearby address. Google denied the direct Geocoder request. Check API enablement, key restrictions, billing and provider diagnostics. A nearby landmark is insufficient to confirm a house number. The production domain needs its own test.
