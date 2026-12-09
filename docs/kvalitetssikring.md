# Kvalitetssikring

Kartet er kontrollert i åtte runder. Fire faktafeil og fem brudd på universell utforming er funnet og rettet. Den siste automatiske testen viser ingen brudd.

## Runde 1 og 2: 16. oktober 2026, innhold og fakta

Reglene ble sjekket mot Nav, Udir, Helsedirektoratet, regjeringen.no, Statsforvalteren og fylkeskommunale retningslinjer. Fire feil ble rettet:

| Tema | Før | Rettet til |
|---|---|---|
| Videregående | Rett til «inntil to ekstra år» | Retten varer til man har studie- eller yrkeskompetanse, men ikke lenger enn skoleåret man fyller 24. For elever med individuelt tilrettelagt opplæring er den ikke begrenset til tre år. |
| Pleiepenger | For løs beskrivelse | Barnet må trenge kontinuerlig tilsyn og pleie hele dagen. Legeerklæringen må komme fra spesialisthelsetjenesten. |
| Skoleskyss | Kommunen avgjør | Fylkeskommunen avgjør. Retten gjelder uavhengig av avstand (opplæringslova § 4-1). Legeerklæringen må fornyes for hver periode. |
| BPA | Ufullstendig | Retten gjelder ved minst 32 timer i uken. Ved 25–32 timer gjelder den også, med mindre kommunen kan dokumentere at BPA blir vesentlig dyrere. |

I tillegg ble kunnskapsgrunnlaget lagt inn, og fire funn fra forskningen endret innholdet:
- Planlegging av overgangen til voksenlivet starter ved 14–15 år.
- En «Om meg»-side før overgangsmøtet.
- Et spørsmål i det første møtet med kommunen om hva koordinatoren faktisk skal hjelpe med.
- Likepersoner omtales som noe mange opplever som nyttig, ikke som en løsning med sikker effekt.

## Runde 3: 3. desember 2026, klar for publisering

**Regelendringer siden oktober:**
- SFO: Alle elever på 1.–3. trinn har rett til 12 timer gratis SFO i uka fra august 2026. Lagt inn.
- Grunnstønad: Statsbudsjettet for 2027 foreslår strengere regler, blant annet krav om dokumenterte utgifter. Lagt inn som forslag, med oppfordring til å sjekke nav.no.

**Universell utforming.** Testet med axe-core mot WCAG 2.1 AA på mobil og PC, i lys og mørk modus:

| Funn | Rettet |
|---|---|
| For svak kontrast i røde, gule og grønne merker (4,1–4,4 : 1) | Mørkere farger, minst 4,5 : 1 |
| Manglende språkmerking og hovedområde | `lang="nb"`, `<main>`, hopp-til-innhold-lenke |
| Tabeller kunne ikke rulles med tastatur | Tabellene kan nås med tastatur |
| Søkefeltet manglet synlig fokus | Synlig fokusramme |
| Piltaster virket ikke i fanene | Piltaster, Home og End virker |

**Mobil.** Livsløpet var en sidelengs rulleliste der tre av seks faser var skjult, og fanene ble kuttet. Livsløpet vises nå som loddrett linje, og fanene brytes over to linjer.

**Personvern.** Knapp for å slette hele Mitt kart er lagt til, med tydelig tekst om delte enheter. Skriftene ligger på egen server i stedet for hos Google.

**Resultat:** Ingen brudd i automatisk test. Alle funksjonstester bestått. Siden virker uten nett etter første besøk.

## Runde 4: 3. desember 2026, rettelser etter statusrapporten

