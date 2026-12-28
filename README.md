# Sandby Supermarket – hemsida

Statisk hemsida i HTML, CSS och lite JavaScript. Ingen webbshop, varukorg eller betalning.
Fungerar på GitHub Pages.

## Filer
- `index.html` – startsida
- `produkter.html` – produktkategorier och mockprodukter
- `hitta-hit.html` – karta, adress och öppettider
- `kontakt.html` – produkttips via användarens e-postapp
- `style.css` – all design och mobilanpassning
- `script.js` – mobilmeny, produktmockdata och tipsformulär
- `assets/sandby-butik.webp` – uppladdat foto av butiken

## Innan publicering
1. Byt öppettiderna i `hitta-hit.html` och eventuella öppettidstexter i footern.
2. Lägg in butikens riktiga e-postadress i `kontakt.html`, attributet `data-email`.
3. Byt sociala medier-länkarna (`href="#"`) i sidornas footers.
4. Redigera produktlistan högst upp i `script.js`. Varje produkt har kategori, namn, smaknotis, emoji, badge och typ.
5. Byt mock-emoji mot riktiga produktbilder när ni har dem.

## Publicera gratis med GitHub Pages
1. Skapa ett GitHub-repository och ladda upp allt innehåll i den här mappen.
2. Öppna repositoryts **Settings → Pages**.
3. Under **Build and deployment**, välj **Deploy from a branch**.
4. Välj `main` och `/ (root)`, spara.
5. Efter publicering får ni en GitHub Pages-adress. `index.html` är startsidan.

Google Maps-knappen och kartan pekar på Soldatgränd 3, 247 31 Södra Sandby.
