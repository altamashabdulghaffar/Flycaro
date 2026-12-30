# Smart Safe Ride ko GitHub se chalana

## Pehle apne computer par

1. Node.js 22.13 ya us se naya install karein. Project folder mein PowerShell se `npm.cmd run dev` chalayein. App ko seedha file se kholne ke bajaye [localhost](http://localhost:5510/app.html) par kholein.
2. Passenger ke liye normal window, driver ke liye Incognito ya doosra browser kholein. Ek browser profile mein ek phone account active hota hai. Alag test numbers use karein. Preview mein code screen par aata hai. Koi SMS nahi jata.
3. [Admin](http://localhost:5510/admin.html) par `admin@preview.local` aur pehli dafa `data/preview/local-admin.txt` ka password use karein. Preview ka data alag hai. Apne credentials, asli CNIC, licence, card aur ghar ka address test mein use na karein.
4. Driver submit karein, admin mein documents review karke approve karein. Driver ke liye admin mein cash deposit record karein ya testing ke liye Settings mein minimum balance zero karein. Default minimum Rs 200 hai.
5. Location permission allow karein. Driver online karein, passenger se compatible vehicle book karein, offer accept karein, driver mein arrival aur passenger ka PIN confirm karein. Cash ride finish karke bookings aur admin mein result dekhein.
6. Server band karne ke liye Ctrl+C. Preview ka initial password badalne par file purana password hi dikhayegi.

## Upload

- `Smart-Safe-Ride-GitHub.zip` ko **Extract All** karein. [New repository](https://github.com/new) mein naya private repo banayein. Extracted folder ke **andar** ki files upload karein. Root mein `render.yaml`, `package.json`, `serve.js`, `app.html`, `admin.html` aur baqi folders hone chahiye. GitHub web upload mein hidden files miss ho sakti hain. Neeche wala Git tareeqa unhein bhi bhejta hai.
- Original project ki Git history mein purani browser key hai. Clean ZIP se naya repo banane par woh history upload nahi hogi. Google Cloud par pehle nayi restricted key test karein aur phir purani retire karein.
- PowerShell mein extracted folder khol kar apni repo ka URL lagayein. Yeh commands sirf nayi empty repository ke liye hain.

```powershell
git init -b main
git add .
git status --short
git commit -m "Prepare Smart Safe Ride pilot"
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

`data/`, `.env`, API tokens aur local admin password ko kabhi upload na karein. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) static files serve karta hai. Is project ke login, database aur live rides ke liye saath Node server chalna zaroori hai.

## GitHub se Render

1. [Render](https://dashboard.render.com/) mein **New → Blueprint** se repo connect karein. [Blueprint reference](https://render.com/docs/blueprint-spec) ke mutabiq root mein `render.yaml` rakhein.
2. `ADMIN_EMAIL` aur kam az kam 12 characters ka unique `ADMIN_PASSWORD` set karein. Yeh pehle Super Admin ko banate hain. Baad mein password panel se change hota hai.
3. [Google Maps setup](GOOGLE_MAPS_SETUP.md) ke mutabiq `GOOGLE_MAPS_BROWSER_KEY` lagayein. Render URL milne ke baad woh exact HTTPS origin Google Cloud par allow karein.
4. [Twilio Verify](https://www.twilio.com/docs/verify/api/verification) ki SMS service banayein, code length 6 rakhein, Pakistan ke liye delivery aur billing check karein. `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` aur `TWILIO_VERIFY_SERVICE_SID` hosting secrets mein set karein. Code [Verification Check](https://www.twilio.com/docs/verify/api/verification-check) se validate hota hai. Real SMS ke baghair hosted phone signup nahi chalega.
5. Dedicated Upstash Redis database ke REST URL aur token set karein. Ek hi server instance rakhein. Is pilot mein ek compressed snapshot save hota hai. Database backup aur restore staging par test karein. Production ke liye transactional database aur private document storage ki zaroorat hai.
6. Deploy ke baad `/healthz`, `/app.html?role=passenger`, `/app.html?role=driver` aur `/admin.html` ko HTTPS par check karein. Do physical phones par SMS, GPS, route aur ride test karein. Admin ke liye apna browser use karein. Pehle controlled pilot karein.

## Phone par install

Android Chrome mein app link kholein aur **Install Smart Safe Ride** ya browser menu se **Install app** use karein. iPhone Safari mein **Share → Add to Home Screen** use karein. Passenger aur Driver ek PWA ka hissa hain. Admin alag web panel hai. [PWA installation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) ke liye HTTPS use karein.

Disconnect hone par pending changes ke liye app khuli rakhein. Offline booking ya emergency dispatch ki guarantee nahi hai. SOS ka server receipt police, ambulance ya family ko message bhejne ki tasdeeq nahi hai. Call aur SMS buttons se phone ki app khulti hai.