| Funn i statusrapporten | Rettet |
|---|---|
| Samme klagefrist stod 16 steder i teksten | Fristene står ett sted (`FRISTER`). Teksten, fristtabellen og varslene i Mitt kart henter dem derfra. |
| Avhukinger ble lagret etter plassering i listen | Lagres etter fast nøkkel laget av teksten. Gamle avhukinger overføres automatisk. |
| Lagrede data hadde ingen versjon | Versjon 2, med overgang fra versjon 1 |
| `esc` håndterte ikke anførselstegn | Håndterer `& < > " '` |
| «Slett hele oversikten» lot valg av inngang og fase ligge igjen | Sletter alt siden har lagret |
| Ingen personvernerklæring | `src/personvern.html`. Navn, e-post og leverandør må fylles inn. |

**Resultat:** Ingen brudd i automatisk tilgjengelighetstest, heller ikke på personvernsiden. Alle 16 funksjonstester bestått.

## Runde 5: 3. desember 2026, Alle ordninger A–Å

**Ny fane «Alle ordninger A–Å».** 70 ordninger med én fast mal. 11 er ferdig beskrevet og sjekket mot primærkilde: pleiepenger, avlastning, omsorgsstønad, støttekontakt, utsatt skolestart, skolemiljø, pasientreiser, egenandeler og frikort, tannhelse, TT-kort og stønad til bil. 14 står allerede i livsløpet og lenkes dit. 45 er merket «Kommer» og lenker til Løvemammaenes offentlige rettighetsoversikt. Ingen tekst er kopiert fra Løvemammaene.

| Funn | Rettet |
|---|---|
| Helsenorge: stod at foreldre mister tilgang ved 16 år | Foreldre mister tilgang til nye opplysninger ved 12 år. 16 år handler om helserettslig myndighet. |
| Klagefrist for kommunale helse- og omsorgstjenester stod som tre uker | Fire uker etter pasient- og brukerrettighetsloven § 7-5. Ny frist `helse` i `FRISTER`. |
| Kartet sa ikke hva det ikke dekker | Egen tekst i A–Å og i «Om kartet», med lenker til Løvemammaene, FFOs rettighetssenter og Pasient- og brukerombudet. Kort henvisning på forsiden. |
| Avlastning manglet opplysning om pris | Avlastning og transport dit er gratis (Helsedirektoratet). |
| Pasientreiser og egenandeler: fritak for 16 og 17 år fra 1. august 2026 | Lagt inn. |

**Ikke kontrollert mot primærkilde:** det eksakte paragrafnummeret for støttekontakt (helse- og omsorgstjenesteloven § 3-2 første ledd nr. 6 bokstav b) og for bilstønad (folketrygdloven § 10-7). Helsenorge og Nav oppgir ikke paragrafen. Bør sjekkes på Lovdata av fagperson. Telefonnummeret til Pasientreiser (05515) og nettadressen pasientombudet.no er ikke kontrollert i denne runden.

**Mitt kart** varsler fortsatt klagefrist etter tre uker for alle kommunale vedtak. Det er den korteste fristen, så brukeren blir varslet for tidlig, ikke for sent.

**Resultat:** Ingen brudd i automatisk tilgjengelighetstest, også i den nye fanen med alle ordninger åpne. Alle 26 funksjonstester bestått.

## Runde 6: 3. desember 2026, farger og universell utforming

Den automatiske testen (axe) sjekker kontrast på tekst, men ikke på kanter rundt skjemafelt og knapper. WCAG 1.4.11 krever minst 3 : 1 for slike kanter, slik at svaksynte ser hvor de skal trykke og skrive.

| Funn | Før | Rettet |
|---|---|---|
| Kant på søkefelt, nedtrekkslister, datofelt, notatfelt, inngangsknappene og møteknappene | 1,3–1,5 : 1 | Egen farge for felt (`--field`): 4,1 : 1 i lys modus og 4,3 : 1 i mørk modus |
| Grå hjelpetekst | 5,6 : 1 (oppfyller AA) | 7,5 : 1 (oppfyller også AAA, det strengeste nivået) |

Testen `tilgjengelighet.js` sjekker nå også kantene på alle skjemafelt og knapper i alle faner, på mobil og PC, i lys og mørk modus. Den er kontrollert ved å kjøre den mot den gamle versjonen, der den fant feilene.

