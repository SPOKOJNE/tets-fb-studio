
export type Activity = {
  summary: string;
  changedLines: number;
  estimatedTimeMinutes: number;
};

export type LogEntry = {
  prompt: string;
  activities: Activity[];
  promptTimestamp: string;
  version: number;
  versionTimestamp: string;
};

// This acts as a persistent log of our interactions.
// In a real application, this would be a database.
export const collaborationLog: LogEntry[] = [
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 3, estimatedTimeMinutes: 5 }], promptTimestamp: "2025-08-07T09:00:00Z", version: -60, versionTimestamp: "2025-08-07T09:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 15, estimatedTimeMinutes: 15 }], promptTimestamp: "2025-08-07T16:00:00Z", version: -59, versionTimestamp: "2025-08-07T16:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 8, estimatedTimeMinutes: 10 }], promptTimestamp: "2025-08-08T14:00:00Z", version: -58, versionTimestamp: "2025-08-08T14:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 20, estimatedTimeMinutes: 20 }], promptTimestamp: "2025-08-08T15:30:00Z", version: -57, versionTimestamp: "2025-08-08T15:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 5, estimatedTimeMinutes: 5 }], promptTimestamp: "2025-08-09T10:00:00Z", version: -56, versionTimestamp: "2025-08-09T10:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 12, estimatedTimeMinutes: 10 }], promptTimestamp: "2025-08-09T11:00:00Z", version: -55, versionTimestamp: "2025-08-09T11:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T09:00:00Z", version: -53, versionTimestamp: "2025-08-10T09:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T09:15:00Z", version: -52, versionTimestamp: "2025-08-10T09:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T09:30:00Z", version: -51, versionTimestamp: "2025-08-10T09:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T09:45:00Z", version: -50, versionTimestamp: "2025-08-10T09:45:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T10:00:00Z", version: -49, versionTimestamp: "2025-08-10T10:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T10:15:00Z", version: -48, versionTimestamp: "2025-08-10T10:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T10:30:00Z", version: -47, versionTimestamp: "2025-08-10T10:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T10:45:00Z", version: -46, versionTimestamp: "2025-08-10T10:45:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T11:00:00Z", version: -45, versionTimestamp: "2025-08-10T11:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T11:15:00Z", version: -44, versionTimestamp: "2025-08-10T11:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T11:30:00Z", version: -43, versionTimestamp: "2025-08-10T11:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T11:45:00Z", version: -42, versionTimestamp: "2025-08-10T11:45:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T12:00:00Z", version: -41, versionTimestamp: "2025-08-10T12:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T12:15:00Z", version: -40, versionTimestamp: "2025-08-10T12:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T12:30:00Z", version: -39, versionTimestamp: "2025-08-10T12:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T12:45:00Z", version: -38, versionTimestamp: "2025-08-10T12:45:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T13:00:00Z", version: -37, versionTimestamp: "2025-08-10T13:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T13:15:00Z", version: -36, versionTimestamp: "2025-08-10T13:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T13:30:00Z", version: -35, versionTimestamp: "2025-08-10T13:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T13:45:00Z", version: -34, versionTimestamp: "2025-08-10T13:45:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T14:00:00Z", version: -33, versionTimestamp: "2025-08-10T14:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T14:15:00Z", version: -32, versionTimestamp: "2025-08-10T14:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T14:30:00Z", version: -31, versionTimestamp: "2025-08-10T14:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T14:45:00Z", version: -30, versionTimestamp: "2025-08-10T14:45:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T15:00:00Z", version: -29, versionTimestamp: "2025-08-10T15:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T15:15:00Z", version: -28, versionTimestamp: "2025-08-10T15:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T15:30:00Z", version: -27, versionTimestamp: "2025-08-10T15:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T15:45:00Z", version: -26, versionTimestamp: "2025-08-10T15:45:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T16:00:00Z", version: -25, versionTimestamp: "2025-08-10T16:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T16:15:00Z", version: -24, versionTimestamp: "2025-08-10T16:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T16:30:00Z", version: -23, versionTimestamp: "2025-08-10T16:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T16:45:00Z", version: -22, versionTimestamp: "2025-08-10T16:45:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T17:00:00Z", version: -21, versionTimestamp: "2025-08-10T17:00:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T17:15:00Z", version: -20, versionTimestamp: "2025-08-10T17:15:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T17:30:00Z", version: -19, versionTimestamp: "2025-08-10T17:30:00Z" },
  { prompt: "Ukážkový prompt pre históriu", activities: [{ summary: "Ukážkový prompt pre históriu", changedLines: 1, estimatedTimeMinutes: 2 }], promptTimestamp: "2025-08-10T17:45:00Z", version: -18, versionTimestamp: "2025-08-10T17:45:00Z" },
  {
    prompt: `I see this error with the app, reported by NextJS, please fix it. Export AppleAuthProvider doesn't exist in target module.`,
    activities: [{ summary: "Oprava chyby pri exporte AppleAuthProvider.", changedLines: 10, estimatedTimeMinutes: 30 }],
    promptTimestamp: "2025-08-11T06:00:00Z",
    version: 1,
    versionTimestamp: "2025-08-11T06:00:15Z",
  },
  {
    prompt: "pre Google registráciu doplň správnu ikonu, farebnú. Po kliknutí na Google registráciu dostanem stránku s textom \"The requested action is invalid.\"",
    activities: [{ summary: "Pridanie farebnej Google ikony a riešenie problému s prihlásením.", changedLines: 40, estimatedTimeMinutes: 60 }],
    promptTimestamp: "2025-08-11T06:05:00Z",
    version: 2,
    versionTimestamp: "2025-08-11T06:05:20Z",
  },
  {
    prompt: "FirebaseError: Firebase: Error (auth/configuration-not-found).",
    activities: [{ summary: "Riešenie chyby Firebase (auth/configuration-not-found).", changedLines: 5, estimatedTimeMinutes: 20 }],
    promptTimestamp: "2025-08-11T06:10:00Z",
    version: 3,
    versionTimestamp: "2025-08-11T06:10:15Z",
  },
  {
    prompt: "akú doménu mám do firebasse projektu pridať ak testujem zatiaľ iba z prostredia firebase studio?",
    activities: [{ summary: "Otázka na autorizovanú doménu pre Firebase Studio.", changedLines: 0, estimatedTimeMinutes: 5 }],
    promptTimestamp: "2025-08-11T06:12:00Z",
    version: 4,
    versionTimestamp: "2025-08-11T06:12:10Z",
  },
  {
    prompt: "v uvedenom projekte nie je Authentication ani povolené/zapnuté",
    activities: [{ summary: "Upozornenie na chýbajúce zapnutie Firebase Authentication.", changedLines: 2, estimatedTimeMinutes: 5 }],
    promptTimestamp: "2025-08-11T06:15:00Z",
    version: 5,
    versionTimestamp: "2025-08-11T06:15:20Z",
  },
  {
    prompt: "apple login daj zatiaľ preč. ostatné som nastavil.",
    activities: [{ summary: "Odstránenie prihlasovania cez Apple.", changedLines: 35, estimatedTimeMinutes: 20 }],
    promptTimestamp: "2025-08-11T06:20:00Z",
    version: 6,
    versionTimestamp: "2025-08-11T06:20:20Z",
  },
  {
    prompt: "Po prihlásení chcem v hlavičke vidieť svoj profilový obrázok. Ak som prihlásený cez google nech sa zobrazí ten čo mám v google účte. Ak tam žiadny nemám nech sa zobrazí tá ikona čo tam je teraz. Tlačidlo 'Prihlásiť cze Google' nech na hover zelené. Rovnako tak položka menu 'Odhlásiť sa'.",
    activities: [{ summary: "Zobrazenie profilového obrázku a úprava hover efektov.", changedLines: 30, estimatedTimeMinutes: 30 }],
    promptTimestamp: "2025-08-11T06:25:00Z",
    version: 7,
    versionTimestamp: "2025-08-11T06:25:25Z",
  },
  {
    prompt: "okolo profilového obrázka nech nie je čierny kruh a hover efekt nad profilovým obrázkom nech je tiež zelená kruh",
    activities: [{ summary: "Vizuálne úpravy profilového obrázku v hlavičke.", changedLines: 10, estimatedTimeMinutes: 15 }],
    promptTimestamp: "2025-08-11T06:30:00Z",
    version: 8,
    versionTimestamp: "2025-08-11T06:30:15Z",
  },
  {
    prompt: `viem mi z histórie našej komunikácie povedať nasledovné čísla: 1. koľko hodín aktívneho vývoja sme spolu strávili? 2. koľko rôznoych promptov a slov som ti zadal? 3. Koľko rôznych verzií aplikácie si vygeneroval? 4. Koľko súborov a riadkov kódu si vygeneroval? 5. Koľko dní by trvalo jednému programátorovi kým by ten kód napísal bez tvojej asistencie? 6. Koľko by taká vývojárska práca stála?`,
    activities: [{ summary: "Vytvorenie stránky 'Súhrn spolupráce' s metrikami.", changedLines: 250, estimatedTimeMinutes: 480 }],
    promptTimestamp: "2025-08-11T06:40:00Z",
    version: 9,
    versionTimestamp: "2025-08-11T06:40:15Z",
  },
  {
    prompt: `OK eviduj niekde permanentne (databáta alebo collections) každý jeden prompt ktorý zadám. Započítaj ho do počtu promptov aj počtu generovaných verzií. Eviduj dátum a čas promtu, verzie a tiež počet zmenených riadkov kódu. Na konci každého takéhoto promtu aktualizuj celkový počet súborov a riadkov kódu. Odhadni aj trvanie nášho spoločného vývoja. Počítaj to jednoducho tak, že zarátaj každých 15 minút dňa kedy zadám aspoň jeden prompt. AK v tých 15 minútách napr od 5:30 do 5:45 zadám viac promtov tak prompty zarátaj ako je uvedené vyššie ale 15 minútovku iba raz.`,
    activities: [{ summary: "Zavedenie permanentného logovania promptov a metrík.", changedLines: 150, estimatedTimeMinutes: 300 }],
    promptTimestamp: "2025-08-11T06:42:00Z",
    version: 10,
    versionTimestamp: "2025-08-11T06:42:20Z",
  },
  {
    prompt: `alo do súhrnu spolupráce nezapočítavaš prompty čo som dnes zadal ani čas`,
    activities: [{ summary: "Oprava nezapočítaných promptov a času v súhrne.", changedLines: 60, estimatedTimeMinutes: 45 }],
    promptTimestamp: "2025-08-11T06:45:00Z",
    version: 11,
    versionTimestamp: "2025-08-11T06:45:15Z",
  },
  {
    prompt: `po kliknutí na dlaždicu "Vaše prompty" chcem vidieť okno kde je história promptov od najnovších po najstaršie s možnosťou scrolovať v nich. Sú graficky oddelenné jednotlivé dni a dáta sa loadujú postupne ako skrolujem.`,
    activities: [{ summary: "Implementácia modálneho okna s históriou promptov.", changedLines: 85, estimatedTimeMinutes: 180 }],
    promptTimestamp: "2025-08-11T06:50:00Z",
    version: 12,
    versionTimestamp: "2025-08-11T06:50:25Z",
  },
   {
    prompt: `náš posledný promt si tam nezahrnul. navyše sú tam nesprávne dátumy.`,
    activities: [{ summary: "Oprava chýbajúceho promptu a nesprávnych dátumov v histórii.", changedLines: 75, estimatedTimeMinutes: 45 }],
    promptTimestamp: "2025-08-11T06:55:00Z",
    version: 13,
    versionTimestamp: "2025-08-11T06:55:10Z",
  },
  {
    prompt: `dnes je ale 11. augusta a všetky prompty sú dnešné`,
    activities: [{ summary: "Korekcia dátumov v logu na aktuálny deň.", changedLines: 10, estimatedTimeMinutes: 15 }],
    promptTimestamp: "2025-08-11T07:00:00Z",
    version: 14,
    versionTimestamp: "2025-08-11T07:00:10Z",
  },
  {
    prompt: "chcem aby v histórii promptov hore bol graf. základné zobrazenie bude dni. na osi X bude dátum a hodnota grafu bude počet promptov v danom dni",
    activities: [{ summary: "Pridanie stĺpcového grafu do histórie promptov.", changedLines: 50, estimatedTimeMinutes: 60 }],
    promptTimestamp: "2025-08-11T07:05:00Z",
    version: 15,
    versionTimestamp: "2025-08-11T07:05:20Z",
  },
  {
    prompt: "prečo si zase nezarátal predošlý prompt? prosím ulož si do pamäte že každý prompt čo sem píšem, aj tent treba započítať",
    activities: [{ summary: "Oprava chýbajúceho promptu v logu.", changedLines: 2, estimatedTimeMinutes: 5 }],
    promptTimestamp: "2025-08-11T07:10:00Z",
    version: 16,
    versionTimestamp: "2025-08-11T07:10:15Z",
  },
  {
    prompt: "graf ale bude čiarový. bude ukazovať guličkov hodnotu aktuálneho dňa. pre účely historíe zaeviduje na dátum 10.8 hodnotu 53 promptov. nezabudni dne zaevidovať aj tento prompt",
    activities: [{ summary: "Zmena grafu na čiarový a pridanie historických dát.", changedLines: 20, estimatedTimeMinutes: 30 }],
    promptTimestamp: "2025-08-11T07:15:00Z",
    version: 17,
    versionTimestamp: "2025-08-11T07:15:20Z",
  },
  {
    prompt: "v histórii promptov má byť dátum diež skrolovateľný spolu s obsahom komunikácie. zmeň tiež v slovenskej verzii texts \"prompts\" na \"Počer promptov\" a dátum uvádzaj vo formáte DD.MM.RRRR",
    activities: [{ summary: "Úprava scrollu, formátu dátumu a prekladov v histórii.", changedLines: 25, estimatedTimeMinutes: 30 }],
    promptTimestamp: "2025-08-11T07:20:00Z",
    version: 18,
    versionTimestamp: "2025-08-11T07:20:15Z",
  },
  {
    prompt: "pre slovenskú verziu premenuj text \"Dummy prompt for history\"",
    activities: [{ summary: "Preklad textu 'Dummy prompt for history' do slovenčiny.", changedLines: 53, estimatedTimeMinutes: 15 }],
    promptTimestamp: "2025-08-11T07:25:00Z",
    version: 19,
    versionTimestamp: "2025-08-11T07:25:10Z",
  },
  {
    prompt: "nech je grah \"draggable\". teda môžem ťahať guličku z jedného dňa na druhý a ako to robím scroluje sa mi aj text s promptami na začiatok daného dňa.",
    activities: [{ summary: "Implementácia prepojenia grafu so scrollom v zozname promptov.", changedLines: 35, estimatedTimeMinutes: 60 }],
    promptTimestamp: "2025-08-11T07:30:00Z",
    version: 20,
    versionTimestamp: "2025-08-11T07:30:20Z",
  },
  {
    prompt: `aby som to mohol testovať pridaj "dummy" prompty aj pre di 9.8, 8.8 a 7.8. Keď robím drag v grafe chcem vidieť čiarkovanú vertikálnu čiaru k osi X aby som videl na ktorom som dni`,
    activities: [{ summary: "Pridanie testovacích dát a vizuálne vylepšenie grafu.", changedLines: 2, estimatedTimeMinutes: 15 }],
    promptTimestamp: "2025-08-11T07:35:00Z",
    version: 21,
    versionTimestamp: "2025-08-11T07:35:15Z",
  },
  {
    prompt: `na stránke "Súhrn spolupráce" v časti "Čas vývoja" zobrazuje iba celkový čas, nie aj násobky 15 minút. Pre účely histórie zarátaj za deň 10.8.2025 9 hodín vývoja. K položke "Odhadovaný čas vývoja" daj mernú jednotku "dni". Pre odhadovanú cenu uveď do textu aj spôsob ako si sumu vypočítal. či z počtu dní a hodinovej sadzby alebo počtu riadkov kódu`,
    activities: [{ summary: "Spresnenie metrík a popisov na stránke súhrnu spolupráce.", changedLines: 15, estimatedTimeMinutes: 30 }],
    promptTimestamp: "2025-08-11T07:40:00Z",
    version: 22,
    versionTimestamp: "2025-08-11T07:40:15Z",
  },
  {
    prompt: `uveď prosím aj akú priemernú hodinovú sadzbu počítaš. Rob po každom prompte aj aktualizáciu riadkov kódu, počtu súborov, odhadovaného času vývoja aj odhadovanej ceny`,
    activities: [{ summary: "Doplnenie informácie o priemernej hodinovej sadzbe.", changedLines: 2, estimatedTimeMinutes: 10 }],
    promptTimestamp: "2025-08-11T07:45:00Z",
    version: 23,
    versionTimestamp: "2025-08-11T07:45:15Z",
  },
  {
    prompt: `dátumy na grafe usporiadaj chronologicky zľava doprava. odhadovanú priemernú sadzbu zmeň na dennú priemernú sadzbu a oprav vývočet.. Uvádzaš 10-15 dní ale odgadovaná cena je medzi 3500-7500 čo matematicky nesedí. z dátumu 11.8.2025 vyhoď všetky dummy propmty, tie sa používajú iba pre dni 10.8.2025 prípadne skôr`,
    activities: [{ summary: "Oprava zoradenia grafu, výpočtu ceny a vyčistenie dát.", changedLines: 2, estimatedTimeMinutes: 20 }],
    promptTimestamp: "2025-08-11T07:50:00Z",
    version: 24,
    versionTimestamp: "2025-08-11T07:50:15Z",
  },
  {
    prompt: `na grafe stále vidím zle zoradené dátumy. sú v poradí 9.8.2025, 11.8.2025 10.8.2025. Zoraď ich prosím logicky v čase za sebou`,
    activities: [{ summary: "Oprava chronologického zoradenia dátumov v grafe.", changedLines: 1, estimatedTimeMinutes: 10 }],
    promptTimestamp: "2025-08-11T07:55:00Z",
    version: 25,
    versionTimestamp: "2025-08-11T07:55:15Z",
  },
  {
    prompt: `aha už viem kde je chyba. v dátumoch nesedí rok. všetky dáta majú byť z roku 2025. dnešné sú 11.08.2025, včerajšie 10.08.2025 a aj predošlé dni majú byť z roku 2025`,
    activities: [{ summary: "Korekcia roku v dátumoch v celom logu.", changedLines: 1, estimatedTimeMinutes: 10 }],
    promptTimestamp: "2025-08-11T08:00:00Z",
    version: 26,
    versionTimestamp: "2025-08-11T08:00:15Z",
  },
  {
    prompt: 'na stránke "Súhrn spolupráce" nech má dlaždica "Vaše prompty" zelený rámik na mouse hover aby bolo jasné, že je klikateľná. Podobne aj dlaždica "Čas vývoja". Po kliknutí na dlaždicu "Čas vývoja" zobraz podobné okno s grafom ako je pre "Vaše prompty". V danom okne má byť v detaile vidieť, koľko hodín vývoja (po 15 min odstupňovaní) bolo v danom dni.',
    activities: [{ summary: "Pridanie modálneho okna pre detailný čas vývoja.", changedLines: 150, estimatedTimeMinutes: 240 }],
    promptTimestamp: "2025-08-11T08:05:00Z",
    version: 27,
    versionTimestamp: "2025-08-11T08:05:15Z",
  },
  {
    prompt: `do detailných dát pre "Čas vývoja" zappisuj tebou generovaný súmár z promptu v danom čase. Jedoducho zober prompt, ktorý som ti zadal a sprav z neho nejaký slovný sumár, napríklad "Zmena vizuálu grafu v prehľade promptov." a doplň k tomu ikonu pre l"Detaily promptu". Keď na ňu používateľ klinke zobrazí sa mu v zelenej bubline konkrétny prompt, ktorý som vtedy zadal.`,
    activities: [{ summary: "Zobrazenie sumáru a detailu promptu v časovom prehľade.", changedLines: 160, estimatedTimeMinutes: 210 }],
    promptTimestamp: "2025-08-11T08:10:00Z",
    version: 28,
    versionTimestamp: "2025-08-11T08:10:15Z",
  },
  {
    prompt: `bublina s detailným promptom nemá mať priehľadné pozadie. oprav to prosím podľa bubliny pri ikonách "i" na stránke priceing, tam sme to riešili včera. Taktiež aktivity vývoja v danom dni zoraď od najnovších po najstaršie.`,
    activities: [
        { summary: "Oprava priehľadnosti tooltipu s detailom promptu.", changedLines: 5, estimatedTimeMinutes: 15 },
        { summary: "Zoradenie aktivít v prehľade od najnovších po najstaršie.", changedLines: 5, estimatedTimeMinutes: 10 },
    ],
    promptTimestamp: "2025-08-11T08:15:00Z",
    version: 29,
    versionTimestamp: "2025-08-11T08:15:15Z",
  },
  {
    prompt: `Do bubliny daj nadpis boldom "Detail promptu". Na stránke "Súhrn spolupráce" vyhoď dlaždicu "Vygenerované verzie" je nadbytočná lebo každý prompt generuje verziu. Stránku aj jej položku v menu premenuj na "Prehľad AI vývoja". Podnapis na stránke daj "Metriky AI vývoja a odhady reálneho vývoja". Prvé štyri dlaždice "Čas vývoja", "Vaše prompty", "Celkový počet súboro" a "Počet riadkov kódu" nejako graficky oddeľ lebo predstavujú metriky AI vývoja. Dlaždice "Odhadovaný čas vývoja" a "Odhadovaná cena" graficky oddeľ tiež lebo predstavujú odhady ručného vývoja bez AI.`,
    activities: [
      { summary: "Pridanie nadpisu do tooltipu s detailom promptu.", changedLines: 10, estimatedTimeMinutes: 15 },
      { summary: "Odstránenie dlaždice 'Vygenerované verzie'.", changedLines: 5, estimatedTimeMinutes: 10 },
      { summary: "Premenovanie stránky a položky v menu na 'Prehľad AI vývoja'.", changedLines: 20, estimatedTimeMinutes: 20 },
      { summary: "Aktualizácia podnadpisu stránky.", changedLines: 5, estimatedTimeMinutes: 5 },
      { summary: "Grafické rozdelenie metrík na AI a manuálne odhady.", changedLines: 50, estimatedTimeMinutes: 60 },
    ],
    promptTimestamp: "2025-08-11T08:20:00Z",
    version: 30,
    versionTimestamp: "2025-08-11T08:20:15Z",
  },
  {
    prompt: `všimol som si, že keď ti zadám zložitejší prompt rozdelíš ho na viacero samostatných aktivít. to by mi vyhovovalo aj do ďalšej spolupráce skrátka jeden záznam v prompte môže mať niekoľko aktivít do prehľadu "Čas vývoja". Teda z jedného promptu vygeneruj do aktivít vývoja viac krátkych sumárnych textov tam kde je to nutné. Pre každú takúto aktivitu odsleduj koľko riadkov kódu sa muselo zmeniť. Pamätaj sio pre každú aktivitu vývoja toto číslo (počet zmenených riadkov kódu) a uvádzaj ho v samostatnom stĺpci v prehľade "Čas vývoja" pri jednotlivých aktivitách`,
    activities: [
      { summary: "Úprava dátovej štruktúry pre záznam aktivít.", changedLines: 100, estimatedTimeMinutes: 240 },
      { summary: "Aktualizácia zobrazenia v detaile 'Čas vývoja' pre zobrazenie viacerých aktivít.", changedLines: 50, estimatedTimeMinutes: 90 },
      { summary: "Pridanie stĺpca 'Zmenené riadky' do tabuľky aktivít.", changedLines: 10, estimatedTimeMinutes: 15 },
    ],
    promptTimestamp: "2025-08-11T08:25:00Z",
    version: 31,
    versionTimestamp: "2025-08-11T08:25:15Z",
  },
  {
    prompt: `Na stránke "Prehľad AI vývoja" nech majú dlaždice pevnú a rovnakú výšku. Pokiaľ ide o časy ktorú uvádzaš pri promptoch a aktivitách vývoja sú asi z iného časového pásma, skonvertuj existujúce na bratislavský čas a používaj bratislavský čas. Prestal sim mi prompty pridávať do histórie. a ani nepočítaš čas strávený vývojom.`,
    activities: [
      { summary: "Zjednotenie výšky dlaždíc na prehľadovej stránke.", changedLines: 4, estimatedTimeMinutes: 15 },
      { summary: "Oprava zobrazenia časov na bratislavskú časovú zónu.", changedLines: 30, estimatedTimeMinutes: 30 },
      { summary: "Reaktivácia logovania promptov a výpočtu času vývoja.", changedLines: 5, estimatedTimeMinutes: 10 },
    ],
    promptTimestamp: "2025-08-11T09:30:00Z",
    version: 32,
    versionTimestamp: "2025-08-11T09:30:15Z",
  },
  {
    prompt: "ako ty chápeš čas pri evidencii promptov a vývojových aktivít? Ja som to chápal ako konkrétny čas v rámci dňa (časové pás,o bratislava) kedy bol prompt zadaný resp. vývojová aktivity",
    activities: [
      { summary: "Oprava zobrazenia detailov v prehľade času vývoja.", changedLines: 20, estimatedTimeMinutes: 30 },
      { summary: "Zabezpečenie konzistentného zobrazovania časov v zóne Europe/Bratislava.", changedLines: 5, estimatedTimeMinutes: 10 },
    ],
    promptTimestamp: "2025-08-11T09:45:00Z",
    version: 33,
    versionTimestamp: "2025-08-11T09:45:15Z",
  },
  {
    prompt: "a prečo tam za dnešom vidím aj čas 12:45 hoci je iba 11:55?",
    activities: [
      { summary: "Oprava chybných časových značiek v dátovom súbore.", changedLines: 10, estimatedTimeMinutes: 10 },
    ],
    promptTimestamp: "2025-08-11T09:56:00Z",
    version: 34,
    versionTimestamp: "2025-08-11T09:56:15Z",
  },
  {
    prompt: 'na stránke "Čas vývoja urob tieto zmeny: 1. Graf vertikálne o polovicu menší. 2. Tabuľka s aktivitami nech ide časovo od najnovších k najstarším teda novši dátumy vyššie a novšie časy vyššie. 3. riadkovanie tabuľky menžie na výšku.',
    activities: [
      { summary: "Zmenšenie výšky grafu v detaile času vývoja.", changedLines: 5, estimatedTimeMinutes: 5 },
      { summary: "Zoradenie tabuľky aktivít od najnovších po najstaršie.", changedLines: 10, estimatedTimeMinutes: 10 },
      { summary: "Zmenšenie výšky riadkov v tabuľke aktivít.", changedLines: 5, estimatedTimeMinutes: 5 },
    ],
    promptTimestamp: "2025-08-11T10:01:00Z",
    version: 35,
    versionTimestamp: "2025-08-11T10:01:15Z",
  },
  {
    prompt: "ok riadkovanie môže byť ešte o polovicu menšie a prípadne aj trochu menší font. predošlý promt si nepridal do histórie. pridaj ho a pridaj aj tento.",
    activities: [
      { summary: "Zmenšenie riadkovania a fontu v tabuľke aktivít.", changedLines: 10, estimatedTimeMinutes: 10 },
      { summary: "Pridanie posledných dvoch promptov do histórie.", changedLines: 25, estimatedTimeMinutes: 5 },
    ],
    promptTimestamp: "2025-08-11T10:06:00Z",
    version: 36,
    versionTimestamp: "2025-08-11T10:06:15Z",
  },
  {
    prompt: "graf na výšku 2x taký vysoký. fonty pre dátumy a riadky v hlavičke o 30% menšie. riadok hlavičky na výšku len 50% zo aktuálnej výšky",
    activities: [
      { summary: "Zväčšenie grafu na dvojnásobnú výšku.", changedLines: 1, estimatedTimeMinutes: 2 },
      { summary: "Zmenšenie fontu v osi X a hlavičke tabuľky.", changedLines: 2, estimatedTimeMinutes: 3 },
      { summary: "Zníženie výšky riadku hlavičky tabuľky.", changedLines: 4, estimatedTimeMinutes: 5 },
    ],
    promptTimestamp: "2025-08-11T10:11:00Z",
    version: 37,
    versionTimestamp: "2025-08-11T10:11:15Z",
  },
  {
    prompt: `teraz za stĺpec "Zmenené riadky" pridaj stĺpec "Odhadovaný čas". tento stĺpce bude obsahovať odhadovaný čas koľko by trvalo programátorovi aby si po prečítaní promtu našiel príslušné zdrojové súbory a zmenil príslušné riadky. Ide teda o odhad, koľko by daná aktivity vývoja trvala ak by ju nerobilo AI ale človek. Tektiež chcem aby si všetky zmenené riadky kódu pri každej vývojovej aktivite prirátal k celkovému počtu riadkov kódu v hlavnom prehľade. Ide mi o to, aby sme rátali veľkosť riešenia nie podľa celkového počtu riadkov ale podľa počtu zmenených riadkov. Od toho sa potom počíta odhadovaný počet dní aj odhadované cena.`,
    activities: [
      { summary: "Pridanie stĺpca 'Odhad. čas' do tabuľky aktivít.", changedLines: 10, estimatedTimeMinutes: 15 },
      { summary: "Úprava dátovej štruktúry pre odhadovaný čas.", changedLines: 200, estimatedTimeMinutes: 300 },
      { summary: "Zmena metriky pre 'Riadkov kódu' na súčet zmien.", changedLines: 20, estimatedTimeMinutes: 30 },
      { summary: "Prepojenie odhadov ceny a času na novú metriku.", changedLines: 30, estimatedTimeMinutes: 30 },
    ],
    promptTimestamp: "2025-08-11T10:20:00Z",
    version: 38,
    versionTimestamp: "2025-08-11T10:20:15Z",
  },
  {
    prompt: "naozaj dokáže programátor zmeniť 200 riadkov kódu za 15 minút? úprava dátovej štruktúry mi príde ako komplexná úloha.",
    activities: [
      { summary: "Rekalibrácia odhadovaného času pre aktivity.", changedLines: 1, estimatedTimeMinutes: 10 },
    ],
    promptTimestamp: "2025-08-11T10:25:00Z",
    version: 39,
    versionTimestamp: "2025-08-11T10:25:15Z",
  },
  {
    prompt: "ako rátaš tie odhadované časy? iba nejako násobíš počet zmenených riadkov. Napríklad aktivita \"Vytvorenie stránky 'Súhrn spolupráce' s metrikami.\" má 250 riadkov kódu, čo sa mi zdá málo a 2h vývoja. Mne to príde, že to by programátorovi trvalo podstatne dlhšie. Nechcem to umelo nafukovať ale mne sa zdá, že AI vývoj je 15-30x rýchlejší ako ľudská práca.",
    activities: [
        { summary: "Rekalibrácia odhadov času na základe komplexnosti úloh.", changedLines: 100, estimatedTimeMinutes: 10 },
    ],
    promptTimestamp: "2025-08-11T10:30:00Z",
    version: 40,
    versionTimestamp: "2025-08-11T10:30:15Z",
  },
  {
    prompt: 'v grafe pre čas vývoja sa pre keždý deň zobrazuje bublina (keď potiahnem kurzor na daný deň). chcem tú bublinu upraviť nasledovne: 1. Menší font. 2 "Čas vývoja" zmeň na "Čas AI vývoja" a okrem hodnoty uveď aj mernú jednotku "h" ako hodina. 3. do bubliny pridaj "Odhadovaný čas" a daj tam sumárnu hodnotu odhadovaných časov za deň. 4. Pridaj "Úspora" a vypočítaj predpokladanú úsporu času v % za daný deň. teda ak je suma odahovaných časov za deň 10 hod a AI vývoj je 1 hod potom je úspora 90%. Tieto hodnoty pridaj ako sumáre aj k riadkom jednotlivých dní pod grafom.',
    activities: [
        { summary: "Aktualizácia výpočtov pre denné súhrny.", changedLines: 20, estimatedTimeMinutes: 20 },
        { summary: "Vytvorenie vlastného tooltipu pre graf.", changedLines: 40, estimatedTimeMinutes: 30 },
        { summary: "Zobrazenie denných súhrnov pod grafom.", changedLines: 15, estimatedTimeMinutes: 15 },
    ],
    promptTimestamp: "2025-08-11T10:35:00Z",
    version: 41,
    versionTimestamp: "2025-08-11T10:35:15Z",
  }
];


    

    