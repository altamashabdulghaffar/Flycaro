# FlyCaro review

Version 1.3 adds opt-in Web Push for the connected app. Local browser tests exercise the notification UI and service worker with a simulated subscription. Real provider delivery and locked physical devices require a hosted device test. The Pages practice exercise only supports local notifications while the page is active.

The standard cash ride is the most complete path. Test it with fictional user data and trusted operators before widening access. The original project already included a server and partially split browser code. The existing working tree was kept, including the WebP migration. The local store was inspected for structure and excluded from distribution. Tests used separate stores.

## Important findings

| Area | Change in this build | Remaining work |
| --- | --- | --- |
| Public sync | Signed-out requests originally received a shared customer document. Server sessions now determine the view. Application writes are checked against the current account. SSE carries revision numbers. | Review all marketplace schemas and staff roles before public access. Approved online drivers can see open jobs, including pickup and destination. Add geographic dispatch limits and stricter field validation. |
| Authentication | SMS verification runs through Twilio Verify. An explicit loopback preview runs with separate data. Login, registration and phone changes use the server. Removed an unused Google sign-in path that did not create a phone session. | Verify SMS on real Pakistani networks, monitor fraud and quotas, and provide a staffed account recovery process. |
| Driver and Women Route approval | Automatic phone approval is disabled. Super Admin reviews applications. Client-side image quality checks are preliminary. | No independent identity, licence, insurance or background verification service is connected. Store documents privately with retention and deletion controls before collecting real IDs. |
| Ride lifecycle | Fixed a booking race during live updates. Restricted driver offers and trip state changes. The standard trip PIN stays out of the driver view and is checked on the server. | Stage simultaneous bookings, cancellations, stale sessions and reconnects. Shared seat PINs still follow a separate client-side flow. Scheduled matching depends on an open passenger page. |
| Maps | Removed the embedded browser key from both HTML files. The loader reads the configured key, road duration feeds quotes, nearby available cars use coarse positions and assigned rides receive GPS updates. | Direct reverse geocoding was denied locally. Nearby Places resolved a landmark. Confirm the final origin and a physical phone GPS trip. Map estimates and intercity distances are approximate when a road route is absent. |
| Payments | Cash is the supported booking method. Simulated top-ups, online payment selection, cash-outs and paid plan purchases are blocked. Driver deposit adjustments require the operator. | Fare inputs, trip histories and financial reports still need server reconciliation. There is no payment gateway, payout settlement or audited ledger. Some older panel controls and help text refer to online methods. |
| Safety and sharing | SOS receipt now checks the specific server record. Missing GPS yields an alert without coordinates. Contact sharing opens the SMS composer. A random tracking link requires explicit sharing and ends on completion, cancellation, revocation or 24 hours. | SOS requires an online, staffed operator. Phone and SMS actions require the sender. There is no automatic police, ambulance or contact dispatch. No background GPS or guaranteed push delivery. |
| Persistence | Added bounded save scheduling and serialized remote writes. Startup stops on a failed remote load. Browser account documents are held in memory. | One process, one JSON snapshot and full view refreshes are suitable for small tests only. A crash before a save can lose changes. Move to transactional storage, independent backups and private media storage. Data from older builds may remain in existing browser storage. Use a fresh origin or profile. |
| Release | Added an installable passenger/driver manifest, icons, network state and a cached reconnect page. The service worker excludes API data and admin HTML. | Test installation on target Android and iOS devices. Offline bookings are unavailable. A GitHub upload alone does not run the Node backend. |

## File coverage

Review included a source inventory, script and asset references, syntax checks, targeted reading of business logic, and browser and server tests. It did not include a line-by-line independent security audit of every template or minified dependency.

| Files | Review notes |
| --- | --- |
| app.html, admin.html, js/connect.js, maps.js | Script order, local-file guidance, shared loader, page metadata and policy. |
| css/app.css, css/admin.css, css/network.css, css/flycaro.css | FlyCaro role selection, shared startup state, revised navigation and admin sign-in. Added map and connection warnings. Device-specific layout testing remains. |
| js/app/core.js, ui.js, boot.js, auth.js | Account hydration, storage events, language, role navigation and verification. Use separate profiles for driver and passenger. |
| js/app/home.js, booking.js, trip.js | GPS, pickup search, estimates, offer race, scheduling, sharing and trip status. |
| js/app/driver.js, driver-home.js, policies.js | Approval, online balance, request matching, location, trip PIN, seats and pool rules. Test actual image capture on devices. |
| js/app/account.js, women-van-monthly.js | Cash payment restrictions, safety, contacts, manual review and paid plans. |
| js/app/community.js, services.js, intercity.js | Local-only media remains a limitation. Sample seat routes and imaginary private intercity confirmations were removed. Luxury now uses published listings. A real file picker replaces the simulated licence upload. Run separate acceptance tests for groups, rentals, pool, monthly and intercity. |
| js/admin/core.js, actions.js, pages.js, ui.js, extras.js, map.js | Session refresh, page rendering, manual approval, settings, map fallback, removal of seeded demo admins and vehicles. Staff accounts still receive broad data. Only Super Admin can submit customer-document mutations. Use trusted Super Admin only during this pilot. |
| serve.js, sync.js, lib/shared.js, store.js, auth.js, phone.js, access.js | Server routing, browser storage, patch handling, filters, sessions, persistence, PIN and link checks. Browser UI checks alone are insufficient for fine-grained staff permissions. |
| manifest.webmanifest, pwa.js, sw.js, offline.html, assets/ | Manifest, four FlyCaro PNG icon sizes, city illustration, five WebP vehicles, installation and offline behavior. |
| vendor/qrcode.min.js, LUXURY_IMAGE_PROMPTS.md | Existing QR dependency is used for admin enrollment. Verify provenance and licence before distributing publicly. The image prompts are optional design notes. |
| package.json, dev.js, package-github.js, render.yaml, .github/workflows/ci.yml, .gitignore, .gitattributes, .env.example | Runtime, isolated local preview, deployment secrets, excluded data and checks. Use the clean archive to avoid old Git history. |
| README.md, GOOGLE_MAPS_SETUP.md, GITHUB-SETUP.md, test/unit.test.js, test/smoke.js, test/smoke-flows.js | Updated instructions, live map check, server tests, browser flows and regression coverage. |

## Evidence

- Before the FlyCaro design update, local browser tests covered both signup forms with test OTP, administrator authentication, admin page templates, a synthetic driver document record, manual approval, a test driver location, cash booking, matching, arrival, invalid and valid PINs, completion, link expiry, SOS without GPS, reload, sign-out and offline navigation.
- Before the design update, a separate online localhost test used Google map tiles, Places autocomplete and details, road routing and nearby address fallback. It used Karachi landmarks.
- The FlyCaro release adds English and Urdu template checks, admin sign-in markup, PWA naming and previous database compatibility tests. The original purple role cards and vehicle art are retained. Chrome screenshots were checked at emulated widths from 320 to 1120 pixels in English and Urdu. Verify on physical phones before deployment.
- Automated tests use simulated Twilio and Upstash responses. No live SMS, production database, physical journey, real payment, GitHub push or deployment was performed.
