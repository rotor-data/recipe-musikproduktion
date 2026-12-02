# Kvar att göra

## Galleriet (uppdaterad 2026-11-04)

- **"Owe Thörnquist" är felstavad i ett av tre kort.** `/img/IMG_E0680.jpg`
  har `Thörnquist`, de andra två `Thörnqvist`. Jocke eller vi rättar i CMS:et.
- **Tobias Isaksson saknar alt-text.** Enda bilden av 50 utan `alt`, så
  skärmläsare hoppar över den.
- **Bilden på Ante och Philip är inte uppladdad.** Uppladdningen bröts och
  filen kom fram tom; Jocke är ombedd att ladda upp den igen.
- **Personer kvar från gamla sajten:** Avakhan, Kriss Jonsson, Lasse och
  Henke, Tompa och Matilda, Jocke och Steffe, Fender Rhodes MK1, Pianissimo.
  Jocke har inte skickat bilderna.

## Filnamn att städa 2026-10-19

- **`img_0725.jpg` är en oanvänd dubblett** av `frida-2.jpg`, samma bild
  uppladdad två gånger. Ligger kvar i `static/img` utan att användas.

## Works-sidan

- **Spotify-spelaren laddas före cookie-samtycket.** Avgjort 2026-11-04:
  den får ligga kvar som den är. Noterat här för att valet ska vara synligt
  om frågan kommer upp igen, inte för att göras om.
- **`YOUTUBE_PLAYLIST_ID` är inte satt i Netlify.** Spellistan
  `PLRS5cojQPHiE` ligger som standardvärde i `netlify/functions/youtube.js`.
  Sätt variabeln om listan byts ut, så slipper vi en kodändring.

## Loggbannern

- **`sharp` används av `plugins/logo-contrast` utan att stå i `package.json`.**
  Den finns redan installerad som beroende till `gatsby-plugin-sharp`, så
  bygget fungerar, men en framtida uppgradering kan ta bort den under oss.
  En rad att lägga till när vi ändå rör beroendena.

## Önskemål från Jocke 2026-11-15

- **En logga som jpeg eller liknande till Gaffa-bladet.** Jockes ord. Inte
  en sajtändring — en fil att skicka honom. Ska göras, bara inte nu.
- **En projektruta under Contact: namn, projekt/önskemål, tidsperiod.**
  Jockes skiss. Daniel vill lösa det på något annat sätt än ett formulär i
  sajten, så vad det blir är inte avgjort. Fråga innan något byggs.

## Netlify-flytten

- Domänen är tillbaka på Squarespace sedan rollbacken. Netlify-certet gäller
  till 2026-12-08 15:11 UTC och täcker både apex och www.
- **DNS ligger hos Loopia** (`ns1/ns2.loopiagroup.com`) och ska stanna där.
  Netlify har en egen DNS-zon för domänen (`dns1–4.p03.nsone.net`) men den
  får inte användas: domänen bär Jockes mail — MX till `mail`/`mail2`, SPF,
  `autoconfig`, `autodiscover`, `webmail`, `_dmarc`, allt mot Loopias IP:n.
  Flyttas namnservrarna till Netlify slutar info@recipemusikproduktion.se
  fungera. Byt bara webbposterna.
- **De två poster som ska ändras hos Loopia**, TTL 300:
  - `recipemusikproduktion.se` A: `198.185.159.144` → `75.2.60.5`
  - `www` CNAME: `ext-cust.squarespace.com` → `recipe-music.netlify.app`
  Rör inte MX, TXT/SPF eller mail-värdnamnen. (Anteckningen sa tidigare tre
  poster; uppslagning 2026-12-02 visar två webbposter.)
- **`www` saknas som domain alias på Netlify-projektet.** Måste läggas till,
  annars svarar inte www även när CNAME:t pekar rätt.
- Squarespace-abonnemanget är inte uppsagt.
