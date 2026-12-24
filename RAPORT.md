## Eroarea 1

- Pași de reproducere și date folosite: Am deschis aplicația la ruta `/` și am apăsat pe linkul „Ghid” din meniul de navigare; am verificat de asemenea accesarea fișei unui serviciu (`/servicii/domiciliu`) și a unei rute inexistente (`/test`).
- Rezultat observat: La apăsarea pe „Ghid”, browserul a navigat la `/ajutor`, care nu corespunde niciunei rute definite, afișând pagina „Pagină inexistentă” și linkul „Înapoi la servicii”.
- Rezultat așteptat: Apăsarea linkului „Ghid” trebuie să deschidă ruta `/ghid` și să afișeze componenta `Guide` („Ghid de utilizare”).
- Fișier, componentă și cauză: `src/App.jsx`, componenta `App` — elementul `NavLink` pentru „Ghid” avea atributul `to="/ajutor"`, deși ruta definită în `Routes` este `/ghid`.
- Modificare efectuată: Am actualizat atributul `to` al elementului `NavLink` pentru „Ghid” din `/ajutor` în `/ghid` în `src/App.jsx`.
- Retestare și rezultat: După modificare, linkul „Servicii” deschide `/`, linkul „Ghid” deschide `/ghid` și afișează „Ghid de utilizare” (cu revenire la `/` prin „Vezi serviciile”), cardurile deschid `/servicii/:id` (ex. `/servicii/domiciliu`), iar o rută inexistentă precum `/test` afișează „Pagină inexistentă” cu link de întoarcere la `/`.

## Eroarea 2

- Pași de reproducere și date folosite
- Rezultat observat
- Rezultat așteptat
- Fișier, componentă și cauză
- Modificare efectuată
- Retestare și rezultat

## Eroarea 3

- Pași de reproducere și date folosite
- Rezultat observat
- Rezultat așteptat
- Fișier, componentă și cauză
- Modificare efectuată
- Retestare și rezultat

## Servicii favorite
- Componente create sau modificate
- Unde se păstrează starea și cum se actualizează
- Teste efectuate și rezultate
