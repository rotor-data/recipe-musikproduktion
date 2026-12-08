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

- **Domänen pekar på Netlify sedan 2026-12-07.** Apex och www verifierade,
  mailen orörd. Hur det gjordes står i [dns.md](dns.md).
- **Kontrollera certet i början av februari 2027.** Det förnyades 2026-12-08
  och går ut 2027-03-08; Netlify ska förnya automatiskt runt 6 februari. Den
  automatiken har fallit en gång och försökte inte igen, så den är värd en
  kontroll, inte ett förtroende. Kommandot står i [dns.md](dns.md).
- **Squarespace-abonnemanget är inte uppsagt.** Sajten ligger kvar där och
  kostar pengar. Verifieringsposten `hcnzd3zrb6dxhna3f7c6` ligger också kvar
  så länge, så att en återgång är möjlig. Säg upp när ni är nöjda.
