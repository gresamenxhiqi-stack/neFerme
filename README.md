# NeFerme

Dyqan online për një fermë në Prishtinë, Kosovë, i ndërtuar me HTML, CSS, JavaScript dhe Node.js/Express. Ndërfaqja dhe API-ja komunikojnë me kërkesa HTTP dhe përgjigje JSON; çmimet shfaqen në euro.

## Nisja

Kërkohet Node.js 18 ose më i ri.

```powershell
npm install
$securePassword = Read-Host "Vendos fjalëkalimin e administratorit (të paktën 12 karaktere)" -AsSecureString
$env:ADMIN_PASSWORD = [Net.NetworkCredential]::new("", $securePassword).Password
$env:FARM_NAME = "NeFerme"
$env:FARM_LOCATION = "Prishtinë"
npm start
```

Hape [http://localhost:3000](http://localhost:3000). Për të ndryshuar portën, cakto variablën e mjedisit `PORT`.

Hyr te [http://localhost:3000/admin.html](http://localhost:3000/admin.html) me përdoruesin `admin` dhe fjalëkalimin që vendose në terminal. Nëse serveri po punon tashmë, ndaloje me `Ctrl+C`, cakto variablat dhe nise prapë.

**Para hapjes për klientë:** katalogu fillestar, çmimet dhe sasitë janë shembuj teknikë. Në panel, çaktivizo produktet që ferma nuk i shet, përditëso stoqet dhe regjistro produktet reale me çmimet dhe përshkrimet e sakta. Fotot janë ilustruese. Nuk deklarohet certifikim; mos publiko pretendime për origjinë, përpunim ose cilësi pa i verifikuar dhe pa pasur dokumentet përkatëse. Për produkte ushqimore, plotëso informacionin e kërkuar për përbërësit, alergjenët, përpunimin, ruajtjen dhe datat para shitjes. Kontrollo kërkesat ligjore dhe të sigurisë ushqimore në fuqi në Kosovë para operimit.

## Funksionalitetet

- Profil i një ferme në Prishtinë; emri, lokacioni dhe telefoni publik mund të konfigurohen me `FARM_NAME`, `FARM_LOCATION` dhe `FARM_PHONE`. Vendos vetëm numrin real të fermës ose lëre `FARM_PHONE` bosh që të mos shfaqet.
- Kërkim dhe filtrim i produkteve sipas emrit, kategorisë dhe lokacionit.
- Produkte bulmeti nga lopa, delja dhe dhia; vezë me lëvozhgë të kuqe dhe të bardhë; pula fshati.
- Katalogu përfshin tri ngjyra specash, fasule, brokoli, lulelakër, qepë, patate, hudhra, domatina, kungulleshkë, patëllxhan, lakër, presh, spinaq, sallatë jeshile dhe kungull; së bashku me bulmetin, vezët dhe mjaltin. Artikujt e paverifikuar shfaqen me foto si “Së shpejti”, pa çmim të sajuar dhe pa mundësi porositjeje, derisa ferma t’i plotësojë e verifikojë. Produktet që janë tashmë të verifikuara ruajnë çmimet dhe stoqet e tyre.
- Shportë e ruajtur në `localStorage`, porosi me dërgesë ose tërheqje në fermë, pagesë në dorë ose transfertë bankare dhe shënim opsional.
- Dërgesë në gjithë Kosovën; transporti dhe afati konfirmohen nga ferma, sepse tarifa nuk llogaritet automatikisht.
- Serveri kontrollon disponueshmërinë e produkteve, stokun dhe çmimet; rezervon stokun pas porosisë dhe e kthen atë në stok kur porosia anulohet.
- Vetëm administratori mund të shtojë produkte, verifikojë të dhënat e tyre, ndryshojë çmimet dhe stoqet, çaktivizojë produktet dhe menaxhojë porositë. Për publikim kërkohet çmim së paku 0,01 €, stok pozitiv dhe disponueshmëri aktive; aktivizimi në panel shënon edhe verifikimin kur çmimi dhe stoku janë plotësuar. Ndryshimet e katalogut rifreskohen automatikisht në skedat e hapura; nëse stoku bie nën sasinë në shportën e klientit, shporta përshtatet me stokun e ri. Produktet aktive pa stok shfaqen pa butonin “+” dhe nuk mund të porositen. Çmimet duhen caktuar sipas çmimeve reale të fermës; paneli nuk vendos vlera të hamendësuara.
- Gjatë regjistrimit të produktit ose përditësimit të fotografisë në listën e produkteve, administratori mund të ngarkojë foto JPG, PNG ose WebP deri në 5 MB ose të përdorë kamerën e telefonit. Fotot ruhen në `data/uploads/`.
- Katalogu fillestar është shembull dhe produktet nuk shiten derisa administratori t’i verifikojë. Perimet e reja mund të shfaqen si pamje paraprake pa çmim/stok; porositë refuzohen për artikuj të paverifikuar.
- Fjalëkalimi i administratorit nuk ka vlerë të parazgjedhur dhe nuk ruhet në kod; caktohet me `ADMIN_PASSWORD` para nisjes. Sesioni i panelit mbaron pas 8 orësh ose kur riniset serveri.
- Produktet, verifikimet, stoku dhe porositë ruhen në `data/store.json` dhe mbijetojnë rinisjen e serverit. Skedari përjashtohet nga Git; ruaj kopje rezervë dhe mbroje, sepse përmban të dhënat e klientëve. Për përdorim prodhimi nevojitet databazë me kontroll aksesi dhe kopje rezervë.
- Fotot lokale të produkteve, perimeve, bletëve dhe stallës janë pamje ilustruese nga Unsplash, jo dëshmi e origjinës së produkteve ose kushteve në një fermë të caktuar. Fotot e kafshëve mund të zmadhohen duke i klikuar. Burimi: [Unsplash License](https://unsplash.com/license).
- Tregu përfshin djathë, mjaltë, rrush, qumësht të freskët dhe kos shtëpie me foto ilustruese.
- Totali i porosisë përfshin vetëm produktet. Rajoni, afati dhe kostoja e transportit konfirmohen nga ferma me telefon; pagesat me transfertë bankare koordinohen me klientin, pa procesues pagese të integruar.

## API

- `GET /api/produktet?q=&category=&location=` — liston produktet me filtra opsionalë.
- `GET /api/ferma` — kthen emrin dhe lokacionin e fermës; certifikime nuk publikohen në këtë version.
- `POST /api/admin/produktet` — shton produkt pas autentikimit; pret `name`, `category`, `price`, `unit`, `quantity` dhe `description`.
- `POST /api/porosite` — regjistron porosi; pret klientin, artikujt, `deliveryMethod` (`delivery` ose `pickup`) dhe `paymentMethod` (`cash` ose `bank_transfer`).
- `POST /api/admin/login` — hyrja si përdoruesi `admin`; fjalëkalimi vjen nga `ADMIN_PASSWORD`.
- `/api/admin/produktet` dhe `/api/admin/porosite` — menaxhimi i katalogut, stokut dhe porosive, me token administratori.

Për testet: `npm test`.
