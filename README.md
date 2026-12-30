# FlyCaro

**FlyCaro-Final.zip** is the full v1.3.0 upload. See [phone notification setup and tests](TESTING.md#5-phone-notifications).

[Testing guide in Roman Urdu](TESTING.md) · [Browser practice](https://altamashabdulghaffar.github.io/Flycaro/) · [Create a private Codespace for backend tests](https://codespaces.new/altamashabdulghaffar/Flycaro)

GitHub Pages uses fictional accounts in one browser. Run `npm run practice` to reproduce that exercise locally on port 5511. Run `npm ci --ignore-scripts` and then `npm run dev` for the Node API, test OTP and separate admin login on port 5510.

FlyCaro is a single-server pilot for testing cash ride bookings. The passenger and driver screens share one installable web app. Staff use the separate admin panel.

- [GitHub, Render aur mobile setup in Roman Urdu](GITHUB-SETUP.md)
- [File review, test evidence and launch risks](REVIEW.md)
- [Google Maps configuration](GOOGLE_MAPS_SETUP.md)

| Open after starting the server | Use |
| --- | --- |
| [Passenger](http://localhost:5510/app.html?role=passenger) | Sign up, request a ride, accept an offer and share a trip |
| [Driver](http://localhost:5510/app.html?role=driver) | Submit details, wait for approval, go online, offer a ride and enter the rider’s PIN |
| [Admin](http://localhost:5510/admin.html) | Review drivers, record cash deposits, monitor rides and handle SOS |

## Updating an existing deployment

Back up the data directory first. FlyCaro reads existing passenger and admin documents and keeps their revision counters. If using an existing Redis database, set `UPSTASH_STORE_KEY` to the original key before starting the updated server. New deployments use `flycaro-store`. Close old tabs, reopen the app and sign in again. Previously issued trip codes remain valid.

## Isolated local preview

Use Node.js 22.13 or newer. Install the locked Web Push dependency with `npm ci --ignore-scripts` before starting the Node server. The static practice exercise runs without packages.

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run dev
```

Use separate browser profiles for passenger and driver. The preview binds to 127.0.0.1, displays a local code and disables remote storage and real SMS. It creates a separate database in `data/preview` and an initial password in `data/preview/local-admin.txt` for `admin@preview.local`. Do not share this server via a tunnel. Use fictional identities and test documents. A browser Maps key can be loaded from `.env`.

## Hosted pilot

Deploy a clean copy from GitHub through the included Render Blueprint. Use one server instance with HTTPS and dedicated storage. Set the variables in `.env.example` through the hosting dashboard. The Blueprint sets HOST and reads PORT from Render. Never publish a server credential in the repository. Use `npm start` for normal operation. It loads an optional local `.env`, preserves existing admin accounts and uses `data/store.json` unless DATA_DIR is set. If Upstash is configured the server loads its snapshot before listening. An unreachable configured store blocks startup.

A live SMS provider is required outside local preview. Do not collect real identity documents or rely on this pilot for emergency response. Use only trusted Super Admin operators while staff access controls and financial reconciliation are being completed.

## Verification

```powershell
npm.cmd test
npm.cmd run smoke
```

The smoke test launches Chrome or Edge with a fresh temporary profile and isolated store. It uses fictional details, a document fixture and test coordinates. Set CHROME if the browser is installed elsewhere. CI runs both commands. An optional live Maps check uses your configured key and public Karachi landmarks. It can incur provider charges. Stop the local server on 5510 first.

```powershell
$env:CHECK_MAPS='1'
node --env-file=.env test/smoke.js
Remove-Item Env:CHECK_MAPS
```

## Create a clean upload archive

On Windows, move any previous upload ZIP elsewhere, then run `npm.cmd run package:github`. The script uses bsdtar and checks the file list. Upload the extracted files, including the hidden workflow and ignore files. Review newly added assets before packaging.
