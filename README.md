# Kehra Pagar

https://ivarneio.github.io/kehrapagar/

Uus koduleht asendab WordPressi lehe kehrapagar.ee. Testversioon on see repo. Lõplik leht elab Zone'i serveris.

## Ülevaade

Leht on kerge, telefonile esimene, eesti keel on põhikeel. Eesmärgid: tooted, kampaaniad, kringlitellimused.

Tellimus on ainult kohapealne järeletulemine ja kohapealne maksmine.

## Failid

- `index.html` — lehe struktuur
- `stiil.css` — välimus
- `leht.js` — käitumine
- `seaded.json` — telefon, värvid, ringid, täidised, keelatud päevad
- `tekstid.json` — nupud ja sildid (et/ru/en)
- `tooted.json` — toodete andmed
- `pildid/` — rõngad, logo, tootepildid

## Välimus

### Taust
Jahune valge. Paneelid on sama värv, serva ega varju ei ole.

### Päised ja jalus
- Päises on logo (mitte tekst). Logo vajutus viib avalehele.
- Jalus on kogu aeg näha. Seal on ostukorv, «Helista» (telefonis) või number (arvutis), ja «Telli».

### Rõngad
Kolm dekoratiivset rõngast (valge, sinine, oranž) on taustakiht. Ülemised on aktiivse lehe vasakus ülemises nurgas, alumised paremas alumises nurgas. Mõlemad on sama suurusega. Keskpunktid on võrdkülgsel kolmnurgal. Iga ring pöörleb oma kiirusega. Suurus on `seaded.json` `ringid` all.

### Püstised ribad
Kõige alumine kiht, tausta peal. Üleval paremal, all vasakul. Pool on aktiivse osa sees, pool väljas. Telefonis jäävad vaatesse. Äärmine on oranž ja pikim, valge on värviliste vahel keskel kerge helgiga, sinine on sees.

### Avalehe rõngad
Kuus kampaaniapilti rõngastes, taustarõngaste peal. Keskmine on suurem ja taga. Praegu on näidispildid. Hiir toob pildi ette ja paisutab. Tooteriba ülemine serv on piir, pildid ei kata ribasid.

### Tooteribad
Ümarad: sinine ja oranž vaheldumisi. Mobiilis on ribad peaaegu täislaiuses. Desktopis on ribad kitsamad ja vasakul. Üks ots on kaares, teine poolkaar. Avamine lükkab teised alla. Sulgemine on pehme.

### Valged horisontaalsed ribad
Tooteribade vahel. Paksus on kaks korda suurem kui värvilistel. Pikkus on juhuslik, kuid mitte pikem kui värviline ja mitte lühem kui 50% värvilisest. Asuvad värviliste vahel võrdselt. Kerge helgiga taga.

## Käitumine

### Menüüd
Firmast, Kauplus, Kontakt, Telli. Avatud on ainult viimati valitud osa. Valides liigub leht algasendisse ja avab selle osa tootegruppide kohal. Telefonis jäävad kõik avatud menüüd headerist alla. Desktopis on ruumi.

### Tootegrupid
Kringlid, Pagaritooted, Kondiitritooted, Tordid. Avamine lükkab teised alla. Ülemine tooteriba läheb avanedes pikaks kuni lehe aktiivse osani. Liikumine on sujuv.

### Tooted
Toote all on «Lisa tellimusse», kui toode on tellitav. Nupp lisab korvi ja näitab teadet. Vormi ei ava. Kui toode on juba korvis, tuleb teade, et see on juba lisatud.

### Galerii
Toote klikk avab galerii. Rõngad näitavad toote fotosid. Näpp pildil suurendab rõnga fullscreenini ja jääb kuni näpp on pildil. Näpu eemaldades taandub. Piltide salvestamine on keelatud (contextmenu, drag).

### Ostukorv
Elab ainult külastuse ajal. Toode + kaal + kogus, kõik muudetavad. Kaal on 0,5 / 1,0 / 1,5 / 2,0 kg. Hind võetakse vastavalt kaalule. Korv näitab tootepisipilti. Rõngas näitab toodete arvu. Tühi korv on valge, toodetega oranž.

### Tellimisvorm
Avamisel kinnine plokk. Toode, kaal ja kogus on samal real. Telefon ja e-post on kohustuslikud. «Tahan uudiseid» on e-posti juures. Kuupäeva valik jälgib keelatud päevi. Tasun kohapeal või tasun kohe on samal real. Saada tellimus saadab kirja kolmele aadressile.

### Teated
Taust on oranzist siniseks vertikaalselt, must kontuur. Liigub ülevalt alla alustades keskelt, kahe sekundi pärast fade out.

## Andmed

### seaded.json
- `telefon` — kõne link
- `telefon_kuva` — näidatav number
- `aadress` — aadress
- `facebook`, `instagram` — sotsiaalmeedia
- `riba.oranz`, `riba.sinine`, `riba.valge` — värvid
- `riba.lapa` — ribade läbipaistvus (protsent)
- `ringid.valge`, `ringid.sinine`, `ringid.oranz` — rõngaste suurus
- `taidised` — fantaasiakringli täidised
- `tellimus_email`, `tellimus_cc`, `tellimus_bcc` — tellimuse kirja aadressid
- `keelatud_paevad` — Google Sheet CSV link

### tooted.json
Tooted gruppide kaupa. Igal tootel:
- `nimi` — toote nimi
- `grupp` — tootegrupp
- `pildid` — failinimede massiiv
- `tellitav` — kas on «Lisa tellimusse»
- `uhik` — tk või kg
- `hind` — kuvatav hind
- `hinnad` — kg toodetel kaalupõhised hinnad

### tekstid.json
Võtmed et/ru/en. Kui tõlget pole, näitab eesti teksti.

## Google ja reliis

Töökoht on Google Drive. Kolmas pool muudab tabelit ja pildikausta. Külastaja loeb Zone'i koopiat.

- Pildi ID on kuus numbrit: grupp (1) + toode (4) + pildi järjekord (1). Näide 100042.
- Toote kood Excelis on viis numbrit. Inimese failinimi jääb järele.
- Uus tooterida on vaikimisi mitteaktiivne. Ainult inimene aktiveerib.
- Aktiveerimine nõuab nime ja kirjeldust.
- Pakett tehakse ainult aktiivsetest toodetest, millel on nimi ja kirjeldus.
- Tõlge on käsitsi. Backup on kohustuslik enne tõlget.
- Leht ei loe Drive'i. Ta loeb lehe kaustas olevat paketti.

## Reeglid

- Ei kodeeri, kui pole selget käsku.
- Kõik ideed peegeldatakse enne.
- Muudatused on tagasikeeratavad.
- Välimus ei asenda kunagi töötavat lehte.