**Resultat:** Ingen brudd. Hovedteksten har 12,5 : 1 og oppfyller AAA.

**Valg av lys eller mørk.** Øverst på siden kan brukeren velge Automatisk (følger innstillingen på enheten), Lys eller Mørk. Valget lagres på enheten og gjelder også personvernsiden. Begge utgavene har samme kontrastkrav.

**Ikke sjekket automatisk:** at siden er forståelig med skjermleser, og at fargene fungerer for alle typer fargeblindhet. Fargene bærer aldri informasjon alene, alt har også tekst, men dette bør testes av personer som bruker hjelpemidler.

## Runde 7: 8. desember 2026, Alle ordninger A–Å, pulje 1

De 45 ordningene merket «Kommer» fylles ut i fire puljer, de viktigste først. Pulje 1 har 11 ordninger, sjekket mot Nav, Helsedirektoratet, Udir og Statsforvalteren:

hjelpestønad, omsorgsdager, opplæringspenger, pensjonsopptjening for omsorg, hjelpemidler fra Nav, ledsagerbevis, IOP, spesialisthelsetjenesten (vurdering, frist og fritt behandlingsvalg), BUP, tilbud til pårørende og sjelden diagnose.

Nå er 22 av 70 ordninger ferdig beskrevet. 34 står igjen som «Kommer».

**Ikke kontrollert mot Lovdata:** paragrafnumrene for hjelpestønad (folketrygdloven §§ 6-4 og 6-5) og omsorgsdager (§ 9-6). Nav oppgir dem ikke på sidene som er brukt. Opplæringspenger (§ 9-14) er bekreftet i Prop. 9 L (2026–2027).

**Resultat:** Ingen brudd i automatisk tilgjengelighetstest. Alle 27 funksjonstester bestått.

**Neste puljer:**
- Pulje 2: aktivitetshjelpemidler, behandlingshjelpemidler, ortopediske hjelpemidler, briller, bolig og Husbanken, fysio- og ergoterapi, logoped og audiopedagog, ASK, tolk, tegnspråk, Statped.
- Pulje 3: overgangsstønad, skattemelding og fradrag, skatt ved erstatning, oversikt over kommunale tjenester, ferie, tilrettelagt fritid, universell utforming, behandlingsreiser, akuttplan og kriseplan, smertebehandling, konflikter mellom hjem og skole.
- Pulje 4: klage på BUP, Helsetilsynet, diskriminering, barnets beste, FN-konvensjonen (CRPD), søsken, parforhold, familievernkontoret, fosterforeldre, bruk av tvang, barnepalliasjon, rettigheter når et barn dør. De tre siste bør leses av fagmiljø før publisering.

## Runde 8: 9. desember 2026, Alle ordninger A–Å, pulje 2

11 ordninger om hjelpemidler, kommunikasjon og bolig, sjekket mot Nav, Helsedirektoratet, Udir og kommunale eksempler:

aktivitetshjelpemidler, behandlingshjelpemidler, ortopediske hjelpemidler, briller og kontaktlinser, bolig og Husbanken, fysio- og ergoterapi, logoped og audiopedagog, ASK, tolk for døve og hørselshemmede, tegnspråk i skolen og Statped.

33 av 70 ordninger var ferdig beskrevet etter denne runden.

**Ikke kontrollert mot Lovdata:** spesialisthelsetjenesteloven § 2-1 a for behandlingshjelpemidler (hentet fra UNNs prosedyre), folketrygdloven § 10-7 bokstav f for tolk (hentet fra Navs henvisning til rundskrivet) og opplæringslova § 6-3 for tegnspråk i videregående (hentet fra Udirs innholdsliste).

**Resultat:** Ingen brudd i automatisk tilgjengelighetstest. Alle 27 funksjonstester bestått.

## Runde 9: 9. desember 2026, Alle ordninger A–Å, pulje 3

