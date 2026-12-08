# DNS för recipemusikproduktion.se

Gäller var domänen pekar och vad som inte får röras. Läs den innan du ändrar
något i Websupports panel eller i Netlifys domäninställningar.

## Det viktigaste först: flytta inte namnservrarna

Kontot ligger hos **Websupport** (admin.websupport.se), namnservrarna heter
`ns1.loopiagroup.com` och `ns2.loopiagroup.com` — samma koncern. DNS ska
stanna där.

Netlify har en egen DNS-zon för domänen, med namnservrarna
`dns1–4.p03.nsone.net`. Den ser ut som den enkla vägen och är en fälla.
Zonen innehåller två poster. Domänen bär Jockes mail:

```
MX     10 mail.recipemusikproduktion.se
       20 mail2.recipemusikproduktion.se
TXT    v=spf1 mx ip4:195.74.38.0/24 include:_spf.m101.websupport.se -all
A      mail, autoconfig, autodiscover, webmail, _dmarc  → 109.235.x (Loopia)
```

Pekas namnservrarna om till Netlify försvinner allt det, och
info@recipemusikproduktion.se slutar fungera. **Byt bara webbposterna.**

## Webbposterna

Två poster styr var sajten ligger. TTL 300 vid byte, så ett misstag går att
ångra på fem minuter i stället för ett dygn.

| Namn | Typ | Squarespace | Netlify |
|---|---|---|---|
| `recipemusikproduktion.se` | A | `198.185.159.144` | `75.2.60.5` |
| `www` | CNAME | `ext-cust.squarespace.com` | `recipe-music.netlify.app` |

`75.2.60.5` är Netlifys lastbalanserare (`apex-loadbalancer.netlify.com`).
Websupport stöder inte ALIAS på apex, så det blir en A-post.

Rör inte MX, TXT/SPF eller mail-värdnamnen.

**Ändra apex först, www sedan.** Tar man www först pekar www på Netlify
medan apex fortfarande ligger på Squarespace: Squarespace skickar apex till
www, Netlify skickar www till apex, och besökaren fastnar i en loop.

Det finns en tredje post från Squarespace:

| Namn | Typ | Värde |
|---|---|---|
| `hcnzd3zrb6dxhna3f7c6` | CNAME | `verify.squarespace.com` |

Den är Squarespaces domänverifiering och påverkar inte Netlify. Den får ligga
kvar så länge abonnemanget där inte är uppsagt — den behövs för att kunna gå
tillbaka. Den syns inte med `dig`, eftersom namnet inte går att gissa.

## Så gjordes det

Bytet 2026-12-07 gjordes i Websupports panel, en post i taget via
**DNS → Översikt → Uppdatera**. Zonen publicerades till namnservrarna inom
30 sekunder.

Samma byte gjordes 2026-09-09 och rullades tillbaka 2026-09-18. Värdena ovan
är verifierade mot **DNS → Ändringshistorik**, som sparar varje ändring med
både den nya posten och hela zonen som den såg ut innan. Den loggen är facit
om något är oklart — den går också att återställa från, men gör det bara om
du vet exakt vilken tidpunkt du vill tillbaka till.

## På Netlify-sidan

- Projektet heter `recipe-music`, default-domän `recipe-music.netlify.app`.
- Primär domän är apex, och `www` ska ligga som **domain alias** — annars
  svarar inte www även när CNAME:t pekar rätt. Rollbacken 2026 tömde
  `domain_aliases`; den lades tillbaka 2026-12-07.
- `force_ssl` är på. Certet utfärdas av Netlify (Let's Encrypt) och täcker både
  apex och www.

**Tvinga en förnyelse efter varje DNS-byte.** Netlify förnyar automatiskt cirka
30 dagar före utgång, men bara om valideringen lyckas — och ett misslyckat
försök blir liggande utan att något försöker igen. Pekade domänen någon
annanstans när förnyelsen kördes står felet kvar i `renewal_error_message`
tills någon rör det, och certet löper ut.

Det hände 2026-12-08: försöket 2026-11-09 föll med *"doesn't appear to be
served by Netlify"* medan domänen låg kvar på Squarespace, certet gick ut
15:11 UTC, och sajten föll tillbaka på Netlifys `*.netlify.app`-cert — som
inte matchar domännamnet, så webbläsare varnade för att sajten var falsk.

```sh
curl -X POST -H "Authorization: Bearer $TOKEN" \
  https://api.netlify.com/api/v1/sites/$SITE_ID/ssl/renew
```

`POST /ssl` är något annat — det är för egna cert och svarar 422. Kontrollera
efteråt att `renewal_error_message` är `null` och att `expires_at` flyttats
fram; det tar under en minut.

Observera att riktningen är omvänd mot Squarespace: där gick apex till www,
här går www till apex.

## Kontrollera efteråt

```sh
dig +short A recipemusikproduktion.se          # 75.2.60.5
dig +short CNAME www.recipemusikproduktion.se  # recipe-music.netlify.app
dig +short MX recipemusikproduktion.se         # oförändrad
curl -sI https://recipemusikproduktion.se/ | head -1
```

Mailen är det som gör ont om det blir fel, så kontrollera MX även när bara
webbposterna ändrats.

## Tillbaka till Squarespace

Sätt de två posterna till värdena i Squarespace-kolumnen igen.
Abonnemanget hos Squarespace är inte uppsagt, så sajten ligger kvar där.
