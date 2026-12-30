# FlyCaro ko GitHub par upload aur internet par live kaise karein

**Pehle testing karein.** [Practice aur do phones ki guide](TESTING.md) dekhein. GitHub Pages par sirf isi browser mein test ride chalegi. Public live service ke liye neeche backend deployment diya hai.

**Abhi PC par dekhna hai?** [FlyCaro kholein](http://localhost:5510/app.html). Agar link na khule to neeche local preview ke steps follow karein.

**Phone par kahin se bhi dekhna hai?** Steps 1 se 4 tak karein. GitHub par files save hongi. Render par FlyCaro ka Node.js server chalega aur HTTPS link milega. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) static hosting hai. Is app ko login, driver approval, OTP aur rides ke liye running server chahiye.

## 1. GitHub par clean project daalein

1. **FlyCaro-Final.zip** par right-click karke **Extract All** karein. Naya khaali folder use karein. Agar aap GitHub par yeh guide pehle hi upload kar chuke hain to neeche wali file list milayein aur step 2 par jaayein.
2. GitHub mein sign in karke [New repository](https://github.com/new) kholein. Naam **FlyCaro** aur visibility **Private** rakhein. Pehli upload ke liye README, license aur .gitignore add karne ke options khaali chhorein. **Create repository** dabayein.
3. Khaali repo mein **uploading an existing file** chunein. Agar file list dikh rahi hai to **Add file → Upload files**. Extracted folder khol kar uske **andar** ki files aur folders select karke browser mein drag karein. ZIP aur parent folder upload karne se Render ko root mein config nahi milegi. [GitHub upload guide](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
4. Upload list mein private data check karein. Sirf khaali example settings wali `.env.example` theek hai. `.env`, `data/`, `.work/`, old ZIP, passwords aur API secrets kabhi submit na karein. **Commit changes** dabayein.
5. Repo ke **Code** tab par seedha `app.html`, `admin.html`, `package.json`, `render.yaml`, `serve.js`, `sw.js`, `manifest.webmanifest` aur folders `assets/`, `css/`, `js/`, `lib/`, `test/`, `vendor/` dikhne chahiye. `.github/workflows/ci.yml` bhi check karein. Browser hidden files chhor de to Git ka tareeqa neeche hai.

**Purane project ka Git history push na karein.** Us mein purani Maps browser key thi. Nayi restricted key test karke purani retire karein. Clean ZIP mein history aur local database shamil nahi hain.

## 2. Hosting ke liye 8 settings tayyar karein

In values ko sirf Render ke environment fields mein paste karein. Inhein mujhe bhejne ki zaroorat nahi. FlyCaro Render par startup mein in chaar groups ko check karta hai. Missing credentials ke saath server start nahi hoga.

| Render field | Kahan se milega |
| --- | --- |
| `ADMIN_EMAIL` | Apna admin email rakhein. |
| `ADMIN_PASSWORD` | Naya unique password, kam az kam 12 characters. |
| `GOOGLE_MAPS_BROWSER_KEY` | [Google Cloud](https://console.cloud.google.com/google/maps-apis/credentials) par FlyCaro ki restricted browser key. |
| `TWILIO_ACCOUNT_SID` | [Twilio Console](https://console.twilio.com/) mein Account SID, aam tor par AC se shuru hota hai. |
| `TWILIO_AUTH_TOKEN` | Isi account ka private Auth Token. |
| `TWILIO_VERIFY_SERVICE_SID` | Verify mein FlyCaro service banayein. Uska VA se shuru hone wala SID. |
| `UPSTASH_REDIS_REST_URL` | [Upstash](https://console.upstash.com/) mein dedicated Redis database banayein. REST ka HTTPS URL copy karein. |
| `UPSTASH_REDIS_REST_TOKEN` | Usi database ka read/write REST token use karein. |

- **Maps.** [Maps setup](GOOGLE_MAPS_SETUP.md) ke mutabiq billing, Maps JavaScript API, Places API (New), Routes API aur Geocoding API configure karein. Browser key par website aur API restrictions lagayein. Service URL milne tak sirf apni test website allow rakhein. [Key restrictions](https://developers.google.com/maps/api-security-best-practices)
- **OTP.** [Twilio Verify](https://www.twilio.com/docs/verify/api/service) mein SMS aur 6-digit verification use karein. Pakistani mobile numbers ke liye account permissions aur delivery apne test phone par check karein. Local test OTP hosting par band hai. Verify, SMS aur Maps ka kharcha aa sakta hai.
- **Data.** [Upstash REST setup](https://upstash.com/docs/redis/features/restapi) use karein. FlyCaro ek compressed snapshot store karta hai. Sirf ek server instance rakhein. Existing database ki key alag ho to pehli deployment se pehle `UPSTASH_STORE_KEY` set karein. Default `flycaro-store` hai. Backup aur restore ko alag test database par check karein.
- Admin email aur password pehli dafa Super Admin banate hain. Baad mein password admin panel se badlein. Local preview ke accounts aur passwords alag hain.

## 3. Render par live karein

1. [Render Dashboard](https://dashboard.render.com/) par sign in karein. **New → Blueprint** kholein. GitHub account connect karein aur FlyCaro private repo ka access dein.
2. FlyCaro repo ke saamne **Connect** karein. Branch `main` ya woh branch select karein jahan files hain. Blueprint path `render.yaml` hai. Blueprint ka naam FlyCaro rakh sakte hain. [Render Blueprint guide](https://render.com/docs/infrastructure-as-code)
3. Step 2 ke values bharein. [render.yaml](render.yaml) mein Node 22, build `npm ci --ignore-scripts && npm run check`, start `npm start` aur health path `/healthz` pehle se set hain. Root directory khaali rahegi. Service list aur plan review karke **Deploy Blueprint** karein.
4. Dashboard mein web service kholein. **Events** aur **Logs** dekhein. Jab **Live** ho to service ka exact HTTPS URL copy karein. Naam mein extra letters ho sakte hain. [Render web services](https://render.com/docs/web-services)
5. Google Cloud mein isi address ke aakhir mein `/*` laga kar website restriction mein allow karein. Misal ke taur par `https://YOUR-SERVICE.onrender.com/*` mein apna actual host lagayein. Doosri websites ke liye wildcard allow na karein.

[Render Free](https://render.com/docs/free) par 15 minute inactivity ke baad service so sakti hai. Agli request der se khul sakti hai. Local files restart par kho sakti hain. Is setup ko pehle controlled pilot ke liye use karein. Public ride service ke liye always-on hosting, reliable database, private document storage aur [review mein diye gaye launch checks](REVIEW.md) zaroori hain.

## 4. Live link check karein

Dashboard se copy kiye hue HTTPS address ke aakhir mein neeche ka path lagayein. Agar URL ke end par slash hai to dobara slash na lagayein.

| Kya dekhna hai | Path | Kya hona chahiye |
| --- | --- | --- |
| Server | `/healthz` | `{"ok":true}` milega. Maps aur SMS ko alag check karein. |
| App | `/app.html` | FlyCaro animation ke baad passenger aur driver selection. |
| Passenger | `/app.html?role=passenger` | Passenger signup ya login. |
| Driver | `/app.html?role=driver` | Driver signup ya login. |
| Admin | `/admin.html` | Apne hosted admin email aur password se login karein. |

Pehle do alag phones mein do test numbers se OTP karein. Location permission allow karein. Passenger pickup aur drop-off search karke route check karein. Driver ki application approve karke balance requirement check karein. Driver online karein. Passenger se cash ride request karein, offer accept karein aur driver ke paas trip PIN confirm karein. Ride ke baad admin mein status dekhein. Sirf authorised test data use karein.

## 5. Agar koi masla ho

| Masla | Kya check karein |
| --- | --- |
| GitHub par code dikh raha hai | App ka link Render service se milega. |
| Render ko Blueprint nahi mila | Repo ki sahi branch mein root par `render.yaml` dekhein. ZIP ya ek extra parent folder hata kar project files root mein daalein. |
| Deploy failed | Render Logs ki pehli error dekhein. **Environment** mein missing field theek karke dobara deploy karein. Logs share karte waqt secrets hata dein. |
| Loader par ruk raha hai | Usi host par `/healthz` kholein. Server ready hone par **Try again** dabayein. |
| Map blank hai | Final HTTPS domain restriction, APIs, billing aur phone ki location permission check karein. |
| OTP nahi aata | Twilio Verify service, account credentials aur Pakistan SMS permissions check karein. |
| Driver ki jagah passenger khul raha hai | Doosra phone ya alag browser profile use karein. Ek browser session mein ek phone account hota hai. |

## Baad mein update kaise karein

Isi repository aur branch mein changed files ko unke sahi paths par commit karein. GitHub ke **Actions** tab mein tests aur Render ke **Events** mein naya deploy check karein. Agar auto-deploy band hai to service se [Manual Deploy → Deploy latest commit](https://render.com/docs/deploys#manual-deploys) use karein. Har update ke liye naya Blueprint banane ya database badalne ki zaroorat nahi.

## Phone par install

Android Chrome mein app link kholein aur **Install FlyCaro** ya browser menu se **Install app** use karein. iPhone Safari mein **Share → Add to Home Screen** use karein. Passenger aur Driver ek PWA ka hissa hain. Admin alag web panel hai. [PWA installation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) ke liye HTTPS use karein.

Disconnect hone par pending changes ke liye app khuli rakhein. Offline booking ya emergency dispatch ki guarantee nahi hai. SOS ka server receipt police, ambulance ya family ko message bhejne ki tasdeeq nahi hai. Call aur SMS buttons se phone ki app khulti hai.

## Local preview apne PC par

1. Node.js 22.13 ya us se naya install karein. Project folder mein PowerShell se pehle `npm.cmd ci --ignore-scripts` aur phir `npm.cmd run dev` chalayein. App ko seedha file se kholne ke bajaye [localhost](http://localhost:5510/app.html) par kholein.
2. Passenger ke liye normal window, driver ke liye Incognito ya doosra browser kholein. Ek browser profile mein ek phone account active hota hai. Alag test numbers use karein. Preview mein code screen par aata hai. Koi SMS nahi jata.
3. [Admin](http://localhost:5510/admin.html) par `admin@preview.local` aur pehli dafa `data/preview/local-admin.txt` ka password use karein. Preview ka data alag hai. Apne credentials, asli CNIC, licence, card aur ghar ka address test mein use na karein.
4. Driver submit karein, admin mein documents review karke approve karein. Driver ke liye admin mein cash deposit record karein ya testing ke liye Settings mein minimum balance zero karein. Default minimum Rs 200 hai.
5. Location permission allow karein. Driver online karein, passenger se compatible vehicle book karein, offer accept karein, driver mein arrival aur passenger ka PIN confirm karein. Cash ride finish karke bookings aur admin mein result dekhein.
6. Server band karne ke liye Ctrl+C. Preview ka initial password badalne par file purana password hi dikhayegi.

## Git se pehli upload ka doosra tareeqa

Sirf nayi khaali GitHub repository ke liye hai. Git install hone ke baad nayi extracted folder mein PowerShell kholein. USERNAME ki jagah apna GitHub username lagayein. Pehle git status mein private files check karein. Agar repo mein pehle hi upload kar chuke hain to yeh commands dobara na chalayein.

```powershell
git init -b main
git add .
git status --short
git commit -m "Prepare FlyCaro pilot"
git remote add origin https://github.com/USERNAME/FlyCaro.git
git push -u origin main
```

