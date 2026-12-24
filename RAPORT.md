## Eroarea 1

- Pași de reproducere și date folosite: Am deschis aplicația la ruta `/` și am apăsat pe linkul „Ghid” din meniul de navigare; am verificat de asemenea accesarea fișei unui serviciu (`/servicii/domiciliu`) și a unei rute inexistente (`/test`).
- Rezultat observat: La apăsarea pe „Ghid”, browserul a navigat la `/ajutor`, care nu corespunde niciunei rute definite, afișând pagina „Pagină inexistentă” și linkul „Înapoi la servicii”.
- Rezultat așteptat: Apăsarea linkului „Ghid” trebuie să deschidă ruta `/ghid` și să afișeze componenta `Guide` („Ghid de utilizare”).
- Fișier, componentă și cauză: `src/App.jsx`, componenta `App` — elementul `NavLink` pentru „Ghid” avea atributul `to="/ajutor"`, deși ruta definită în `Routes` este `/ghid`.
- Modificare efectuată: Am actualizat atributul `to` al elementului `NavLink` pentru „Ghid” din `/ajutor` în `/ghid` în `src/App.jsx`.
- Retestare și rezultat: După modificare, linkul „Servicii” deschide `/`, linkul „Ghid” deschide `/ghid` și afișează „Ghid de utilizare” (cu revenire la `/` prin „Vezi serviciile”), cardurile deschid `/servicii/:id` (ex. `/servicii/domiciliu`), iar o rută inexistentă precum `/test` afișează „Pagină inexistentă” cu link de întoarcere la `/`.

## Eroarea 2

- Pași de reproducere și date folosite: Pe pagina principală (`/`), am introdus textul cu majuscule „PERMIS” în câmpul de căutare și am selectat categoria „Transport” (obținând 1 rezultat: „Preschimbarea permisului”), apoi am apăsat butonul „Resetează”. Am repetat testul selectând doar categoria „Acte” (2 rezultate) și apăsând „Resetează”.
- Rezultat observat: Câmpul de căutare s-a golit, însă lista derulantă de categorii a rămas setată pe categoria selectată anterior („Transport”, respectiv „Acte”), iar lista a rămas filtrată la 2 servicii în loc de toate cele 6.
- Rezultat așteptat: Apăsarea butonului „Resetează” trebuie să golească atât textul de căutare, cât și filtrul de categorie, revenind la „Toate categoriile” și afișând toate cele 6 servicii (`Rezultate (6)`).
- Fișier, componentă și cauză: `src/Catalog.jsx`, componenta `Catalog` — funcția `reset()` apela doar `setQuery('')`, fără să reseteze starea `category`.
- Modificare efectuată: Am adăugat apelul `setCategory('')` în funcția `reset()` din `src/Catalog.jsx`.
- Retestare și rezultat: După modificare, căutarea ignoră majusculele (ex. „PERMIS”) și se combină corect cu filtrul de categorie, contorul `Rezultate (n)` corespunde numărului de carduri afișate (inclusiv `Rezultate (0)` cu mesajul „Niciun serviciu găsit. Încearcă alți termeni.”), iar apăsarea butonului „Resetează” readuce complet catalogul la „Toate categoriile” și la toate cele 6 servicii.

## Eroarea 3

- Pași de reproducere și date folosite: Am comparat cardurile din catalog cu fișele de detalii pentru serviciile cu taxă 0 — „Confirmarea domiciliului” (`/servicii/domiciliu`), „Adeverință de studii” (`/servicii/studii`) și „Bursă de merit” (`/servicii/bursa`) — precum și pentru serviciile cu taxă nenulă — „Preschimbarea permisului” (`180 lei`), „Duplicat certificat de naștere” (`60 lei`) și „Abonament de parcare” (`120 lei`), verificând titlul, taxa, termenul și lista actelor față de datele din `src/services.js`.
- Rezultat observat: Pentru serviciile cu `fee: 0`, în catalog era afișat „Gratuit”, dar în pagina de detalii apărea „Taxă • Nespecificată”.
- Rezultat așteptat: Titlul și taxa trebuie să coincidă între catalog și fișa serviciului, afișând „Gratuit” pentru taxa zero, iar termenul și lista de acte necesare trebuie să corespundă exact datelor din `src/services.js`.
- Fișier, componentă și cauză: `src/Details.jsx`, componenta `Details` — expresia condițională pentru afișarea taxei (`service.fee ? service.fee + ' lei' : 'Nespecificată'`) trata valoarea `0` ca falsy și afișa textul `'Nespecificată'` în loc de `'Gratuit'`.
- Modificare efectuată: Am înlocuit expresia din `src/Details.jsx` cu `service.fee === 0 ? 'Gratuit' : service.fee + ' lei'`, identică cu cea din `src/ServiceCard.jsx`.
- Retestare și rezultat: Am reverificat toate cele 6 servicii: titlurile, taxele („Gratuit” pentru `domiciliu`, `studii`, `bursa` și „180 lei”, „60 lei”, „120 lei” pentru celelalte), termenele în zile lucrătoare și listele de acte necesare coincid integral între catalog, fișa serviciului și `src/services.js`.

## Servicii favorite
- Componente create sau modificate
- Unde se păstrează starea și cum se actualizează
- Teste efectuate și rezultate
