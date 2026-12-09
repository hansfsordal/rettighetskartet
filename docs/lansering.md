# Lanseringsliste

Siden er teknisk klar, men bør ikke lanseres før eier, fagkontroll og brukertest er på plass.

## Må være på plass før lansering

- [ ] **Eier.** Bierverv er avklart. Bestem hvem som står bak siden, svarer på henvendelser og oppdaterer innholdet. Kravene til universell utforming gjelder alle virksomheter, også foreninger, og det er øverste leder som har ansvaret.
- [ ] **Fagkontroll.** En jurist eller rettighetsrådgiver bør gå gjennom klagefrister og klageinstans for hver vedtakstype. En fagperson bør lese språket i inngangen for unge.
- [ ] **Brukertest.** Fem til åtte personer fra hver gruppe: foreldre, unge og voksne. Fjern merket «Prototype» først når dette er gjort.
- [x] **Personvernerklæring.** Ligger i `src/personvern.html`, lenket fra bunnen og fra Mitt kart.
- [x] **E-postadresse i personvernerklæringen:** rettighetskartet@gmail.com (lagt inn 9. desember 2026). Den står også nederst på forsiden.
- [x] **Publisert uten webhotell** på GitHub Pages: hansfsordal.github.io/rettighetskartet (3. desember 2026). Koble på rettighetskartet.no før siden deles bredt.
- [ ] **Fagkontroll av de ferdige ordningene** i «Alle ordninger A–Å» (57 per 9. desember 2026), særlig paragrafene som er merket i kvalitetssikring.md.
- [ ] **Juridisk gjennomlesing av personvernerklæringen**, særlig om lagring på brukerens enhet.
- [ ] **Kontaktinformasjon.** Hvor brukere kan melde feil i innholdet.
- [ ] **Domene og HTTPS.** Ingen eksisterende tjeneste med navnet Rettighetskartet ble funnet i et søk 3. desember 2026. Sjekk om domenet er ledig hos Norid.
- [ ] **Tilgjengelighetserklæring.** Påkrevd for offentlige virksomheter (uustatus.no).

## Allerede løst

- [x] Bierverv er avklart med arbeidsgiver
- [x] Helsenorge-alder rettet (12 år), klagefrist for helse- og omsorgstjenester rettet (fire uker), tekst om hva kartet dekker lagt inn (3. desember 2026)
- [x] Klagefrister samlet ett sted, avhukinger lagret etter fast nøkkel, lagrede data versjonert, anførselstegn håndtert (3. desember 2026)
- [x] Universell utforming: ingen brudd på WCAG 2.1 AA i automatisk test
- [x] Skriftene ligger på egen server. Ingen data sendes til Google eller andre.
- [x] Installerbar på telefon, og virker uten nett etter første besøk
- [x] Mitt kart lagrer bare lokalt, og har knapp for å slette alt
- [x] Mobilvisning: livsløpet vises som loddrett liste, og alle faner synes

## Drift etter lansering

- Fast gjennomgang to ganger i året: rett etter at statsbudsjettet er vedtatt i desember, og før skolestart i august.
- Endre `VERSJON` i `src/sw.js` ved hver oppdatering.
- Bruker dere besøksstatistikk, må den være uten informasjonskapsler, ellers kreves samtykke.

## Anbefalt rekkefølge: nettside før app

Start som nettside som kan legges på hjemskjermen. Det er billigst og raskest å oppdatere. En egen app i App Store og Google Play krever utviklerkontoer og godkjenning ved hver endring. Apple kan avvise apper som bare er en innpakket nettside.

## Dette mangler

- Siden er bare på bokmål. Nynorsk, samisk og andre språk er ikke vurdert. Forskningen tyder på at familier med minoritetsbakgrunn møter de største hindringene.
- Søket finner ordninger i livsfasene og i «Alle ordninger A–Å», men ikke møtemanus eller ordlisten.
- 12 ordninger i «Alle ordninger A–Å» er merket «Kommer». De fylles ut i pulje 4.
- Mitt kart kan kopieres som tekst, men kan ikke lagres som fil eller flyttes til en annen enhet.
