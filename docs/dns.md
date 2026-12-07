# DNS för recipemusikproduktion.se

Gäller var domänen pekar och vad som inte får röras. Läs den innan du ändrar
något i Loopias panel eller i Netlifys domäninställningar.

## Det viktigaste först: flytta inte namnservrarna

DNS ligger hos **Loopia** (`ns1.loopiagroup.com`, `ns2.loopiagroup.com`) och
ska stanna där.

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
Loopia stöder inte ALIAS på apex, så det blir en A-post.

Rör inte MX, TXT/SPF eller mail-värdnamnen.

## På Netlify-sidan

- Projektet heter `recipe-music`, default-domän `recipe-music.netlify.app`.
- Primär domän är apex, och `www` ska ligga som **domain alias** — annars
  svarar inte www även när CNAME:t pekar rätt. Rollbacken 2026 tömde
  `domain_aliases`; den lades tillbaka 2026-12-07.
- `force_ssl` är på. Certet utfärdas av Netlify och täcker både apex och www.
  Det förnyas automatiskt när domänen pekar hit.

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
