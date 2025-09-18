# BSO Tid & Kostnad – Roller (GitHub-struktur)

En ren, statisk SPA i vanilla JS för demo av roller, tidsrapport, attest, platsledning, dashboard och admin.

## Struktur
```
bso-roles-app/
  index.html
  styles/
    styles.css
  src/
    app.js
    state.js
    access.js
    views/
      time.js
      attest.js
      site.js
      dash.js
      admin.js
```

## Köra lokalt
Använd en enkel http-server (pga ES-moduler):
```bash
# Python
python3 -m http.server 8080

# eller Node
npx http-server -p 8080
```
Öppna http://localhost:8080/

## GitHub Pages
1. Skapa ett publikt repo och lägg in filerna ovan i roten.
2. Push:
```bash
git init
git add .
git commit -m "Init BSO roles demo"
git branch -M main
git remote add origin https://github.com/<org>/<repo>.git
git push -u origin main
```
3. Aktivera **Settings → Pages → Build and deployment: Deploy from branch**, välj `main` och rot (`/root`).
4. Din sida blir `https://<org>.github.io/<repo>/`.

## Notering
All data sparas i `localStorage` (nyckel `bso_roles_repo_v1`). “Rensa demo-data” finns under **Admin**.
