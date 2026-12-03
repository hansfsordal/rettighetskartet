# Rettighetskartet

Et kart over rettigheter, søknader og hvem du skal snakke med, når du selv eller barnet ditt har en funksjonsnedsettelse. Kartet har tre innganger (forelder, ung, voksen), seks livsfaser og en oversikt over alle ordninger fra A til Å. Det inneholder møtemanus, et eget oversiktskart, en klageveileder, en ordliste og kunnskapsgrunnlaget kartet bygger på.

**Status:** Prototype. Teknisk klar til publisering. Før lansering trengs en eier, fagkontroll og brukertesting. Se [docs/lansering.md](docs/lansering.md).

## Kom i gang

Siden er én statisk nettside uten server, database eller innlogging. Den kan legges på hvilken som helst webserver.

Kjør lokalt:

```
cd src
python3 -m http.server 8000
```

Åpne deretter http://localhost:8000 i nettleseren.

Siden kan også åpnes direkte ved å dobbeltklikke på `src/index.html`. Da virker alt unntatt installasjon på telefon og bruk uten nett.

## Publisere

Siden publiseres automatisk til GitHub Pages fra `src`-mappen hver gang `main` oppdateres: https://hansfsordal.github.io/rettighetskartet/

Last opp **innholdet i `src`-mappen** til en webserver med HTTPS. Eksempler er kommunens webserver, GitHub Pages og Netlify. Ingen bygging trengs.

- Siden henter ingenting fra andre nettsteder. Skriftene ligger i `src/fonts`.
- Når siden ligger på HTTPS, kan brukerne legge den på hjemskjermen. Etter første besøk virker den også uten nett.
- Endre `VERSJON` i `src/sw.js` hver gang innholdet oppdateres. Ellers kan brukere se en gammel versjon.

## Mappestruktur

| Mappe eller fil | Innhold |
|---|---|
| `src/index.html` | Hele nettsiden: innhold, utseende og logikk i én fil |
| `src/fonts/` | Skriftene Atkinson Hyperlegible og Familjen Grotesk, med lisens (SIL Open Font License 1.1) |
| `src/icons/` | Ikoner for hjemskjerm og nettleserfane |
| `src/personvern.html` | Personvernerklæringen |
| `src/manifest.webmanifest` | Gjør siden installerbar på telefon |
| `src/sw.js` | Lagrer siden på enheten, så den virker uten nett |
| `tests/` | Automatiske tester for universell utforming og funksjon |
| `docs/` | Kvalitetssikring, lanseringsliste, kilder, veiledning for innholdsredigering og skjermbilder |
| `prototype/` | Versjonen som er publisert som artifact i Claude, til sammenligning |

## Endre innhold

Alt innhold i livsfasene, alle ordninger A–Å, møtemanusene og ordlisten ligger som data nederst i `src/index.html`. Se [docs/innhold.md](docs/innhold.md) for hvordan du endrer det uten å røre resten av koden.

## Teste

Krever Node.js 18 eller nyere.

```
cd tests
npm install
npx playwright install chromium
npm test
```

Testene sjekker:
- universell utforming mot WCAG 2.1 AA på mobil og PC, i lys og mørk modus, i alle faner
- at siden ikke ruller sidelengs
- at alle faser og møter vises riktig for alle tre innganger
- at søk, piltaster, Mitt kart og sletting virker
- at klagefristene hentes fra ett sted, og at gamle avhukinger overføres
- at siden ikke sender forespørsler til andre nettsteder

- at fanen «Alle ordninger A–Å» viser alle ordninger, at filtrene virker og at alle koblinger og kilder finnes

Siste kjøring 3. desember 2026: ingen brudd og alle 26 funksjonstester bestått.

## Personvern

Siden samler ikke inn noe. Det brukeren skriver i Mitt kart og sjekklistene, lagres bare i nettleseren på brukerens egen enhet (localStorage). Det finnes ingen informasjonskapsler, ingen besøksstatistikk og ingen kall til andre nettsteder. Personvernerklæringen ligger i `src/personvern.html`. E-postadresse må fylles inn før lansering.

## Ansvar

Innholdet er en oversikt, ikke juridisk rådgivning. Regler, satser og frister endres. Regler er sist kontrollert 16. oktober 2026 og oppdatert 3. desember 2026.