11 ordninger om penger, hverdag og fritid, sjekket mot Nav, Skatteetaten, Helsedirektoratet, Oslo universitetssykehus, Udir og Statsforvalteren:

overgangsstønad, skattemelding og fradrag, skatt ved erstatning, oversikt over kommunale tjenester, ferie, tilrettelagt fritid, universell utforming, behandlingsreiser, medisiner og akuttplan i barnehage og skole, smerte hos barn som ikke kan si fra, og konflikter mellom hjem og skole.

Nå er 44 av 70 ordninger ferdig beskrevet. 12 står igjen som «Kommer».

**Ikke kontrollert mot Lovdata:** skatteloven § 6-48 (foreldrefradrag), folketrygdloven kapittel 15 etter endringene 1. juli 2026, likestillings- og diskrimineringsloven §§ 12, 17, 18 og 20–23 (hentet fra lovvedtaket og regjeringens strategi), opplæringslova § 1-1 og kapittel 11, og pbrl. § 2-1 b brukt som hjemmel for smertebehandling.

**Bør sjekkes av fagperson:** at hjelpestønad er skattefri og omsorgsstønad skattepliktig (ikke slått opp i denne runden), overgangsreglene for dem som hadde overgangsstønad før 1. juli 2026, og om rutinene for legemiddelhåndtering fra 2012 fortsatt er gjeldende.

**Resultat:** Ingen brudd i automatisk tilgjengelighetstest. Alle 27 funksjonstester bestått.

## Runde 10: 9. desember 2026, søk og forside

- Søket viser nå hvem som har ansvaret for hver ordning, rett i trefflisten. Treff i navnet kommer først. Ordninger som er beskrevet i livsløpet, henter ansvaret derfra.
- Forsiden har fått en oversikt over de fem delene av kartet. Tallene telles fra innholdet, så de stemmer når nye ordninger legges inn.
- Toppen av siden er bygget om: ny ingress, søk og oversikt øverst, og inngangsvalget har fått overskriften «Hvordan skal kartet snakke til deg?» med forklaring på hva valget endrer. Ung-inngangen gjelder nå rundt 15 til 25 år. Andre pårørende og fagfolk bes velge forelder.
- Tre nye tester. **Resultat:** 30 av 30 funksjonstester bestått. Ingen brudd i automatisk tilgjengelighetstest.

## Runde 11: 9. desember 2026, rettighetslos

- Oversiktskortene er byttet ut med tre innganger etter situasjon: ny diagnose eller livssituasjon, en bestemt rettighet, eller en sak som er i gang.
- Stemmevalget (forelder, ung, voksen) er gjort til en smal rad. På mobil begynner nå innholdet på første skjerm.
- Hver ferdig ordning har fått «Neste steg»: Legg i Mitt kart (fyller inn navn og ansvar), forbered riktig møte, og slik klager du.
- **Resultat:** 33 av 33 funksjonstester bestått. Ingen brudd i automatisk tilgjengelighetstest.

## Runde 12: 9. desember 2026, Mitt kart foreslår instans

- Når du skriver en ordning i Mitt kart, foreslås riktig instans, med forslag mens du skriver. Forkortelser som BPA, IP og AAP virker. Habilitering er satt til helseforetaket.
- Alle 58 beskrevne ordninger er gått gjennom for å sjekke at forslaget er rimelig. Tannhelse, IOP, tegnspråk, Statped, skatt og egenandeler har fått fast instans.
- **Bør vurderes av fagperson:** ordninger med to instanser (habilitering finnes både i kommunen og helseforetaket, IOP og tegnspråk gjelder kommunen i grunnskolen og fylkeskommunen i videregående).
- Navnefeltet viser en nedtrekksliste med forslag mens du skriver (BP gir BPA). Valget fyller inn navn og instans og flytter markøren til datoen. Piltaster og Escape virker.
- **Resultat:** 35 av 35 funksjonstester bestått. Ingen brudd i automatisk tilgjengelighetstest.

