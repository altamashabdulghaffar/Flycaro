# FlyCaro ko test kaise karein

## 1. GitHub Pages ya apne PC par ek ride

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) static files chalata hai. Is project mein Pages par teen test tabs ek browser ki storage share karte hain. Private window, doosre browser aur doosre phone ka data alag rahega. Kisi asli shakhs ka number, document ya payment detail mat daalein.

- **GitHub update** ke liye FlyCaro-Final.zip extract karein. [Upload files](https://github.com/altamashabdulghaffar/Flycaro/upload/main) mein extracted folder ke andar ki files aur folders ek saath drag karein. Paths check karein. Misal ke taur par `index.html` root mein aur `practice.js` ke liye `js/practice.js` hona chahiye. Commit changes karein. Private files, .env, data aur ZIP upload na karein.
- **Pages deploy** ke baad [app link](https://altamashabdulghaffar.github.io/Flycaro/app.html) dobara kholein. Purani tabs band karein. Agar purana loader aaye to Ctrl + Shift + R dabayein. GitHub ke Actions mein Pages deployment check karein.
- **PC** par Node 22.13+ ke saath project folder mein `npm run practice` chala kar [practice](http://127.0.0.1:5511/practice/) kholein. PowerShell script policy roke to Windows mein `npm.cmd run practice` chalayein.

1. Driver kholein aur **Go online** dabayein. Main tab mein wapas jaayein.
2. Passenger kholein aur **Test ride** dabayein. Gulshan se Clifton ki cash request banegi.
3. Driver tab par offer bhejein. Passenger tab par accept karein.
4. Driver tab par arrival confirm karein. Passenger screen ka chaar digit PIN driver mein daalein. Trip start aur phir complete karein. Static location ki wajah se early finish confirmation aa sakti hai.
5. Admin tab mein **Rides** aur **Payments** check karein. Test balance aur commission sirf isi browser mein hain.
6. Doosri ride cancel karke driver aur admin ka status dekhein. Dobara shuru karne ke liye launcher par **Reset test rides** use karein.

Is exercise mein test driver pehle se approved hai. Login, SMS, live GPS, bank transfer, emergency dispatch aur doosre devices ke saath sync ke liye Pages use na karein. Browser storage clear karne par records mit jaate hain.

## 2. Do phones par Node backend ke saath private test

1. Updated repo se [GitHub Codespace banayein](https://codespaces.new/altamashabdulghaffar/Flycaro). Machine aur [included quota](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) check karein. Extra usage ka bill aa sakta hai.
2. Terminal mein `node -v` se 22.13 ya naya version check karein. Zaroorat par `nvm install 22` phir `nvm use 22` chalayein. Project root mein pehle `npm ci --ignore-scripts` aur phir `npm run dev` chalayein aur terminal khula rakhein.
3. Ports tab mein 5510 forward karein. [Port private rakhein](https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace). Is test mein OTP screen par milta hai. Port public karne se koi aur bhi test account khol sakta hai. Sirf apne test devices par apne GitHub account se sign in karein. Kisi ke saath password share na karein.
4. Ports se HTTPS address copy karein. Dono phones mein usi address ke aakhir mein `/healthz` lagane par JSON mein ok true aana chahiye. Codespace band ho to pehle resume karein aur npm run dev dobara chalayein.
5. Passenger phone par `/app.html?role=passenger` aur driver phone par `/app.html?role=driver` kholein. Alag test numbers rakhein. Har role ke liye ek alag phone ya browser profile use karein.
6. PC par isi address ke saath `/admin.html` kholein. Email `admin@preview.local` hai. Pehla password **isi Codespace** ki `data/preview/local-admin.txt` file mein hai. Isko private rakhein.
7. Driver registration aur documents ke liye sirf test fixtures use karein. Agar asli document ki zaroorat lage to private test mein driver approval ke liye automated flow `npm run smoke` use karein. Asli CNIC ya licence test environment mein na daalein. Admin ke Drivers section se review karein, phir test balance minimum se zyada rakhein.
8. Live map ke liye [Maps guide](GOOGLE_MAPS_SETUP.md) dekhein. Codespace ke exact HTTPS origin ko allow karein. Restricted `GOOGLE_MAPS_BROWSER_KEY` development secret mein set karke server restart karein. GPS permission dono devices par check karein. Twilio SMS dev mode mein band hai.
9. Paas ke pickup aur destination se cash booking, driver offer, chat, arrival, PIN aur completion check karein. Wi-Fi off/on karke record aur commission dobara dekhein. Shift ke baad Codespace stop karein. Test data khatam ho to Codespace delete karne se pehle zaroori files save kar lein.

## 3. PC par Node backend

Project folder mein `npm.cmd ci --ignore-scripts` phir `npm.cmd run dev` ke baad [Passenger](http://127.0.0.1:5510/app.html?role=passenger), [Driver](http://localhost:5510/app.html?role=driver) aur [Admin](http://localhost:5510/admin.html) kholein. In links mein passenger aur driver ke alag hostnames se phone cookies alag rehti hain. Admin preview ka pehla password PC ki local file mein hai. Localhost ka address doosre phone par PC tak nahi pohanchta.

## 4. Automated checks

- `npm test` syntax, data merge, sessions, storage aur permission checks chalata hai.
- `npm run smoke` ko Chrome ya Edge chahiye. Yeh temporary test data aur browser profiles mein Pages aur Node rides chalata hai. End par test server band hota hai.
- Real SMS, device GPS, live payouts, emergency dispatch aur public load ka test in checks mein shamil nahi hai. Payments filhaal cash hain. SOS sirf operator ke panel par alert bhejta hai. Test mein kisi emergency service ko call na karein.
- [Hosted backend guide](GITHUB-SETUP.md) aur [remaining launch checks](REVIEW.md) public release se pehle dekhein.

## 5. Phone notifications

1. Phone par HTTPS waali FlyCaro site kholein. Android ke browser mein Install app use karein. [iPhone / iPad](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) par iOS 16.4 ya naya version chahiye. Safari mein Share → Add to Home Screen karein aur phir home screen waale icon se app kholein.
2. Passenger ya Driver mein sign in karke upar bell dabayein. Admin mein My account kholein. **Phone notifications → Enable → Allow** karein. Har device aur account ke liye alag se enable karein.
3. **Test** isi device par ek local notification banata hai. **Test push** connected Node server se browser provider tak test bhejta hai. Provider ka successful jawab phone par delivery ki guarantee nahi hai. Doosre phone se booking bana kar pehle phone ko lock karke alert check karein.
4. **App-open alerts only** ka matlab hai browser tab chalne tak alerts mil sakte hain. GitHub Pages ke practice mode mein server push nahi chalta. Node par **Retry push** aaye to connection, browser settings aur service worker check karein. Purani install mein tamam tabs band karke dobara kholein. Zaroorat par site permission reset karke phir se enable karein.
5. Phone ki notification settings mein FlyCaro ya browser ke alerts aur lock screen display allow karein. Focus, Do Not Disturb aur battery restrictions bhi check karein. Admin, driver aur passenger ke browser sessions expire hone par dobara login karein. **Turn off** se us device ki current session delivery band hoti hai.
6. Pilot mein request, offer, arrival, ride status, chat, driver review, support, admin message aur SOS ke events shamil hain. Push kisi emergency service ko automatically call nahi karta. SOS ke liye active staff aur online admin panel zaroori hain.

### Hosting

Server pehli push registration par VAPID keys generate karke private store mein rakhta hai. Store persistent rakhein. Private store ko GitHub par kabhi upload na karein. Optional `VAPID_SUBJECT` ke liye apni public contact website ya mailto address use kar sakte hain. Browser provider ko outbound HTTPS access chahiye. [Web Push library](https://github.com/web-push-libs/web-push) aur [service worker notifications](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/showNotification) istemal hoti hain.
