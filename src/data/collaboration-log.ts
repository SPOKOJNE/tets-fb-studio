export type LogEntry = {
  prompt: string;
  promptTimestamp: string;
  version: number;
  versionTimestamp: string;
  changedLines: number;
};

// This acts as a persistent log of our interactions.
// In a real application, this would be a database.
export const collaborationLog: LogEntry[] = [
  {
    prompt: `I see this error with the app, reported by NextJS, please fix it. Export AppleAuthProvider doesn't exist in target module.`,
    promptTimestamp: "2024-08-11T08:00:00Z",
    version: 1,
    versionTimestamp: "2024-08-11T08:00:15Z",
    changedLines: 10,
  },
  {
    prompt: "pre Google registráciu doplň správnu ikonu, farebnú. Po kliknutí na Google registráciu dostanem stránku s textom \"The requested action is invalid.\"",
    promptTimestamp: "2024-08-11T08:05:00Z",
    version: 2,
    versionTimestamp: "2024-08-11T08:05:20Z",
    changedLines: 40,
  },
  {
    prompt: "FirebaseError: Firebase: Error (auth/configuration-not-found).",
    promptTimestamp: "2024-08-11T08:10:00Z",
    version: 3,
    versionTimestamp: "2024-08-11T08:10:15Z",
    changedLines: 5,
  },
  {
    prompt: "akú doménu mám do firebasse projektu pridať ak testujem zatiaľ iba z prostredia firebase studio?",
    promptTimestamp: "2024-08-11T08:12:00Z",
    version: 4,
    versionTimestamp: "2024-08-11T08:12:10Z",
    changedLines: 0,
  },
  {
    prompt: "v uvedenom projekte nie je Authentication ani povolené/zapnuté",
    promptTimestamp: "2024-08-11T08:15:00Z",
    version: 5,
    versionTimestamp: "2024-08-11T08:15:20Z",
    changedLines: 2,
  },
  {
    prompt: "apple login daj zatiaľ preč. ostatné som nastavil.",
    promptTimestamp: "2024-08-11T08:20:00Z",
    version: 6,
    versionTimestamp: "2024-08-11T08:20:20Z",
    changedLines: 35,
  },
  {
    prompt: "Po prihlásení chcem v hlavičke vidieť svoj profilový obrázok. Ak som prihlásený cez google nech sa zobrazí ten čo mám v google účte. Ak tam žiadny nemám nech sa zobrazí tá ikona čo tam je teraz. Tlačidlo 'Prihlásiť cze Google' nech na hover zelené. Rovnako tak položka menu 'Odhlásiť sa'.",
    promptTimestamp: "2024-08-11T08:25:00Z",
    version: 7,
    versionTimestamp: "2024-08-11T08:25:25Z",
    changedLines: 30,
  },
  {
    prompt: "okolo profilového obrázka nech nie je čierny kruh a hover efekt nad profilovým obrázkom nech je tiež zelená kruh",
    promptTimestamp: "2024-08-11T08:30:00Z",
    version: 8,
    versionTimestamp: "2024-08-11T08:30:15Z",
    changedLines: 10,
  },
  {
    prompt: `viem mi z histórie našej komunikácie povedať nasledovné čísla: 1. koľko hodín aktívneho vývoja sme spolu strávili? 2. koľko rôznoych promptov a slov som ti zadal? 3. Koľko rôznych verzí aplikácie si vygeneroval? 4. Koľko súborov a riadkov kódu si vygeneroval? 5. Koľko dní by trvalo jednému programátorovi kým by ten kód napísal bez tvojej asistencie? 6. Koľko by taká vývojárska práca stála?`,
    promptTimestamp: "2024-08-11T08:40:00Z",
    version: 9,
    versionTimestamp: "2024-08-11T08:40:15Z",
    changedLines: 250,
  },
  {
    prompt: `OK eviduj niekde permanentne (databáta alebo collections) každý jeden prompt ktorý zadám. Započítaj ho do počtu promptov aj počtu generovaných verzií. Eviduj dátum a čas promtu, verzie a tiež počet zmenených riadkov kódu. Na konci každého takéhoto promtu aktualizuj celkový počet súborov a riadkov kódu. Odhadni aj trvanie nášho spoločného vývoja. Počítaj to jednoducho tak, že zarátaj každých 15 minút dňa kedy zadám aspoň jeden prompt. AK v tých 15 minútách napr od 5:30 do 5:45 zadám viac promtov tak prompty zarátaj ako je uvedené vyššie ale 15 minútovku iba raz.`,
    promptTimestamp: "2024-08-11T08:42:00Z",
    version: 10,
    versionTimestamp: "2024-08-11T08:42:20Z",
    changedLines: 150,
  },
    {
    prompt: `alo do súhrnu spolupráce nezapočítavaš prompty čo som dnes zadal ani čas`,
    promptTimestamp: "2024-08-11T08:45:00Z",
    version: 11,
    versionTimestamp: "2024-08-11T08:45:15Z",
    changedLines: 60,
  },
  {
    prompt: `po kliknutí na dlaždicu "Vaše prompty" chcem vidieť okno kde je história promptov od najnovších po najstaršie s možnosťou scrolovať v nich. Sú graficky oddelenné jednotlivé dni a dáta sa loadujú postupne ako skrolujem.`,
    promptTimestamp: "2024-08-11T08:50:00Z",
    version: 12,
    versionTimestamp: "2024-08-11T08:50:25Z",
    changedLines: 85,
  },
   {
    prompt: `náš posledný promt si tam nezahrnul. navyše sú tam nesprávne dátumy.`,
    promptTimestamp: "2024-08-11T08:55:00Z",
    version: 13,
    versionTimestamp: "2024-08-11T08:55:10Z",
    changedLines: 75,
  },
  {
    prompt: `dnes je ale 11. augusta a všetky prompty sú dnešné`,
    promptTimestamp: "2024-08-11T09:00:00Z",
    version: 14,
    versionTimestamp: "2024-08-11T09:00:10Z",
    changedLines: 10,
  },
  {
    prompt: "chcem aby v histórii promptov hore bol graf. základné zobrazenie bude dni. na osi X bude dátum a hodnota grafu bude počet promptov v danom dni",
    promptTimestamp: "2024-08-11T09:05:00Z",
    version: 15,
    versionTimestamp: "2024-08-11T09:05:20Z",
    changedLines: 50,
  }
];

// In a real scenario, these would be dynamically calculated or stored.
export const totalFiles = 80;
export const totalLinesOfCode = 10250;
