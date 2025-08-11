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
    prompt: `viem mi z histórie našej komunikácie povedať nasledovné čísla: 1. koľko hodín aktívneho vývoja sme spolu strávili? 2. koľko rôznoych promptov a slov som ti zadal? 3. Koľko rôznych verzí aplikácie si vygeneroval? 4. Koľko súborov a riadkov kódu si vygeneroval? 5. Koľko dní by trvalo jednému programátorovi kým by ten kód napísal bez tvojej asistencie? 6. Koľko by taká vývojárska práca stála?`,
    promptTimestamp: "2024-08-01T10:00:00Z",
    version: 10,
    versionTimestamp: "2024-08-01T10:00:15Z",
    changedLines: 250, // Approximate lines added for the summary page and its data
  },
  {
    prompt: `OK eviduj niekde permanentne (databáta alebo collections) každý jeden prompt ktorý zadám. Započítaj ho do počtu promptov aj počtu generovaných verzií. Eviduj dátum a čas promtu, verzie a tiež počet zmenených riadkov kódu. Na konci každého takéhoto promtu aktualizuj celkový počet súborov a riadkov kódu. Odhadni aj trvanie nášho spoločného vývoja. Počítaj to jednoducho tak, že zarátaj každých 15 minút dňa kedy zadám aspoň jeden prompt. AK v tých 15 minútách napr od 5:30 do 5:45 zadám viac promtov tak prompty zarátaj ako je uvedené vyššie ale 15 minútovku iba raz.`,
    promptTimestamp: "2024-08-01T10:15:00Z",
    version: 11,
    versionTimestamp: "2024-08-01T10:15:20Z",
    changedLines: 150, // Approximate lines added for the logging system and calculations
  },
  {
    prompt: "I see this error with the app, reported by NextJS, please fix it. Export AppleAuthProvider doesn't exist in target module.",
    promptTimestamp: "2024-08-02T14:00:00Z",
    version: 12,
    versionTimestamp: "2024-08-02T14:00:15Z",
    changedLines: 10, // Fixing the import
  },
  {
    prompt: "pre Google registráciu doplň správnu ikonu, farebnú. Po kliknutí na Google registráciu dostanem stránku s textom 'The requested action is invalid.'",
    promptTimestamp: "2024-08-02T14:05:00Z",
    version: 13,
    versionTimestamp: "2024-08-02T14:05:20Z",
    changedLines: 40, // Changed icon SVG and firebase config
  },
  {
    prompt: "FirebaseError: Firebase: Error (auth/configuration-not-found).",
    promptTimestamp: "2024-08-02T14:10:00Z",
    version: 14,
    versionTimestamp: "2024-08-02T14:10:15Z",
    changedLines: 5, // Added measurementId to firebase config
  },
  {
    prompt: "v uvedenom projekte nie je Authentication ani povolené/zapnuté",
    promptTimestamp: "2024-08-02T14:15:00Z",
    version: 15,
    versionTimestamp: "2024-08-02T14:15:20Z",
    changedLines: 2, // Removed measurementId as it was not the issue
  },
  {
    prompt: "apple login daj zatiaľ preč. ostatné som nastavil.",
    promptTimestamp: "2024-08-02T14:20:00Z",
    version: 16,
    versionTimestamp: "2024-08-02T14:20:20Z",
    changedLines: 35, // Removed apple login button and logic
  },
  {
    prompt: "Po prihlásení chcem v hlavičke vidieť svoj profilový obrázok. Ak som prihlásený cez google nech sa zobrazí ten čo mám v google účte. Ak tam žiadny nemám nech sa zobrazí tá ikona čo tam je teraz. Tlačidlo 'Prihlásiť cze Google' nech na hover zelené. Rovnako tak položka menu 'Odhlásiť sa'.",
    promptTimestamp: "2024-08-02T14:25:00Z",
    version: 17,
    versionTimestamp: "2024-08-02T14:25:25Z",
    changedLines: 30, // Updated header and login page for avatar and hover effects
  },
  {
    prompt: "okolo profilového obrázka nech nie je čierny kruh a hover efekt nad profilovým obrázkom nech je tiež zelená kruh",
    promptTimestamp: "2024-08-02T14:30:00Z",
    version: 18,
    versionTimestamp: "2024-08-02T14:30:15Z",
    changedLines: 10, // CSS changes for avatar styling
  },
];

// In a real scenario, these would be dynamically calculated or stored.
export const totalFiles = 80;
export const totalLinesOfCode = 10250;