## Runde 13: 9. desember 2026, 13 ordninger fra livsløpet skrevet om til fast mal

BPA, barnekoordinator, individuell plan, spesialpedagogisk hjelp, PPT, individuelt tilrettelagt opplæring, skyss og SFO, habilitering, grunnstønad, parkeringstillatelse, vergemål, AAP og uføretrygd, og varig tilrettelagt arbeid har nå samme mal som de andre, med «Neste steg». Klage på vedtak viser fortsatt til klagedelen.

Innholdet bygger på teksten i livsløpet (kontrollert 16. oktober og 3. desember 2026), supplert og sjekket mot Nav, Helsedirektoratet, Udir, Statsforvalteren, Statens vegvesen og regjeringen.no.

**Nytt i denne runden:** grunnstønad for ADHD krever dokumentasjon fra 1. mars 2027 (statsbudsjettet 2027), ekspertutvalget om BPA leverer 15. desember 2026, og vilkårene for parkeringstillatelse.

**Rettet:** Klagefristen for BPA i livsløpet sto som tre uker. BPA er en helse- og omsorgstjeneste, og fristen er fire uker etter pasient- og brukerrettighetsloven § 7-5.

**Ikke kontrollert mot Lovdata:** pbrl. § 2-5 c (barnekoordinator), barnehageloven § 31 brukt som hjemmel for PPT, opplæringslova kapittel 4 for SFO, og forskrift om arbeidsmarkedstiltak for VTA.

**Resultat:** 35 av 35 funksjonstester bestått. Testen for «Se det kartet sier nå» er byttet ut, fordi ingen ordninger lenger bare viser til livsløpet. Ingen brudd i automatisk tilgjengelighetstest.

## Runde 14: 9. desember 2026, gjennomgang av hele avsjekkingslisten

Alle 49 punkter er gått gjennom. 27 er OK, 1 er ikke aktuelt, og 21 gjenstår. Status står i avsjekkingsloggen.

**Bekreftet mot primærkilder:** klagefristene (ftrl. § 21-12, fvl. § 29, pbrl. § 7-5), klageinstansene, hol. § 3-2 første ledd nr. 6 bokstav b, ftrl. § 10-7 første ledd bokstav h, ftrl. §§ 6-4, 6-5 og 9-6, opplæringslova §§ 2-4 og 5-1, BPA-grensene i pbrl. § 2-1 d, hjelpestønadssatsene 2026, grunnbeløpet, egenandelsfritak under 18, tannhelse, gratis SFO, Pasientreiser 05515 og Sjeldentelefonen.

**Rettet på siden:**
- Pensjonsopptjening: er automatisk når barnet har hjelpestønad sats 3 eller 4 i minst seks måneder. Siden sa at man alltid må søke.
- Helsenorge ved 12 år: Helsedirektoratet anbefaler nå tilgang til 16 år (veileder 23. april 2026). Teksten er oppdatert.
- Grunnstønad for ADHD: står nå som forslag i statsbudsjettet 2027, ikke som vedtatt.
- Pasient- og brukerombudet: ny adresse pasientogbrukerombudet.no.
- Fem døde lenker er byttet eller fjernet.

**Nytt:** automatisk lenkesjekk i GitHub hver mandag (.github/workflows/lenkesjekk.yml), og tests/uu-manuell.js med stikkprøver for tastatur, zoom, stor tekst, farge og bruk uten nett.

**Gjenstår for fagperson:** eksakt paragraf for omsorgsopptjening i ftrl. kapittel 20, FFOs telefonnummer fra FFO selv, og 13 lenker som avviser automatisk sjekk (statsforvalteren.no og Udirs PDF-utskrifter).

## Begrensninger

- Automatiske tester finner om lag en tredjedel av problemene med universell utforming. Siden bør også testes med skjermleser (VoiceOver og NVDA) og av personer som bruker den.
- Statsbudsjettet for 2027 var ikke endelig vedtatt da reglene ble sjekket.
