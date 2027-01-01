@@ kom-i-gang | Kom i gang | Installere, legge til konto og bli kjent med vinduet
Holopost samler e-post, kalender, kontakter, oppgaver, chat og filer i ett program på Windows, Linux og Android.

Begynn med å [installere programmet](@kom-i-gang/installere), og [legg deretter til en konto](@kom-i-gang/legge-til-konto).

@@ kom-i-gang/installere | Installere og starte | Installere på Windows, Linux og Android
Installer Holopost fra installasjonsfilen for enheten din: Windows, Linux eller Android.

## Windows {#windows}
1. Kjør installasjonsfilen.
2. Start Holopost fra Start-menyen.

Holopost blir liggende i systemstatusfeltet når vinduet lukkes. Velg **Avslutt** i menyen der for å stoppe programmet.

## Linux {#linux}
Installer pakken og start Holopost fra programmenyen. Passord lagres i systemets nøkkelring. Mangler den, må for eksempel GNOME Keyring eller KWallet installeres.

## Første start {#first-start}
1. [Legg til en konto](@kom-i-gang/legge-til-konto), eller [hent alt fra en annen enhet](@kom-i-gang/fra-annen-enhet).
2. Velg **Hjem** eller **Jobb** under spørsmålet **Hjem eller Jobb?** Les om [forskjellen](@kom-i-gang/moduler#modes).

![E-postvinduet i Holopost](img:mail)

@@ kom-i-gang/legge-til-konto | Legg til en konto | E-post, kalender og kontakter fra én adresse | innlogging passord imap
Holopost finner serverne ut fra e-postadressen.

## E-postadresse og passord {#password}
1. Velg **Legg til konto**.
2. Velg **E-post med kalender, kontakter og oppgaver**.
3. Skriv **E-postadresse** og **Passord**.
4. Svar på spørsmålene om navn og farge.

Noen leverandører krever et app-passord, som lages på nettsiden deres.

## Logge på med Google {#google}
Er adressen en Google-konto, tar Google seg av påloggingen. Velg **Logg på med Google**, og tillat det Holopost ber om i nettleseren.

## Kalender, kontakter og filer fra samme konto {#services}
Tilbyr leverandøren kalender og kontakter, følger de med. Velg hvilke kalendere som skal vises. Har kontoen en filserver, får appen også [Filer](@filer/bla).

Har du bare kalender og kontakter på serveren, velger du **Bare kalender, kontakter og oppgaver (uten e-post)**.

## Når serverne ikke blir funnet {#servers}
Fyll inn servernavn, port og kryptering fra leverandøren under **Serverinnstillinger**, og velg **Test og lagre**.

Se også [Kontoer](@innstillinger/kontoer).

@@ kom-i-gang/microsoft-365 | Microsoft 365 | Jobb-, skole- og privatkonto hos Microsoft | outlook exchange office
:::note
Microsoft 365 er en testfunksjon. Slå på **Microsoft 365-kontoer (test)** under [Utviklerinnstillinger](@innstillinger/utvikler).
:::

## Jobb- eller skolekonto {#work}
1. Velg **Legg til konto** og skriv adressen.
2. Velg **Logg på med Microsoft**, og fullfør i nettleseren.

E-post, kalender og kontakter hentes. Oppgaver blir på enheten.

## Privat konto {#personal}
Privatkontoer logger på på samme måte.

## Når en administrator må godkjenne {#approval}
Noen organisasjoner krever godkjenning. Holopost viser en ferdig tekst som kan sendes til IT-avdelingen. Logg på igjen når programmet er godkjent.

@@ kom-i-gang/fra-annen-enhet | Hente alt fra en annen enhet | Kopiere kontoer og innstillinger til en ny enhet | ny pc flytte qr
Kontoer, passord og delte innstillinger kan kopieres fra en enhet som alt er i bruk. E-posten kopieres ikke; den ligger hos leverandøren.

## Vise eller skanne koden {#code}
1. Velg **Koble til en annen enhet** på den nye enheten.
2. Åpne **Enheter og synkronisering** i innstillingene på den gamle, og velg **Legg til enhet**.
3. Skann koden, eller lim den inn.

## Sammenligne mønsteret {#compare}
Begge skjermene viser et mønster. Godkjenn bare hvis de er like.

![Paring av to enheter med kode og mønster](img:pairing)

## Hva som kopieres {#copied}
E-postkontoer med passord og innstillinger som deles mellom enheter. Størrelse, vinduer og andre valg per enhet blir der de er.

Les også om [enheter](@hologram/enheter) og [synkronisering](@innstillinger/synkronisering).

@@ kom-i-gang/vinduet | Vinduet og snarveiene | Finne frem i Holopost
## Snarveiene til venstre {#shortcuts}
Snarveiene bytter mellom E-post, Kalender, Kontakter, Oppgaver, Chat, Filer og Innstillinger. `Ctrl`+`1` til `9` velger seksjon. Plasseringen velges under [Vindusoppsett](@innstillinger/vindu).

![Vinduet med snarveiene (1), listen (2) og lesefeltet (3)](img:mail-open)

1. Snarveiene
2. Listen
3. Lesefeltet

## Listen og lesefeltet {#panes}
Listen viser innholdet i seksjonen. Det valgte vises ved siden av eller under listen.

## Meldinger og feil nederst {#messages}
Feil og beskjeder vises nederst. Klikk på meldingen for å rette eller prøve igjen. Angre-knappen tar tilbake siste handling; se også `Ctrl`+`Z`.

## Tekststørrelse {#text-size}
`Ctrl`+`+` og `Ctrl`+`-` endrer meldingsteksten. `Ctrl`+`Shift`+`+` og `-` endrer hele vinduet.

@@ kom-i-gang/moduler | Hjem, Jobb og moduler | Vise bare det du trenger | modus enkel avansert
## Forskjellen på Hjem og Jobb {#modes}
**Hjem** viser færre kontroller og roligere lister. **Jobb** viser alle kontroller og tettere lister. Bytt i menyen eller i innstillingene.

## Slå deler av appen av og på {#modules}
Under **Moduler** i innstillingene kan du deaktivere for eksempel kontakter, oppgaver eller chat. Ingenting slettes. Valgene huskes for Hjem og for Jobb.

## Ekstra verktøy {#extra}
**Ekstra verktøy** samler funksjoner som blindkopi, formatering, mappevalg og diagnostikk. Slå på de gruppene du trenger.

@@ tips | Tips | Korte tips om funksjoner det er lett å overse
De samme tipsene vises i de tomme rutene i appen.

@@ tips/e-post | Tips: E-post | Avtaler, billetter og chatvisning
## E-posten vet når avtalen er {#mailEvent}
:::note
Krever at [KI-hjelp](@ki/sla-pa) er slått på.
:::

Finner Holopost en kommende avtale i en ny melding til kontoen, vises en linje øverst i meldingen. Velg **Legg til i kalenderen**. En dato i teksten er ikke alltid nok. I meldinger fra e-postlister kreves en kjent bestilling. Se [Avtaler i e-post](@e-post/avtaler-fra-epost#event).

## Billetten finner avtalen sin {#ticket}
:::note
Krever at [KI-hjelp](@ki/sla-pa) er slått på.
:::

Åpne e-posten med billetten. Finnes avtalen allerede i kalenderen, velg **Legg billetten til den**. Ellers har knappen et annet navn, for eksempel **Legg til i kalenderen**.

## Flere e-poster, én avtale {#manyMails}
:::note
Krever at [KI-hjelp](@ki/sla-pa) er slått på.
:::

Marker meldingene, og velg **Lag kalenderavtale** i menyen.

## E-post som chat {#asChat}
Samtaler vises **Som chat** fra start. På PC slås visningen av og på med **Som chat** i menyen **Visning**. På telefon byttes det i menyen mellom **Som e-post** og **Som chat**. Se [Lese en melding](@e-post/lese#view).

@@ tips/kalender | Tips: Kalender | Nye avtaler, oppgaver i dagen og invitasjoner
## Dra over tiden, skriv, ferdig {#drawTime}
Åpne dag- eller ukevisningen.

- PC: Dra over tiden, skriv en tittel og trykk `Enter`.
- Telefon: Hold på et klokkeslett, dra, og skriv en tittel.

## Oppgaver får plass i dagen {#taskTime}
Høyreklikk eller hold på en oppgave, og velg **Plasser i kalenderen**.

## Følg møtet uten å delta {#follow}
Velg **Følg** i en invitasjon. Møtet blir i kalenderen som ledig tid. Microsoft-kontoer har ikke dette valget. Se [Invitasjoner](@kalender/invitasjoner#answer).

## Billettene der de trengs {#linked}
:::note
Krever at [KI-hjelp](@ki/sla-pa) er slått på.
:::

Åpne en avtale laget fra e-post. **E-post og billetter** viser meldingene bak den.

@@ tips/oppgaver | Tips: Oppgaver | Hurtiglinjen og dagens liste
## Skriv oppgaven som en setning {#sentence}
Skriv «Ring rørleggeren i morgen 14:00 #hus» i feltet over oppgavelisten. Dato, klokkeslett og stikkord fylles ut. Et nytt stikkord lages først etter et spørsmål. Tittelfeltet i en ny oppgave tolker ikke teksten. Se [Skrive en oppgave raskt](@oppgaver/lister#quick).

## Dagens egen liste {#today}
Høyreklikk eller hold på en oppgave, og velg **Legg til i dag**. Oppgaven står da under **I dag**.

## Avslutt dagen ryddig {#endDay}
Åpne **I dag**, og velg **Gå gjennom dagen** i menyen. Se [Dagen og tidtaking](@oppgaver/dagen#review).

@@ tips/chat | Tips: Chat | SMS, senere sending og påminnelser
## SMS fra PC-en {#sms}
Meldinger fra egen Android-telefon vises på PC-en, og svar sendes fra telefonen. Telefonen må være [koblet til](@chat/sms#setup).

## Skriv nå, send senere {#later}
Trykk **Legg ved og mer** ved meldingsfeltet, og velg **Send senere**. Se [Sende senere](@chat/senere).

## Påminnelse om en melding {#remind}
Høyreklikk eller hold på meldingen, og velg **Lag påminnelse**. Påminnelsen blir en oppgave.

@@ tips/kontakter | Tips: Kontakter | Nye kontakter, historikk og kontaktkort
## Signaturen fyller ut kontakten {#signature}
Velg **Ny kontakt fra avsender**. Telefon og firma hentes fra signaturen. Hvor valget ligger, kommer an på visningen:

- Som chat: Høyreklikk eller hold på meldingen.
- Som e-post, PC: Åpne **Flere handlinger**.
- Som e-post, telefon: Valget finnes ikke. Bytt til **Som chat**.

## Alt med én person {#history}
Åpne en kontakt. **Historikk** samler det som er delt.

## Gi videre et kontaktkort {#card}
Åpne en kontakt, og trykk **Send kontaktkort med Hologram**. Krever en [tilkoblet enhet eller venn](@hologram/enheter).

@@ tips/hjelperen | Tips: KI-hjelperen | Spørre, lage notater og angre
:::note
Krever at [KI-hjelp](@ki/sla-pa) er slått på.
:::

## Hodet øverst er hjelperen {#helper}
Trykk på hodet øverst, og still et spørsmål eller gi en jobb. Se [KI-hjelperen](@ki/hjelperen).

## Notater til lange e-poster {#notes}
Åpne meldingen, og be hjelperen: «Lag notater til denne meldingen».

## Angre hele jobben {#undoJob}
Har hjelperen gjort en jobb med flere trinn, tar **Angre alle** tilbake trinnene som kan angres.

@@ tips/enheter | Tips: Flere enheter | Utklippstavle, fortsettelse og engangskoder
## Kopier her, lim inn der {#clipboard}
Kopier tekst på PC-en, og trykk `Ctrl`+`Alt`+`H`. Teksten havner på utklippstavlen til enheten som ble brukt sist. Snarveien kan endres eller fjernes, og tipset viser tasten som gjelder. Uten snarvei vises ingen tast. I Linux med Wayland er det ikke sikkert at snarveien virker. Se [Sende mellom enheter](@hologram/sende).

## Fortsett på en annen enhet {#continue}
Velg enheten under **Enheter** i innstillingene, og trykk **Fortsett der med det som er åpent her**.

## Koden kommer til PC-en {#codes}
Slå på **Engangskoder til PC-en** for denne enheten i innstillingene på telefonen.

@@ e-post | E-post | Lese, skrive, sortere og finne igjen
Her leser og skriver du e-post fra alle kontoene.

@@ e-post/listen | E-postlisten | Lese, merke og rydde i listen | innboks
**Alle innbokser** viser post fra alle kontoer. `Alt`+`1` til `9` går til innboksen for en bestemt konto.

## Enkeltvis eller gruppert {#grouping}
**Gruppert** viser en e-post og svarene på én rad. **En og en** viser hver e-post for seg. Velg under [E-post i innstillingene](@innstillinger/e-post).

![E-postlisten](img:mail)

## Merke flere {#select}
Velg **Velg** i menyen på en rad, eller `Ctrl`+`A` for alle.

## Flytte, arkivere og slette {#move}
- Arkiver: `Backspace`
- Slett: `Delete`
- Slett for godt: `Shift`+`Delete`
- Flytt til: `Ctrl`+`Shift`+`V`

På telefonen sveiper du på raden. Velg handlingene under **Sveipehandlinger i e-post**.

## Angre {#undo}
Velg **Angre**, eller trykk `Ctrl`+`Z`.

@@ e-post/lese | Lese en melding | Visning, bilder, utskrift og abonnement
## Som e-post eller som chat {#view}
En samtale kan leses **Som e-post** eller **Som chat**. Bytt i menyen **Visning**.

![En åpen melding](img:mail-open)

## Bilder fra avsenderen {#pictures}
Bilder fra nettet kan røpe at e-posten er åpnet. Velg **Last inn bilder** for én melding, eller last alltid inn fra avsenderen. Se [Personvern og deling](@innstillinger/personvern).

## Skrive ut {#print}
`Ctrl`+`P` skriver ut meldingen.

## Avslutte abonnement {#unsubscribe}
Velg **Avslutt abonnement** øverst i et nyhetsbrev.

## Åpne i eget vindu {#window}
Velg **Åpne i nytt vindu** i menyen.

@@ e-post/vedlegg | Vedlegg og forhåndsvisning | Åpne, se og lagre filer | fil pdf bilde holoview
## Åpne i HoloView {#preview}
Velg et vedlegg for å se det i HoloView, uten å starte et annet program. Bilder, PDF, regneark og kontordokumenter vises, noen med forenklet layout.

## Lagre på PC-en eller i skyfiler {#save}
Velg **Lagre som …** eller **Lagre alle …**. Med en filserver kan du velge **Lagre i skyfiler**. `Ctrl`+`S` lagrer vedlegget som vises.

## Blokkerte filtyper {#blocked}
Filtyper som kan kjøre programmer, åpnes og lagres aldri fra e-post. Listen står under [Personvern og deling](@innstillinger/personvern).

@@ e-post/skrive | Skrive og svare | Ny e-post, svar og videresending | sende ny
`Ctrl`+`N` lager en ny e-post. `Ctrl`+`R` svarer, `Ctrl`+`Shift`+`R` svarer alle, og `Ctrl`+`Shift`+`F` videresender.

![Skrivefeltet](img:compose)

## Mottakere {#recipients}
Skriv et navn eller en adresse i **Til**. **Kopi** vises med `Alt`+`C`, **Blindkopi** med `Alt`+`B`.

## Formatering, tabeller og kode {#format}
Slå på **Formatert tekst** for overskrifter, lister, tabeller og kode.

## Legge ved filer eller lenke til skyfil {#attach}
Velg **Legg ved filer**, eller **Lenke til en skyfil**. Alle som har lenken, kan åpne filen.

## Angre sending {#undo-send}
Send med `Ctrl`+`Enter`. Så lenge nedtellingen går, kan du avbryte sendingen.

## Utkast og utboks {#drafts}
`Ctrl`+`S` lagrer utkastet. Meldinger som ikke er sendt, ligger i **Utboks**.

@@ e-post/signaturer | Signaturer | Lage og velge signatur | underskrift
## Lage en signatur {#create}
1. Trykk `Ctrl`+`Shift`+`G` fra skrivefeltet.
2. Lag en signatur med navn, tekst og eventuelt bilde.

Har du en signatur fra før, kan du lime inn HTML-koden.

## Velge signatur for en konto {#account}
Velg hvilken signatur som skal brukes for **Ny e-post** og for **Svar og videresendinger**.

@@ e-post/mapper | Mapper | Lage, feste og tømme mapper
`Alt`+`F` viser eller skjuler mappene.

## Lage, flytte og gi nytt navn {#manage}
Høyreklikk på en mappe og velg **Ny undermappe**, **Flytt til** eller **Gi nytt navn**. Tastene er `Ctrl`+`Shift`+`N`, `Ctrl`+`Shift`+`M` og `F2`.

## Feste mapper {#pin}
Velg **Fest** for å holde en mappe øverst.

## Tømme en mappe {#empty}
Velg **Tøm mappe**. Meldingene slettes for godt.

@@ e-post/regler | Regler, Prioritert og søppelpost | Sortere posten automatisk | spam filter
## Prioritert og Vanlig {#priority}
Innboksen kan deles i **Prioritert** og **Vanlig**. Flytt en melding med **Flytt til Prioritert** eller **Flytt til Vanlig**; valget huskes for avsenderen.

## Lage en regel {#rules}
1. Åpne **Regler** i innstillingene, og velg **Ny e-postregel**.
2. Velg hva som skal stemme: avsender, mottaker eller emne.
3. Velg hva som skal skje, og velg **Lagre regel**.

Reglene gjelder ovenfra. Den første som passer, brukes.

## Blokkere en avsender {#block}
E-post fra en blokkert avsender går til søppelpost.

## Søppelpost {#junk}
`Ctrl`+`J` merker som **Søppelpost**. Velg **Ikke søppelpost** for å angre vurderingen. Se også [Sortering med KI](@ki/sortering).

@@ e-post/paminnelser | Flagg, påminnelser og utsettelse | Huske på meldinger | snooze utsette
## Flagge {#flag}
`Insert` setter eller fjerner flagg. **Merk som fullført** når saken er ferdig.

## Få en påminnelse {#reminder}
Velg **Påminn meg** og et tidspunkt, for eksempel **I morgen** eller **Neste uke**.

## Utsette til senere {#snooze}
Velg **Utsett**. Meldingen tas ut av listen og kommer tilbake til valgt tid.

@@ e-post/sok | Søke | Finne igjen meldinger | finne
`Ctrl`+`F` setter markøren i søkefeltet. Søket finner ord i emne, avsender og tekst.

## Avgrense søket {#narrow}
| Skriv | Finner |
|---|---|
| `from:kari` | avsender |
| `to:ola` | mottaker |
| `subject:faktura` | ord i emnet |
| `is:unread` | ulest e-post |
| `is:flagged` | flagget e-post |
| `has:attachment` | e-post med vedlegg |
| `after:2026-01-31` | etter en dato |
| `before:2026-01-31` | før en dato |
| `type:pdf` | vedleggstype |

## Lagre et søk {#save}
Velg **Lagre søket**.

## Når noe ikke blir funnet {#missing}
Store meldinger som ikke er lastet ned, kan søkes i når de har vært åpnet. Søket kan bygges på nytt under [E-post i innstillingene](@innstillinger/e-post).

@@ e-post/avtaler-fra-epost | Avtaler, reiser og fakturaer i e-post | Fra melding til kalender og betaling | flybillett regning
:::note
Krever at [KI-hjelp](@ki/sla-pa) er slått på.
:::

## Legge en avtale i kalenderen {#event}
Finner Holopost en avtale, vises den på en linje øverst i meldingen. Du kan også velge **Legg til i kalenderen**. Ingenting legges til før avtalen er lagret.

## Reiser og billetter {#travel}
Billetter kan vises fra avtalen med **Vis billett**. **Hele reisen** samler avtalene på samme tur.

## Fakturaer og kontonummer {#bills}
Beløp, forfall og kontonummer vises fra fakturaen. Holopost advarer hvis kontonummeret er endret. Kontroller nummeret med avsenderen før du betaler.

@@ kalender | Kalender | Avtaler, invitasjoner og visninger
Kalenderen viser avtaler fra alle kontoene.

@@ kalender/visninger | Dag, uke, måned, år og agenda | Bytte visning og finne en dag
## Bytte visning {#views}
Velg **Dag**, **Uke**, **Måned**, **År** eller **Agenda**. `Tab` går til neste visning, `Ctrl`+`Shift`+`1` til `5` velger direkte.

![Ukevisningen](img:calendar)

![Månedsvisningen](img:calendar-month)

## Finne en dag {#find}
`Ctrl`+`T` går til i dag. Bla med **Forrige** og **Neste**.

## Søke i kalenderen {#search}
Søk på tekst, og velg **Vis i kalenderen** på et treff.

@@ kalender/avtale | Avtaler | Lage, endre og gjenta avtaler | møte hendelse kart
## Lage en avtale {#create}
Trykk `Ctrl`+`N`, eller dra over tiden i dag- eller ukevisningen, skriv en tittel og trykk `Enter`.

![Skjemaet Ny avtale](img:calendar-event)

## Endre og flytte {#edit}
`Ctrl`+`E` redigerer. Dra avtalen for å flytte den. `Delete` sletter.

## Avtaler som gjentas {#repeat}
Velg under **Gjenta**. Ved endring velger du **Bare denne avtalen**, **Denne og følgende avtaler** eller **Alle avtalene**.

## Tidssoner {#zones}
Start og slutt kan ha hver sin tidssone, for eksempel på en flyreise.

## Reisevei og kart {#map}
Skriv et **Sted**, og velg **Vis i kartet**. Lagre faste steder under [Steder](@innstillinger/steder). For flygninger kan Holopost hente flytider fra flyplassene.

@@ kalender/invitasjoner | Invitasjoner | Svare og invitere | møteinnkalling delta
## Svare på en invitasjon {#answer}
Velg **Godta**, **Foreløpig** eller **Avslå**. Med **Følg** blir møtet i kalenderen som ledig tid uten at du deltar.

## Foreslå ny tid {#propose}
Velg **Foreslå nytt tidspunkt** og **Send forslaget**.

## Invitere andre {#invite}
Søk opp **Deltakere** i avtalen, og lagre. Invitasjonen sendes til dem.

## Se når andre er ledige {#availability}
**Tilgjengelighet** viser om deltakerne er ledige, der serveren oppgir det.

@@ kalender/kalendere | Kalendere og kalenderfiler | Vise, fargelegge og importere | ics
## Vise og skjule {#show}
Slå kalendere av og på under **Kalendere**.

## Farger {#colours}
Hver kalender kan få sin egen farge.

## Nye kalendere {#new}
Dukker det opp nye kalendere på en konto, velger du hvilke som skal synkroniseres.

## Åpne en kalenderfil {#file}
Trykk `Ctrl`+`O`, eller åpne filen fra en e-post. Velg kalender og **Legg til avtaler**.

@@ kontakter | Kontakter | Personer, kontaktkort og lister
Kontaktene fra alle adressebøkene står samlet.

@@ kontakter/finne | Finne og ordne kontakter | Søk, favoritter og fødselsdager
## Søke {#search}
`Ctrl`+`F` søker i kontaktene.

![Kontaktlisten og et kontaktkort](img:contacts)

## Favoritter og adressebøker {#books}
`Alt`+`F` gjør kontakten til favoritt. Velg adressebok eller **Alle kontakter** i listen.

## Merke flere {#select}
Merk flere for å flytte, kopiere, slette eller legge dem i en liste.

## Fødselsdager {#birthdays}
Fødselsdager vises i kalenderen.

@@ kontakter/kontaktkort | Kontaktkortet | Alt om en person på ett sted | person visittkort
## Hva kortet viser {#contents}
Bilde, navn, stilling, telefon, e-post, adresse, fødselsdag, notat og hvilke lister personen er med i.

![Et kontaktkort](img:contacts)

## Ta kontakt {#reach}
- `Ctrl`+`E`: **Skriv e-post**
- `Ctrl`+`C`: **Ring**
- **Send melding**

## Endre kortet {#edit}
Telefon og e-post rettes direkte i kortet. `Shift`+`E` åpner alle feltene.

## Historikk {#history}
**Historikk** viser det siste med personen. **Vis eldre** går lenger tilbake.

@@ kontakter/endre | Lage og endre en kontakt | Navn, bilde og duplikater | ny kontakt
## Navn, telefon og e-post {#fields}
Trykk `Ctrl`+`N` for **Ny kontakt**. Fyll inn feltene, og velg **Lagre**.

## Bilde {#picture}
Velg **Legg til bilde** på kortet.

## Når kontakten finnes fra før {#duplicate}
Finnes samme e-postadresse, telefonnummer eller navn, spør Holopost om du vil **Oppdater** eller **Lagre som ny**.

@@ kontakter/lister | Kontaktlister | Sende til flere på en gang | gruppe distribusjonsliste
## Lage en liste {#create}
Trykk `Ctrl`+`Shift`+`N` for **Ny liste**, og søk opp medlemmene.

## Lime inn adresser {#paste}
Velg **Lim inn adresser fra et mottakerfelt**.

## Sende til alle {#send}
Velg **Send e-post til alle**.

@@ kontakter/kontaktfiler | Kontaktfiler | Åpne vCard-filer | vcard vcf
## Åpne en kontaktfil {#open}
Åpne en .vcf-fil, og velg **Legg til i kontakter**.

## Velge adressebok {#book}
Velg adresseboken under **Legg til i**.

@@ kontakter/sende | Sende en kontakt | Dele et kontaktkort | dele visittkort
## Del kontakt {#share}
Velg **Del kontakt** på kortet. Kontakten sendes som kontaktfil, med bilde, til det programmet eller den personen du velger.

## Send med Hologram {#hologram}
Har du koblet til [enheter eller venner](@hologram/sende), kan du velge **Send kontaktkort med Hologram**.

@@ oppgaver | Oppgaver | Lister, tavler og dagens arbeid
Oppgavene ligger i lister og synkroniseres med kontoen.

@@ oppgaver/lister | Lister og oppgaver | Skrive oppgaver og sette frist | todo gjøremål
![Oppgavelisten](img:tasks)

## Skrive en oppgave raskt {#quick}
Skriv i feltet øverst og trykk `Enter`. Korte koder fyller ut resten:

| Kode | Betyr |
|---|---|
| `#hus` | stikkord |
| `+liste` | liste |
| `!1` `!2` `!3` | prioritet |
| `15m`, `1t` | anslått tid |
| `i morgen`, `24.12` | dato |
| `kl 14` | klokkeslett |
| `^15m` | påminnelse før |

## Frist, prioritet og påminnelse {#due}
Åpne oppgaven for å sette **Fristdato**, **Prioritet**, **Påminnelse** og **Gjenta**.

## Filer og personer {#files}
Legg til filer på høyst 2 MB, og tildel oppgaven til en person.

## Oppgaver i kalenderen {#calendar}
Velg **Plasser i kalenderen** i menyen på oppgaven.

@@ oppgaver/tavle | Tavle og matrise | Se oppgavene i kolonner eller ruter | kanban
:::note
Krever modulen **Oppgaveplanlegging**. Se [moduler](@kom-i-gang/moduler#modules).
:::

## Tavle med kolonner {#board}
Velg **Tavle** under **Visning**. Lag kolonner, og dra oppgavene mellom dem.

![Oppgaver som tavle](img:tasks-board)

## Haster og viktig {#matrix}
**Matrise** fordeler oppgavene etter **Haster** og **Viktig**, ut fra frist og prioritet.

@@ oppgaver/deck | Deck-tavler | Tavler fra Nextcloud Deck | nextcloud
:::note
Krever en konto med Deck og modulen **Oppgaveplanlegging**.
:::

## Åpne en tavle {#open}
Velg en tavle under **Deck-tavler**.

## Kort, etiketter og personer {#cards}
Lag **Nytt kort**, og sett etiketter og tildeling. Endringene lagres i Deck.

@@ oppgaver/dagen | Dagen og tidtaking | Planlegge dagen og måle tiden | pomodoro timer
## Velge oppgaver for dagen {#pick}
Velg **Legg til i dag** i menyen på en oppgave.

## Ta tiden {#timer}
Velg **Start tidtakingen**, eller **Pomodoro** for arbeidsøkter med pauser.

## Gå gjennom dagen {#review}
Velg **Gå gjennom dagen**, og bestem hva som skal skje med det som ikke ble fullført.

## Arbeidshistorikk {#history}
Historikken viser fullførte oppgaver og brukt tid.

@@ oppgaver/fokus | Fokusøkt | Arbeide uten avbrytelser | focusdesk
:::note
Krever appen FocusDesk på samme datamaskin.
:::

## Starte fra en oppgave eller avtale {#start}
Velg **Start fokusøkt**, antall minutter og type: **Programfokus** eller **Skjermpause**.

## Avslutte økten {#stop}
Velg **Stopp fokusøkt**. Noen økter må bekreftes etter en ventetid.

@@ chat | Chat | Samtaler, SMS og deling
Chat samler samtaler fra Nextcloud Talk og SMS fra egen Android-telefon.

@@ chat/samtaler | Samtaler | Starte og rydde i samtaler
:::note
Krever en konto på en server med Talk.
:::

## Starte en samtale {#start}
Trykk `Ctrl`+`N` for **Ny samtale**, søk etter en person og velg **Start**.

![Samtalelisten](img:chat)

## Grupper {#groups}
Legg til flere personer og gi gruppen et navn.

## Arkivere, forlate og slette {#archive}
`Backspace` arkiverer. **Forlat samtalen** og **Slett samtalen** står i menyen.

## Åpne i eget vindu {#window}
Velg **Åpne i nytt vindu**.

@@ chat/meldinger | Meldinger | Svare, reagere og sende filer | emoji lyd
## Svare, reagere og nevne noen {#reply}
`Ctrl`+`R` svarer på en melding. Velg **Reager** for emoji, og skriv @ for å nevne noen.

## Redigere og slette {#edit}
Velg **Rediger** eller **Slett** i menyen på egne meldinger.

## Bilder, filer og talemeldinger {#files}
Velg **Legg ved og mer** ved meldingsfeltet.

## Avstemninger {#polls}
Velg **Ny avstemning**, skriv spørsmål og valg.

## Videresende {#forward}
Velg **Videresend til** i menyen.

@@ chat/senere | Sende senere og påminnelser | Planlegge meldinger | planlagt utsatt
## Velge tidspunkt {#schedule}
Velg **Send senere** og et tidspunkt. Enheten må være på og ha nett da.

## Endre eller stoppe {#change}
Velg **Endre tidspunkt**, **Send nå** eller **Avbryt sending**.

## Påminnelse om en melding {#reminder}
Velg **Lag påminnelse**. Påminnelsen blir en oppgave.

@@ chat/sms | SMS | Tekstmeldinger fra PC-en | tekstmelding rcs
## Hva som må være koblet til {#setup}
En Android-telefon med Holopost, [godkjent som egen enhet](@hologram/enheter). For RCS, grupper og bilder kobles **Google Meldinger** til på telefonen, under kontoene i innstillingene.

![SMS går gjennom telefonen](img:sms)

## Velge avsender {#sender}
**Send fra** velger mellom Talk og SMS.

## Begrensninger {#limits}
SMS uten Google Meldinger har bare tekst. Telefonen må ha mobilnett.

@@ filer | Filer | Bla i og dele filer på filserveren
:::note
Seksjonen vises når en konto har en filserver.
:::

@@ filer/bla | Bla, laste opp og dele | Filene på serveren | nextcloud opencloud skyfiler
## Bla i mapper {#browse}
Åpne **Filer** og velg en mappe. **Søk i alle filer** finner filer uansett mappe.

## Forhåndsvise {#preview}
Velg en fil for å se den. Endrer du en åpnet fil, spør Holopost om den skal lastes opp.

## Laste opp og ordne {#upload}
**Last opp**, **Ny mappe**, **Gi nytt navn**, **Flytt** og **Slett** står i vinduet.

## Dele med andre {#share}
Velg **Del**. Del med en person, eller velg **Lag lenke** og hvor lenge den skal vare.

@@ hologram | Enheter og Hologram | Koble sammen egne enheter og venner
Hologram sender tekst, filer, lenker og utklippstavle mellom egne enheter, gjennom en serverkonto med chat.

![Hologram kobler sammen enhetene](img:hologram)

@@ hologram/enheter | Koble til en enhet | Legge til og godkjenne enheter | telefon paring qr
## Legge til enhet {#add}
Åpne **Enheter og synkronisering** i innstillingene, og velg **Legg til enhet**. Se [Hente alt fra en annen enhet](@kom-i-gang/fra-annen-enhet).

## Godkjenne {#approve}
En ny enhet må godkjennes før den får SMS og anrop. Sammenlign mønsteret, og velg **Godkjenn**, eller **Ikke min**.

## Fjerne en mistet enhet {#remove}
Velg enheten og **Fjern**. Har enheten synkroniserte innstillinger, velger du også **Steng ute** under **Mistet en enhet?**.

@@ hologram/sende | Sende mellom enheter | Utklippstavle, filer og ringing | kopiere
## Utklippstavle, lenker og filer {#send}
Velg **Send** og en enhet eller venn. `Ctrl`+`Alt`+`H` sender utklippstavlen til enheten du brukte sist.

## Fortsette på en annen enhet {#continue}
Velg **Fortsett der med det som er åpent her**.

## Ringe opp en telefon som er borte {#ring}
Velg **Ring på telefonen**.

@@ hologram/telefonen-pa-pc | Anrop og SMS fra telefonen | Varsler og SMS på PC-en
## Slå på {#enable}
1. På telefonen: slå på **Anrop** og **SMS** under **Denne telefonen deler med mine andre enheter**.
2. På PC-en: slå på **Vis anrop og SMS fra telefonen på denne enheten**.

## Når godkjenning mangler {#approval}
SMS og anrop går bare mellom godkjente enheter. Godkjenn på begge, se [Koble til en enhet](@hologram/enheter#approve).

@@ hologram/venner | Venner og posisjon | Invitere og dele posisjon | kart hvor er
## Invitere en venn {#invite}
Velg **Inviter en venn**, og skriv brukernavn eller e-postadresse. Vennen kan godta eller avslå.

## Dele posisjon {#position}
Slå på **Del posisjonen med venner**, og velg for hver venn om **Posisjon** er tillatt.

## Hvem som har spurt {#requests}
**Posisjonsforespørsler** viser hvem som har spurt.

## Barn {#children}
Med **Dette er barnet mitt** kan en forelder alltid se hvor barnets telefon er. Telefonen viser alltid at posisjonen deles, og bare forelderen kan avslutte.

@@ ki | KI-hjelp | Sortering, utkast og hjelperen
KI-hjelpen er av til du legger inn en KI-tjeneste.

@@ ki/sla-pa | Slå på KI | Tjeneste, nøkkel og kontoer | ai chatgpt claude
## Velge tjeneste {#service}
Åpne **KI-hjelp** i innstillingene. Velg en tjeneste på nettet eller en egen server.

## Nøkkel og modell {#key}
Lim inn **Nøkkel til tjenesten**. Velg om svarene skal være raske, balanserte eller grundige. Tjenesten kan ta betalt for bruken.

## Velge kontoer {#accounts}
For hver konto velger du **Lese og handle**, **Bare lese** eller **Av**.

@@ ki/hjelperen | KI-hjelperen | Spørre og få ting gjort | assistent
## Spørre {#ask}
Velg **Spør hjelperen**, og still et spørsmål eller beskriv en jobb. Den slår opp i e-post, kalender og kontakter.

## Forslag og utkast {#drafts}
Hver endring er et forslag som venter på et trykk. E-post sendes aldri av hjelperen.

## Arbeidslisten {#worklist}
En forespørsel om flere ting blir en jobb i **Arbeidsliste**, med en knapp for hvert trinn.

## Notater til en melding {#notes}
**Notater til meldingen** oppsummerer hva den ber om.

## Angre det hjelperen gjorde {#undo}
Velg **Angre alle**.

@@ ki/sortering | Sortering med KI | Prioritert, kategorier og søppelpost
:::note
Krever en [KI-tjeneste](@ki/sla-pa).
:::

## Prioritert og Vanlig {#priority}
Slå på under **Sortering med KI**. Ny e-post sorteres for seg for hver konto.

## Egne kategorier {#categories}
Velg **Ny kategori**, beskriv hva som hører hjemme der, og velg mappe.

## Når vurderingen er feil {#wrong}
Flytt meldingen. Valget huskes for avsenderen og går foran KI.

@@ ki/hva-ki-leser | Hva KI leser | Hva som sendes og når | personvern
## Hva som sendes, og når {#sent}
**Hva KI leser** i innstillingene viser hver funksjon med det den sender, grensene og det som tas vare på. Passord, vedlegg (unntatt PDF-er som leses for avtaler og fakturaer) og chatmeldinger sendes aldri.

## Forbruksmålt nettverk {#metered}
På forbruksmålt nettverk sendes lite av seg selv.

## Slå av for en konto {#off}
Sett kontoen til **Av** under **Kontoer** i KI-hjelp.

@@ innstillinger | Innstillinger | Kontoer, utseende, varsler og personvern
`Ctrl`+`,` åpner innstillingene. **Søk i innstillinger** finner en innstilling.

![Innstillingene](img:settings)

@@ innstillinger/kontoer | Kontoer | Navn, servere og mapper
## Navn, bilde og farge {#identity}
Velg kontoen, og endre avsendernavn, bilde og **Navn og farge**.

## Servere og passord {#servers}
**Serverinnstillinger** og **Endre passord** står på kontosiden. Slutter påloggingen å virke, velger du **Logg på igjen**.

## Mapper {#folders}
Velg hvilke mapper som er Sendt, Utkast og Søppelpost, og rekkefølgen.

## Fjerne en konto {#remove}
**Fjern konto** sletter kontoens innhold på enheten. Ingenting slettes på serveren.

@@ innstillinger/utseende | Utseende | Tema, tetthet og tekst | mørkt lyst autokorrektur
## Tema og farger {#theme}
Velg **Lyst**, **Mørkt** eller **Følger enheten**, stil og aksentfarge.

## Tetthet {#density}
**Tett** gir flere rader, **Luftig** gir mer luft.

## Tekst-erstatning {#replace}
**Tekst-erstatning** bytter ut tekst mens du skriver, for eksempel til symboler. Tilbaketasten rett etterpå gir den skrevne teksten tilbake.

@@ innstillinger/sprak | Språk, dato og klokkeslett | Velge språk og format
## Språk {#language}
Velg **Språk**, eller **Systemspråk**.

## Datoformat {#format}
Velg 12 eller 24 timers klokke og første dag i uken.

@@ innstillinger/vindu | Vindusoppsett | Snarveier og paneler
## Plassering av snarveier {#shortcuts}
Velg **Nederst**, **Til venstre** eller **I skuffen**. **Skjul automatisk** gjemmer dem til du trenger dem.

## Paneler {#panels}
Velg om en åpen melding vises **Ved siden av**, **Under** eller **Alene**.

@@ innstillinger/varsler | Varsler | Hva du får beskjed om | forstyrr lyd
## Hva det varsles om {#what}
Velg varsel for all e-post eller bare prioritert, og varsel før avtaler.

## Stille perioder {#quiet}
**Ikke forstyrr** gir varsler uten lyd netter, utenfor arbeidstid eller i egne tider.

## Knapper på varsler {#buttons}
Velg hvilke knapper et varsel skal ha. En telefon viser tre.

@@ innstillinger/e-post | E-post | Samtaler, sveip og søk
## Visning av samtaler {#conversations}
Velg **Gruppert** eller **En og en**, og om svar vises som chat.

## Angre sending {#undo}
Velg hvor lenge en sending kan angres.

## Sveipehandlinger {#swipe}
Velg handlinger for sveip til høyre og venstre. Med én utføres den ved fullt sveip.

## Bygge søket på nytt {#rebuild}
Velg **Bygg søket på nytt** om søket ikke finner det det skal.

@@ innstillinger/kalender | Kalender | Timer, ukenummer og nye avtaler
## Timer som vises {#hours}
Velg **Første time** og **Siste time** for dag- og ukevisningen.

## Ukenummer {#weeks}
Slå på **Ukenumre**.

## Hvor nye avtaler havner {#new}
Velg kalender under **Hvor nye avtaler legges**.

@@ innstillinger/kontakter-oppgaver-chat | Kontakter, oppgaver og chat | Innstillinger for de tre seksjonene
## Kontakter {#contacts}
Sortering på for- eller etternavn, firma ved navnet, og kontakter fra telefonen.

## Oppgaver, fokus og pauser {#tasks}
**Fokustid**, **Kort pause**, **Lang pause**, påminnelse om å strekke på seg og sveipehandlinger.

## Chat og standardsvar {#chat}
**Standardsvar** vises under **Send melding** på varselet om et anrop. Velg også hvilken tast som sender.

@@ innstillinger/steder | Steder | Hjem, jobb og kart | adresse
## Lagre hjem og jobb {#save}
Velg **Legg til sted**, type og adresse. Stedene deles mellom enhetene.

## Søke i kartet {#search}
**Søk i kartet** finner steder. Kartdata hentes fra OpenStreetMap mens kartet vises.

@@ innstillinger/personvern | Personvern og deling | Bilder, filtyper og posisjon | sikkerhet
## Bilder i e-post {#pictures}
Under **Vis bilder fra andre** velger du om bilder vises, eller **Spør først**.

## Blokkerte filtyper {#blocked}
**Blokkerte filtyper** lister filer som aldri åpnes fra e-post.

## Posisjon {#position}
Posisjon deles bare når du har slått det på. Se [Venner og posisjon](@hologram/venner).

@@ innstillinger/programmer | Programmer med nøkkel | Gi andre programmer tilgang | agent mcp
## Gi et program tilgang {#give}
Velg **Gi et program tilgang**, navn og **Kan lese** eller **Kan endre**. Nøkkelen vises bare én gang. Ingen nøkkel kan sende e-post eller endre innstillinger.

## Trekke tilgangen tilbake {#revoke}
Velg **Trekk tilbake nøkkelen**.

@@ innstillinger/synkronisering | Synkronisering av innstillinger | Like innstillinger på alle enheter
## Slå på {#enable}
Velg **Hold enhetene like**, og en konto eller mappe som bærer innstillingene.

## Passordet {#passphrase}
Innstillingene er kryptert med et passord på minst 8 tegn. En ny enhet må oppgi det.

## Hva som følger med {#included}
Kontoer, regler og innstillinger. Passord følger med hvis du velger det. E-post følger ikke med.

## Slette det som er synkronisert {#delete}
Velg **Slett de synkroniserte innstillingene**. Hver enhet beholder sine egne.

@@ innstillinger/utvikler | Utviklerinnstillinger | Logg, nettverk og eksperimenter | diagnostikk
Siden vises i listen etter gjentatte trykk på versjonsnummeret under **Om og oppdateringer**.

## Logg og nettverk {#log}
Detaljert logg og opplysninger om nettverk og synkronisering.

## Tilkoblinger {#connections}
Status for tjenestene appen er koblet til.

## Eksperimenter {#experiments}
Funksjoner under utprøving. De kan endres eller forsvinne.

@@ oppslag | Oppslag | Hurtigtaster, feil og ord
Slå opp taster, feilmeldinger og ord.

@@ oppslag/hurtigtaster | Alle hurtigtaster | Tastene i hele appen | snarvei tast
<!--shortcuts-->

## Endre en hurtigtast {#change}
Åpne **Hurtigtaster** i innstillingene, velg en linje og trykk de nye tastene. **Gjenopprett alle** setter tilbake standardtastene.

@@ oppslag/holopulse | HoloPulse ved klokken | Oversikt fra systemstatusfeltet | ikon
## Åpne {#open}
Klikk på Holopost-ikonet i systemstatusfeltet.

## Hva den viser {#contents}
Dagens avtaler og oppgaver, også forfalte, med knapper for å lage nytt. **Ingenting for i dag** betyr at listen er tom.

@@ oppslag/feil | Når noe ikke virker | Vanlige feil og tilbakemelding | feilsøking problem
## Pålogging avvist {#sign-in}
Kontroller passordet. Noen leverandører krever app-passord. Velg **Logg på igjen** under [Kontoer](@innstillinger/kontoer).

## E-post som ikke ble sendt {#not-sent}
Se i **Utboks**, og velg **Send på nytt**. Står det **Kan ha blitt sendt; se i Sendt.**, sjekk der først.

## Skadet database {#database}
Holopost reparerer databasen selv og henter e-post på nytt. En melding forteller hva som eventuelt mangler.

## Sende tilbakemelding {#feedback}
Trykk `Ctrl`+`Shift`+`Y`, eller hold to fingre i ro på skjermen. Dekk over det som er privat før du sender.

@@ oppslag/oppdateringer | Oppdateringer og versjon | Holde appen ny | om
## Oppdatere {#update}
Velg **Se etter oppdateringer** under **Om og oppdateringer**, og **Installer og start på nytt**.

## Hva som er nytt {#notes}
**Utgivelsesnotater** viser endringene, på engelsk.

## Lisenser {#licences}
**Tredjepartsmerknader** lister komponenter fra andre. Holopost er proprietær programvare.

@@ oppslag/ordliste | Ordliste | Ord som brukes i appen
| Ord | Betyr |
|---|---|
| **Hologram** | sending og deling mellom egne enheter og venner |
| **HoloPulse** | oversikten i systemstatusfeltet |
| **HoloView** | forhåndsvisningen av filer |
| **Modul** | en del av appen som kan slås av |
| **Skyfiler** | filer på en filserver |
| **Utsett** | ta bort en melding til et senere tidspunkt |
