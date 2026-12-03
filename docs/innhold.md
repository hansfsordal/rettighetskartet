# Slik endrer du innholdet

Alt innhold som endres jevnlig, ligger som data i `<script>`-delen nederst i `src/index.html`. Du trenger ikke endre HTML eller CSS for å oppdatere en regel, legge til et møte eller et ord.

## Hvor innholdet ligger

| Variabel | Hva det er |
|---|---|
| `PHASES` | De seks livsfasene |
| `MEETINGS` | Møtemanusene |
| `PHASE_MEETINGS` | Hvilke møter som vises i hver livsfase |
| `KLAGE_TPL` | Malen for klage, som vises i alle faser |
| `GLOSS` | Ordlisten |
| `FRISTER` og `KLAGEVEIER` | Klagefrister og klageinstanser |
| `ORDNINGER` | Fanen «Alle ordninger A–Å». Én oppføring per ordning, se under |
| `EX` | Eksemplene som vises i Mitt kart før brukeren har lagt inn noe |

Teksten i fanene «Avslag og klage» og «Om kartet» ligger direkte i HTML-en lenger opp i filen.

## Oppbygging av en livsfase

```js
{id:'18', name:'Fylt 18 år', span:'14–18 år', parentOnly:false,
 intro:'…', start:'…',
 when:[['16 år','…'], …],            // tidslinjen
 areas:[{t:'Tittel', s:'Undertittel',
         has:['…'],                   // Hva gjelder
         who:['…'],                   // Hvem spør du
         how:['…'],                   // Slik gjør du det
         no:['…']}],                  // Ved avslag
 checks:['…'],                        // sjekklisten
 tpls:[{title:'…', text:'…'}]}        // maler
```

`parentOnly:true` betyr at fasen alltid skrives til foreldre, uansett inngang.

## To stemmer i samme tekst

Tekst som skal lyde ulikt for foreldre og for unge eller voksne, skrives slik:

```
{tekst til foreldre|tekst til den unge selv}
```

Eksempel: `'Si hvem {ungdommen|du} ønsker som koordinator.'`

Bruk ikke krøllparenteser eller loddrett strek til noe annet i teksten. Funksjonstesten feiler hvis en slik rest blir stående synlig.

## Klagefrister

Klagefristene står ett sted: `FRISTER` øverst i skriptet. I teksten skrives de som `[[frist:nav]]` (seks uker, Nav), `[[frist:forv]]` (tre uker, forvaltningsloven) eller `[[frist:helse]]` (fire uker, kommunale helse- og omsorgstjenester og pasientreiser etter pasient- og brukerrettighetsloven § 7-5). Tabellen i fanen «Avslag og klage» bygges fra `KLAGEVEIER` og de samme fristene, og varslene i Mitt kart regner fra dem.

Endres en frist, endres den i `FRISTER` og ingen andre steder. Skriv aldri en frist rett inn i teksten.

## Alle ordninger A–Å

Hver ordning i `ORDNINGER` har samme felt:

| Felt | Innhold |
|---|---|
| `id`, `navn`, `omr` | Fast nøkkel, navn og område (brukes i filteret) |
| `status` | `klar` (ferdig og kildesjekket), `kommer` (lenker videre til Løvemammaene) eller `livslop` (beskrevet i livsløpet) |
| `hva`, `vilkar`, `hvem`, `soknad` | Hva ordningen er, hvem som kan få den, hvem som avgjør og hva søknaden trenger |
| `rad` | Praktiske råd, skrevet med egne ord. Vises merket som erfaring, ikke regel |
| `klage` eller `klagetekst` | `nav`, `forv` eller `helse` gir standardtekst fra `FRISTER`. `klagetekst` brukes når klagen går en annen vei |
| `relatert` | Id-er som vises under «Dette kan også være aktuelt» |
| `se` | Et ord som finner riktig område i livsløpet. Treff i overskriften går foran. `#klage` peker til klagefanen |
| `hjemmel`, `kilder` | Lovgrunnlag og lenker til primærkilder |

Når en ordning går fra `kommer` til `klar`, fyll ut alle feltene og sjekk mot primærkilde. Datoen for kontroll står i `KONTROLLERT`. Funksjonstesten feiler hvis en `relatert`-id eller et `se`-ord ikke finnes, eller hvis en ferdig ordning mangler kilde.

Tekst fra Løvemammaene skal ikke kopieres. Vi lenker bare til den offentlige rettighetsoversikten deres.

## Sjekklister

Avhukinger lagres etter teksten i punktet, ikke etter plasseringen. Du kan flytte punktene fritt. Endrer du teksten i et punkt, mister brukerne avhukingen på akkurat det punktet.

Endres formatet på det som lagres i nettleseren, må `DATAVERSJON` økes og en overgang legges inn i `migrer()`.

## Formatering

- `<strong>…</strong>` gir fet skrift i punktlistene.
- Bruk `\n` for linjeskift i maler.
- Hakeparenteser i maler, som `[navn]`, viser hva brukeren skal fylle inn.

## Etter hver endring

1. Kjør testene. De feiler hvis en fristkode eller stemmemerking blir stående synlig.
2. Oppdater datoen i toppen av siden («Regler sjekket …») og i fanen «Om kartet».
3. Endre `VERSJON` i `src/sw.js`.
